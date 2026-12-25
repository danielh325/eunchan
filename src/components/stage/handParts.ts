import { particleCountForDevice } from "@/components/signal/schedule";
import type { PartMesh } from "./handMesh";

export type HandParts = { shell: PartMesh; digits: PartMesh[][] };
let parts: Promise<HandParts> | undefined;
/** Meshing takes a few hundred milliseconds, so it happens once, off the main thread, and is kept. */
export const handParts = () => parts ??= new Promise((resolve) => {
  const worker = new Worker(new URL("./handMesh.worker.ts", import.meta.url), { type: "module" });
  worker.onmessage = ({ data }: MessageEvent<HandParts>) => { resolve(data); worker.terminate(); };
  worker.postMessage(particleCountForDevice(window.innerWidth, navigator.hardwareConcurrency ?? 8) > 5000); // finer on capable devices
});
