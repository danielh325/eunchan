import { SCANS, unpackScan, type ScanName } from "./scanAtlas";

self.onmessage = async ({ data }: MessageEvent<{ url: string; name: ScanName }>) => {
  try {
    const response = await fetch(data.url);
    if (!response.ok) throw new Error(`Scan unavailable: ${response.status}`);
    const image = await createImageBitmap(await response.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
    const context = new OffscreenCanvas(image.width, image.height).getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("No 2D canvas in this worker");
    context.drawImage(image, 0, 0);
    const grids = unpackScan(context.getImageData(0, 0, image.width, image.height).data, image.width, SCANS[data.name]);
    self.postMessage(grids, { transfer: [grids.density.buffer, grids.guide.buffer] });
  } catch (error) {
    console.warn("The 3D scan could not be shown; the particle version stays.", error);
    self.postMessage(null);
  }
};
