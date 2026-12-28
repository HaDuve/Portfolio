import { describe, expect, it } from "vitest";
import { MODEL_TRIAL, TRIAL_TASKS } from "./modelTrial";

describe("model trial", () => {
  it("lists the fastest first and picks the fastest that solved everything inside the EU", () => {
    const seconds = MODEL_TRIAL.map((model) => model.seconds);
    expect(seconds).toEqual([...seconds].sort((a, b) => a - b));
    const fit = MODEL_TRIAL.filter((model) => model.eu && model.passed === TRIAL_TASKS);
    expect(MODEL_TRIAL.filter((model) => model.chosen)).toEqual([fit[0]]);
  });
});
