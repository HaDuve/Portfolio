import { describe, expect, it } from "vitest";
import { aiLanding } from "@/data/aiLanding";
import { appLanding } from "@/data/appLanding";
import { coachingLanding } from "@/data/coachingLanding";
import { homePrimaryKeyword, homeSeoMeta } from "./homeSeoMeta";
import { locales } from "./i18n";

describe("homeSeoMeta", () => {
  it.each(locales)("leads the %s title and description with AI engineer", (locale) => {
    expect(homeSeoMeta(locale).title.startsWith(homePrimaryKeyword[locale])).toBe(true);
    expect(homeSeoMeta(locale).description.toLowerCase()).toContain("ai engineer");
  });
});

describe("app landing page", () => {
  it("keeps the keyword the owner validated for app work", () => {
    expect(appLanding.de.metaTitle).toMatch(/^App entwickeln lassen/);
    expect(appLanding.de.h1).toBe("App entwickeln lassen");
  });
});

describe("meta descriptions", () => {
  const descriptions = locales.flatMap((locale) => [
    [`home ${locale}`, homeSeoMeta(locale).description],
    [`ai ${locale}`, aiLanding[locale].metaDescription],
    [`apps ${locale}`, appLanding[locale].metaDescription],
    [`coaching ${locale}`, coachingLanding[locale].metaDescription],
  ]);

  it.each(descriptions)("%s stays in the 120 to 160 characters Ahrefs asks for", (_, text) => {
    expect(text.length).toBeGreaterThanOrEqual(120);
    expect(text.length).toBeLessThanOrEqual(160);
  });
});
