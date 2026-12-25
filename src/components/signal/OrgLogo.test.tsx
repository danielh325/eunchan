import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OrgLogo from "./OrgLogo";

describe("organization logos", () => {
  it("uses the official image and organization alt text when supplied", () => {
    render(<OrgLogo name="Duke University" src="/duke.png" />);
    expect(screen.getByRole("img", { name: "Duke University" })).toHaveAttribute("src", "/duke.png");
  });
});
