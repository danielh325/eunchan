import { Data3DTexture, LinearFilter, RedFormat } from "three";
import { SCANS, halved, type ScanGrids, type ScanName, type Size } from "./scanAtlas";

export type Scan = { density: Data3DTexture; guide: Data3DTexture };

function texture(data: Uint8Array, { slices, rows, cols }: Size) {
  const made = new Data3DTexture(data, cols, rows, slices);
  made.format = RedFormat;
  made.minFilter = made.magFilter = LinearFilter;
  made.unpackAlignment = 1;
  made.needsUpdate = true;
  return made;
}

const loaded: Partial<Record<ScanName, Promise<Scan | null>>> = {};
/** Fetched and unpacked once, off the main thread. Null means the particles stay in charge of that chapter. */
export const loadScan = (name: ScanName) => loaded[name] ??= new Promise<Scan | null>((resolve) => {
  // shortcut: needs OffscreenCanvas in workers (Safari 16.4+); older browsers keep the particle version.
  const worker = new Worker(new URL("./scans.worker.ts", import.meta.url), { type: "module" });
  const finish = (scan: Scan | null) => { worker.terminate(); if (!scan) delete loaded[name]; resolve(scan); };
  worker.onmessage = ({ data }: MessageEvent<ScanGrids | null>) =>
    finish(data && { density: texture(data.density, SCANS[name]), guide: texture(data.guide, halved(SCANS[name])) });
  worker.onerror = () => finish(null);
  worker.postMessage({ url: new URL(`${import.meta.env.BASE_URL}scans/${name}.webp`, window.location.href).href, name });
});
