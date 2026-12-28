import { describe, it, expect } from "vitest";
import { offeringBaselineEur, offeringLadder } from "./offeringLadder";

describe("offeringBaselineEur", () => {
  it("anchors hourly and coaching session at 100 EUR", () => {
    expect(offeringBaselineEur.hourly).toBe(100);
    expect(offeringBaselineEur.coachingSession).toBe(100);
  });

  it("matches ladder tier display baselines from CONTEXT / ADR-0005", () => {
    expect(offeringBaselineEur.tiers["micro-mvp"]).toBe(1500);
    expect(offeringBaselineEur.tiers.mvp).toBe(6000);
    expect(offeringBaselineEur.tiers.ongoing).toBe(1500);
  });

  it("prices every tier as hours times the hourly rate", () => {
    const hours = { "micro-mvp": 15, mvp: 60, ongoing: 15 } as const;
    for (const { id, price } of [...offeringLadder("de").tiers, ...offeringLadder("en").tiers]) {
      expect(offeringBaselineEur.tiers[id]).toBe(hours[id] * offeringBaselineEur.hourly);
      expect(Number(price.replace(/\D/g, ""))).toBe(offeringBaselineEur.tiers[id]);
    }
  });

  it("stays aligned with displayed hourly rate copy", () => {
    expect(offeringLadder("de").hourlyRate).toMatch(/100\s*€/);
    expect(offeringLadder("en").hourlyRate).toMatch(/100\s*€/);
  });
});
