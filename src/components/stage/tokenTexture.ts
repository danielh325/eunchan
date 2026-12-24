import * as THREE from "three";
import { drawings } from "@/components/signal/ProjectIllustration";
import { avifSizes } from "@/data/avif";
import { imageDimensions } from "@/data/imageDimensions";
import { palette } from "./studio";
import type { TokenItem } from "./stageStore";

/** An acronym as written ("ISSEA"), otherwise two initials. */
export const initials = (label: string) => /^[A-Z]{3,5}\b/.exec(label)?.[0] ?? label.split(/\s+/).map((word) => word[0]).join("").replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase();

function painted(width: number, height: number, paint: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const g = canvas.getContext("2d");
  if (g) paint(g);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Choose the smallest published size that still looks sharp on a card. */
function smallSource(src: string) {
  const candidates = imageDimensions[src]?.srcSet?.split(",").map((entry) => entry.trim().split(/\s+/)) ?? [];
  return candidates.find(([, width]) => parseInt(width) >= 480)?.[0] ?? src;
}

/** Fill a face of the given aspect without stretching, keeping the top of tall screenshots. */
function cover(texture: THREE.Texture, aspect: number) {
  const image = texture.image as { width: number; height: number };
  const ratio = image.width / image.height / aspect;
  texture.repeat.set(ratio > 1 ? 1 / ratio : 1, ratio > 1 ? 1 : ratio);
  texture.offset.set((1 - texture.repeat.x) / 2, ratio > 1 ? 0 : (1 - texture.repeat.y) * 0.8);
}

function illustration(kind: NonNullable<TokenItem["illustration"]>) {
  const [outline, feature] = drawings[kind];
  return painted(960, 540, (g) => {
    const wash = g.createLinearGradient(0, 0, 960, 540);
    wash.addColorStop(0, "#12403f"); wash.addColorStop(1, "#081a1d");
    g.fillStyle = wash; g.fillRect(0, 0, 960, 540);
    g.translate(480, 270); g.scale(2.1, 2.1); g.rotate(-0.17);
    g.lineCap = "round"; g.lineJoin = "round";
    for (let i = 5; i >= 0; i--) {
      g.save(); g.translate(14 - i * 7, i * 7 - 14);
      g.globalAlpha = i ? 0.5 / i : 1; g.strokeStyle = i ? palette.teal : palette.bone; g.lineWidth = 2.6;
      g.stroke(new Path2D(outline)); g.restore();
    }
    g.translate(14, -14); g.strokeStyle = palette.coral; g.lineWidth = 5; g.stroke(new Path2D(feature));
  });
}

function seal(item: TokenItem, image?: HTMLImageElement) {
  return painted(256, 256, (g) => {
    g.fillStyle = "#fbf8f1"; g.fillRect(0, 0, 256, 256);
    if (image) {
      const scale = Math.min(150 / image.width, 150 / image.height);
      g.drawImage(image, 128 - (image.width * scale) / 2, 128 - (image.height * scale) / 2, image.width * scale, image.height * scale);
      return;
    }
    g.fillStyle = "#12302f"; g.textAlign = "center"; g.textBaseline = "middle";
    const mark = initials(item.label);
    g.font = `800 ${mark.length > 2 ? 62 : 104}px ${getComputedStyle(document.documentElement).getPropertyValue("--font-display") || "sans-serif"}`;
    g.fillText(mark, 128, 136);
  });
}

/** Load a face and hand it over when ready. A missing file leaves the plain face. */
export function loadFace(item: TokenItem, round: boolean, aspect: number, width: number, ready: (texture: THREE.Texture) => void) {
  if (item.illustration) { ready(illustration(item.illustration)); return; }
  if (round) {
    if (!item.image) { ready(seal(item)); return; }
    const image = new Image();
    image.onload = () => ready(seal(item, image));
    image.onerror = () => ready(seal(item));
    image.src = item.image;
    return;
  }
  if (!item.image) return;
  const image = new Image();
  // Painted onto a solid card first: some photos are cut-outs with transparent edges.
  image.onload = () => {
    const texture = painted(image.naturalWidth, image.naturalHeight, (g) => {
      g.fillStyle = "#0d2529"; g.fillRect(0, 0, image.naturalWidth, image.naturalHeight); g.drawImage(image, 0, 0);
    });
    cover(texture, aspect);
    ready(texture);
  };
  const webp = smallSource(item.image), sizes = avifSizes(item.image);
  const avif = (sizes.find(([, size]) => size >= width) ?? sizes[sizes.length - 1])?.[0];
  if (avif) image.onerror = () => { image.onerror = null; image.src = webp; };
  image.src = avif ?? webp;
}
