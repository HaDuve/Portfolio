import { homeSeoMeta } from "./homeSeoMeta";

export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "de";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

const BASE = "https://hannesduve.com";

/** Pages whose slug differs per language. Slugs are chosen per market, see ADR-0001 and ADR-0006. */
export const LOCALIZED_SLUGS = {
  ai: { de: "ki-integration-automatisierung", en: "ai-integration-automation" },
  apps: { de: "app-entwickeln-freelancer", en: "freelance-app-development" },
  coaching: { de: "programmieren-lernen-mit-ki", en: "vibe-coding-coach" },
  privacy: { de: "datenschutz", en: "privacy" },
} as const satisfies Record<string, Record<Locale, string>>;

export function localePath(locale: Locale, subPath = ""): string {
  const p = subPath.replace(/^\//, "").replace(/\/$/, "");
  return p ? `/${locale}/${p}/` : `/${locale}/`;
}

/** The same page in the other language, for hreflang and the language link. */
export function getAlternateLocalePath(pathname: string, target: Locale): string {
  const [first, ...sub] = pathname.split("/").filter(Boolean);
  if (!first || !isLocale(first)) return localePath(target);
  const pair = Object.values(LOCALIZED_SLUGS).find((slugs) => slugs[first] === sub[0]);
  return localePath(target, pair ? pair[target] : sub.join("/"));
}

/** Landing page for AI integration and automation. */
export function aiLandingPath(locale: Locale): string {
  return localePath(locale, LOCALIZED_SLUGS.ai[locale]);
}

/** Landing page for app development without AI. */
export function appLandingPath(locale: Locale): string {
  return localePath(locale, LOCALIZED_SLUGS.apps[locale]);
}

/** Landing page for coaching. */
export function coachingLandingPath(locale: Locale): string {
  return localePath(locale, LOCALIZED_SLUGS.coaching[locale]);
}

export function impressumPath(locale: Locale): string {
  return localePath(locale, "impressum");
}

export function datenschutzPath(locale: Locale): string {
  return localePath(locale, LOCALIZED_SLUGS.privacy[locale]);
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

export const siteCopy = {
  de: homeSeoMeta("de"),
  en: homeSeoMeta("en"),
} as const;
