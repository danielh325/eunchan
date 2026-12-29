import { afterEach, describe, expect, it, vi } from "vitest";
import { decodeSpeckle, PHONE_POINTS, SCAN_CHAPTERS, SCAN_POINTS, type ParticlePalette } from "./speckle";

const palette: ParticlePalette = {
  base: [106 / 255, 166 / 255, 240 / 255], light: [232 / 255, 240 / 255, 250 / 255],
  highlight: [201 / 255, 214 / 255, 234 / 255], emphasis: [0, 83 / 255, 155 / 255],
};

afterEach(() => { vi.unstubAllGlobals(); vi.resetModules(); });

describe("packed scan data", () => {
  it("maps hand, X-ray, abdominal CT and mouse to chapters 2, 4, 6 and 3", () => {
    expect(SCAN_CHAPTERS).toEqual([2, 4, 6, 3]);
    expect(SCAN_POINTS).toBe(12000);
  });

  it("decodes RGB position bytes without flipping y and reads red luminance 240 rows below", () => {
    const data = new Uint8ClampedArray(200 * 480 * 4);
    for (let s = 0; s < 4; s++) {
      // Point 201 crosses a row boundary: x=1, y=s*60+1.
      const p = ((s * 60 + 1) * 200 + 1) * 4;
      data.set([0, 255, 128, 255], p);
      data[((240 + s * 60 + 1) * 200 + 1) * 4] = 128 + s;
    }
    const scans = decodeSpeckle(data, 202, palette);
    scans.forEach((scan, s) => {
      expect(scan.pos.length).toBe(202 * 3);
      expect(scan.pos[201 * 3]).toBeCloseTo(-2.1);
      expect(scan.pos[201 * 3 + 1]).toBeCloseTo(2.1);
      expect(scan.pos[201 * 3 + 2]).toBeCloseTo((128 / 127.5 - 1) * 2.1);
      expect(scan.lum[201]).toBeCloseTo((128 + s) / 255);
    });
  });

  it("uses luminance to brighten blue toward white, keeping dim points dark", () => {
    const data = new Uint8ClampedArray(200 * 480 * 4);
    data[240 * 200 * 4 + 4] = 255;
    const [hand] = decodeSpeckle(data, 2, palette);
    expect(hand.lum[0]).toBe(0);
    expect(hand.lum[1]).toBe(1);
    expect(hand.col[0]).toBeCloseTo(106 / 255 * 0.08);
    expect(hand.col[3]).toBeCloseTo(232 / 255);
    expect(hand.col[5]).toBeCloseTo(250 / 255);
  });

  it("takes the first N points unchanged for uniform mobile subsampling", () => {
    const data = new Uint8ClampedArray(200 * 480 * 4);
    data[0] = 65; data[4] = 212;
    const desktop = decodeSpeckle(data, 12000, palette);
    const mobile = decodeSpeckle(data, 5000, palette);
    expect(Array.from(mobile[0].pos)).toEqual(Array.from(desktop[0].pos.slice(0, 15000)));
  });

  it("reads the phone file, which packs 5,000 points per shape", () => {
    const data = new Uint8ClampedArray(200 * 200 * 4);
    data[(3 * PHONE_POINTS + 7) * 4] = 255;
    data[(7 * PHONE_POINTS + 7) * 4] = 255;
    const mouse = decodeSpeckle(data, PHONE_POINTS, palette)[3];
    expect(mouse.pos[7 * 3]).toBeCloseTo(2.1);
    expect(mouse.lum[7]).toBe(1);
    expect(() => decodeSpeckle(data, PHONE_POINTS + 1, palette)).toThrow();
  });

  it("returns no scans when fetching fails so procedural shapes remain available", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const { loadSpeckleShapes } = await import("./speckle");
    expect(await loadSpeckleShapes(5000)).toBeNull();
  });
});