import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { site } from "@/data/content";
import { imageDimensions } from "@/data/imageDimensions";
import AssetImage from "./AssetImage";

afterEach(() => vi.restoreAllMocks());

function placeImage(top: number) {
  const rect = { x: 0, y: top, top, bottom: top + 112, left: 0, right: 96, width: 96, height: 112, toJSON: () => ({}) };
  vi.spyOn(HTMLElement.prototype, "getClientRects").mockReturnValue([rect] as unknown as DOMRectList);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(rect);
}

describe("image loading policy", () => {
  it("reserves actual dimensions and prioritizes an initially visible image", () => {
    placeImage(100);
    render(<AssetImage src={site.profilePhoto} alt="Profile" />);
    const image = screen.getByRole("img", { name: "Profile" });
    expect(image).toHaveAttribute("width", String(imageDimensions[site.profilePhoto].width));
    expect(image).toHaveAttribute("height", String(imageDimensions[site.profilePhoto].height));
    expect(image).toHaveAttribute("decoding", "async");
    expect(image).toHaveAttribute("loading", "eager");
    expect(image).toHaveAttribute("fetchpriority", "high");
  });

  it("leaves below-fold images lazy and unprioritized", () => {
    placeImage(window.innerHeight + 100);
    render(<AssetImage src={site.profilePhoto} alt="Profile" />);
    const image = screen.getByRole("img", { name: "Profile" });
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image).not.toHaveAttribute("fetchpriority", "high");
  });
});