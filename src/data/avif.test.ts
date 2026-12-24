import { existsSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import widths from "./avif.json";
import { avifSizes } from "./avif";
import { galleryPhotos } from "./content";

describe("AVIF copies", () => {
  it("ships every file the manifest promises", () => {
    for (const [id, sizes] of Object.entries(widths)) for (const width of sizes) expect(existsSync(`public/avif/${id}-${width}.avif`)).toBe(true);
  });
  it("covers every gallery photo over 8 KB, keeps a sub-path base, and ignores unknown files", () => {
    expect(galleryPhotos.every((photo) => avifSizes(photo.src).length > 0 || statSync(`public${photo.src}`).size < 8192)).toBe(true);
    const src = galleryPhotos.map((photo) => photo.src).find((url) => avifSizes(url).length > 0) ?? "";
    expect(avifSizes(`/eunchan${src}`)[0][0]).toBe(`/eunchan${avifSizes(src)[0][0]}`);
    expect(avifSizes("/favicon.svg")).toEqual([]);
  });
});
