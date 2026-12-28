import { describe, expect, it } from "vitest";
import legal from "@/data/legal.json";
import { ADS_CONSENT_KEY } from "@/lib/adsConsent";

describe("legal.json privacy disclosures", () => {
  it("documents Google Ads conversion measurement in DE and EN", () => {
    expect(legal.datenschutzDe).toContain("Google Ads (Conversion-Messung)");
    expect(legal.datenschutzEn).toContain("Google Ads (conversion measurement)");
  });

  it("bases Google Ads on consent, and says how to withdraw it", () => {
    const google = (text: string) => text.slice(text.indexOf("Google Ads ("), text.indexOf("Ahrefs Web Analytics:"));
    const de = google(legal.datenschutzDe);
    const en = google(legal.datenschutzEn);
    expect(de).toContain("Art. 6 Abs. 1 lit. a DSGVO");
    expect(en).toContain("Art. 6(1)(a) GDPR");
    expect(de).toContain("„Cookie-Einstellungen“");
    expect(en).toContain("“Cookie settings”");
    expect(de + en).not.toMatch(/berechtigtes Interesse|legitimate interest/);
    expect(de).toContain(ADS_CONSENT_KEY);
    expect(en).toContain(ADS_CONSENT_KEY);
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
