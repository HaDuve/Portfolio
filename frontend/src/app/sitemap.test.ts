import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  aiLandingPath,
  appLandingPath,
  coachingLandingPath,
  localePath,
  locales,
} from "@/lib/i18n";
import sitemap from "./sitemap";

describe("sitemap", () => {
  const entries = sitemap();
  const priority = (path: string) =>
    entries.find((entry) => entry.url === absoluteUrl(path))?.priority;

  it.each(locales)("lists home and all landing pages in %s", (locale) => {
    expect(priority(localePath(locale))).toBe(1);
    expect(priority(aiLandingPath(locale))).toBe(0.9);
    expect(priority(appLandingPath(locale))).toBe(0.9);
    expect(priority(coachingLandingPath(locale))).toBe(0.9);
  });

  it("lists every page once", () => {
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(entries.length);
    expect(entries).toHaveLength(12);
  });
});
