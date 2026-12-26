import { act, renderHook } from "@testing-library/react";
import { expect, it } from "vitest";
import { clearStage, holdStage, setOnScreen, showOnStage, useStageEntries } from "./stageStore";

it("holds new scenes during a page change, but lets old ones leave", () => {
  const { result } = renderHook(useStageEntries);
  const shown = () => result.current.map(({ el, onScreen }) => [el.id, onScreen]);
  const [before, after] = ["before", "after"].map((id) => Object.assign(document.createElement("div"), { id }));
  act(() => showOnStage(before, { kind: "hand" }));
  let release = () => {};
  act(() => { release = holdStage(); showOnStage(after, { kind: "helix" }); });
  expect(shown()).toEqual([["before", true]]);
  act(() => { clearStage(before); setOnScreen(after, false); });
  expect(shown()).toEqual([]);
  act(() => release());
  expect(shown()).toEqual([["after", false]]);
  act(() => clearStage(after));
});
