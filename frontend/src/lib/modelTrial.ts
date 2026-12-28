/**
 * Measured by Hannes on 2026-12-25 for the Baumfit agent, through its real code
 * with made-up data. Do not edit without a new measurement.
 */
export const TRIAL_TASKS = 26;

export type TrialModel = {
  name: string;
  passed: number;
  /** Median seconds per task. */
  seconds: number;
  /** Whether this project could have the model's data processed inside the EU. */
  eu: boolean;
  chosen?: true;
};

export const MODEL_TRIAL: readonly TrialModel[] = [
  { name: "Claude Haiku 5.5", passed: 25, seconds: 4, eu: false },
  { name: "Claude Opus 5.6", passed: 26, seconds: 5, eu: false },
  { name: "Gemini 3.5 Flash", passed: 26, seconds: 9, eu: true, chosen: true },
  { name: "Gemini 4 Argon", passed: 26, seconds: 15, eu: true },
];
