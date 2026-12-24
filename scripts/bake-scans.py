"""Turn two open research scans into the small slice atlases the 3D stage loads.

    python3 scripts/bake-scans.py <chest CT folder> <Digimouse folder>

Chest: LIDC-IDRI-0001, series ...179049373636438705059720603192 (The Cancer Imaging Archive, CC BY 3.0).
Mouse: Digimouse ct_data, pet_data and atlas (USC, CC BY-SA 4.0). The mouse atlas image keeps that licence.
Each output is one greyscale WebP: density slices, then a half-resolution guide volume below them.
src/components/stage/scans.ts holds the matching sizes; this script prints them.
"""
import glob, sys
from pathlib import Path
import nibabel as nib
import numpy as np
import pydicom
from PIL import Image
from scipy import ndimage as ndi

PUBLIC = Path(__file__).resolve().parent.parent / "public" / "scans"
COLS = 12


def resize(volume, shape):
    factors = [s / v for s, v in zip(shape, volume.shape)]
    blur = [max(0, (1 / f - 1) * 0.45) for f in factors]
    out = ndi.zoom(ndi.gaussian_filter(volume.astype("f4"), blur), factors, order=1, grid_mode=True, mode="nearest")
    return out[: shape[0], : shape[1], : shape[2]]


def sheet(volume, cols):
    """(slice, row, column) in 0..1 -> one image of tiles."""
    n, h, w = volume.shape
    rows = -(-n // cols)
    out = np.zeros((rows * h, cols * w), "f4")
    for i in range(n):
        out[i // cols * h : (i // cols + 1) * h, i % cols * w : (i % cols + 1) * w] = volume[i]
    return out


def save(name, density, guide, quality):
    """Sizes are even, so the guide (half size each way) tiles exactly twice as densely."""
    top, bottom = sheet(density, COLS), sheet(guide, COLS * 2)
    image = np.round(np.clip(np.vstack([top, bottom]), 0, 1) * 255).astype("u1")
    PUBLIC.mkdir(exist_ok=True)
    path = PUBLIC / f"{name}.webp"
    Image.fromarray(image).convert("RGB").save(path, quality=quality, method=6)
    print(name, "slices, rows, columns:", density.shape, "image", image.shape[::-1], f"{path.stat().st_size / 1024:.0f} KB")


def biggest(mask):
    labels, _ = ndi.label(mask)
    return labels == 1 + np.argmax(np.bincount(labels.ravel())[1:])


def encode_hu(hu):
    """More levels where chest CT has detail; scans.ts and Volume.tsx decode the same curve."""
    return np.interp(hu, [-1000, -200, 300, 1300], [0, 0.3, 0.75, 1])


def chest(folder):
    slices = sorted((pydicom.dcmread(f) for f in glob.glob(f"{folder}/*.dcm")), key=lambda d: float(d.ImagePositionPatient[2]))
    hu = np.stack([d.pixel_array * float(d.RescaleSlope) + float(d.RescaleIntercept) for d in slices]).astype("f4")
    # Body without the table, gown and wires.
    body = np.stack([ndi.binary_opening(s, iterations=4) for s in hu > -350])
    body = biggest(body)
    body = np.stack([ndi.binary_fill_holes(s) for s in body])
    # Heart and vessels carry contrast as bright as bone, so they are separated by place: inside the rib cage, in front of the spine.
    lungs = ndi.binary_opening((hu < -500) & body, iterations=2)
    cavity = np.stack([ndi.binary_closing(np.pad(s, 60), np.ones((3, 3)), iterations=55)[60:-60, 60:-60] for s in lungs])
    cavity = ndi.binary_dilation(ndi.binary_erosion(cavity, np.ones((1, 3, 3)), iterations=3), np.ones((9, 1, 1)))
    z, y, x = np.ogrid[: hu.shape[0], :512, :512]
    levels = np.array([0, 25, 35, 47, 60, 75, 90, 117, 132])
    front = np.interp(np.arange(len(hu)), levels, [270, 280, 294, 308, 321, 330, 326, 285, 255])[:, None, None]
    left = np.interp(np.arange(len(hu)), levels, [262, 262, 262, 262, 256, 252, 250, 262, 280])[:, None, None]
    spine = (y > front) & ((x < left) | (y > front + 24)) & (x > 175)
    aorta = (x - 270) ** 2 + (y - np.interp(np.arange(len(hu)), levels, [255, 255, 270, 289, 310, 326, 330, 300, 300])[:, None, None]) ** 2 < 24**2
    bright = ndi.gaussian_filter(hu, (0.4, 1, 1)) > 150
    blood = ndi.binary_opening(bright & (cavity | (aorta & (z < 60))) & ~spine, np.ones((1, 3, 3)))
    vessels = (hu > -450) & ndi.binary_closing(lungs, np.ones((1, 3, 3)), iterations=5) & ~spine
    blood = ndi.binary_dilation(biggest(blood), iterations=3) & ~spine  # covers the blurred rim, which would otherwise read as bone
    guide = np.maximum(blood * 1.0, vessels * 0.45)

    lo, hi = 38, 133
    ys, xs = np.where(body[lo:hi].any(0))
    y0, y1, x0, x1 = max(0, ys.min() - 3), ys.max() + 4, max(0, xs.min() - 3), xs.max() + 4
    cut = np.where(ndi.binary_dilation(body, iterations=1), hu, -1000)[lo:hi, y0:y1, x0:x1]
    size = (hi - lo) * 2.5, (y1 - y0) * 0.703125, (x1 - x0) * 0.703125
    shape = (96, 2 * round(size[1] / 3.4), 2 * round(size[2] / 3.4))
    print("chest size in mm (up, depth, width):", size)
    seg = np.array([89.5, 364.5, 317])  # centre of the nodule four LIDC readers outlined
    print("nodule 0..1:", (seg - [lo, y0, x0]) / [hi - lo, y1 - y0, x1 - x0])
    # Air inside the body keeps a trace of density, so the shader can tell it from the room.
    inside = np.clip(resize(body[lo:hi, y0:y1, x0:x1], shape) * 2 - 1, 0, 1)
    save("chest", np.maximum(encode_hu(resize(cut, shape)) * (inside > 0), inside * 0.06), resize(guide[lo:hi, y0:y1, x0:x1], tuple(s // 2 for s in shape)), 62)


def mouse(folder):
    load = lambda name: np.asanyarray(nib.load(f"{folder}/{name}_380x992x208.img").dataobj).squeeze()
    labels = load("atlas/atlas")
    inside = ndi.binary_dilation(labels > 0, iterations=2)  # drops the holder rods and markers
    crop = np.s_[14:350, 36:932, 5:208]
    ct = np.where(inside, load("ct_data/ct"), 0)[crop] / 255.0
    pet = np.where(ndi.binary_erosion(labels > 0, iterations=2), load("pet_data/pet"), 0)[crop] / 255.0
    # columns = nose to tail, rows = side to side, slices = belly to back
    ct, pet = (v.transpose(2, 0, 1) for v in (ct, pet))
    size = [s / 10 for s in ct.shape]
    shape = tuple(2 * round(s / 0.54) for s in size)
    print("mouse size in mm (up, across, long):", size)
    save("mouse", resize(ct, shape), resize(pet, tuple(s // 2 for s in shape)), 60)


if __name__ == "__main__":
    chest(sys.argv[1])
    mouse(sys.argv[2])
