import { describe, expect, it } from "vitest";
import legal from "@/data/legal.json";

describe("legal.json privacy disclosures", () => {
  it("documents Google Ads conversion measurement in DE and EN", () => {
    expect(legal.datenschutzDe).toContain("Google Ads (Conversion-Messung)");
    expect(legal.datenschutzEn).toContain("Google Ads (conversion measurement)");
  });

  it("shows a postal address and no notes to self", () => {
    for (const text of [legal.impressumDe, legal.impressumEn]) {
      expect(text).toMatch(/\d{5} Bremen/);
    }
    expect(JSON.stringify(legal)).not.toMatch(/\[|bitte ergänzen|Please add|prüfen lassen|lawyer/);
  });

  it("documents Ahrefs Web Analytics in DE and EN", () => {
    expect(legal.datenschutzDe).toContain("Ahrefs Web Analytics");
    expect(legal.datenschutzEn).toContain("Ahrefs Web Analytics");
  });
});
