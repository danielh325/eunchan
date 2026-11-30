import { describe, expect, it } from "vitest";
import { numberSegments } from "./numbers";

const stats = (text: string) => numberSegments(text).filter((s) => s.stat).map((s) => s.text);

describe("award number highlighting", () => {
  it("leaves years, class years, name digits and ages unhighlighted", () => {
    expect(stats("Nine Karsh scholars were named in the Class of 2030.")).toEqual([]);
    expect(stats("Established in 1999 in memory of Diana. The 2026 roll of honour named 198 recipients from 44 countries.")).toEqual(["198", "44"]);
    expect(stats("April · for 3D CURE")).toEqual([]);
    expect(stats("competition for teams aged 13 to 18, run by Space Center Houston")).toEqual([]);
    expect(stats("MVP 2024 & 2025 · team captain")).toEqual([]);
    expect(stats("MICCAI Society network, founded in 2020, supporting researchers")).toEqual([]);
    expect(stats("the entrepreneurship programme that began at MIT in 2012")).toEqual([]);
  });

  it("highlights real counts and amounts", () => {
    expect(stats("Top 1% of 6,000+ teams")).toEqual(["1%", "6,000+"]);
    expect(stats("with $100,000 in annual awards. More than 7,400 teams from 137 countries")).toEqual(["$100,000", "7,400", "137"]);
    expect(stats("30 teams were selected from 700 applications across 77 countries in 2026.")).toEqual(["30", "700", "77"]);
    expect(stats("with a US$1,500 project grant")).toEqual(["US$1,500"]);
    expect(stats("$1,500 grant")).toEqual(["$1,500"]);
    expect(stats("1 of 10 global full-scholarship recipients")).toEqual(["1", "10"]);
  });

  it("reassembles the original text", () => {
    const text = "The 2026 roll of honour named 198 recipients from 44 countries.";
    expect(numberSegments(text).map((s) => s.text).join("")).toBe(text);
  });
});
