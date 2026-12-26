import { lazy, type ComponentType } from "react";
import type { ModelId } from "@/data/content";

/** Each loads only when its project is opened. */
export const models: Record<ModelId, ComponentType> = {
  kairos: lazy(() => import("./CallModel")),
  "prosthetic-hand-kinematics": lazy(() => import("./HandModel")),
  "below-knee-prosthetic-fem-slip": lazy(() => import("./RunnerModel")),
  "cat-qubit-simulation": lazy(() => import("./CatModel")),
  "malnutrition-screening": lazy(() => import("./TapeModel")),
  "college-basketball-prediction": lazy(() => import("./EloModel")),
};
