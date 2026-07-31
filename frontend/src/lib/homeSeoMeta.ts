import type { Locale } from "./i18n";

export type HomeSeoCopy = {
  description: string;
  title: string;
};

/** Owner-validated primary head terms (issue #35, Google Keyword Planner). */
export const homePrimaryKeyword: { de: string; en: string } = {
  de: "App Entwickler",
  en: "App Developer",
};

/**
 * Meta descriptions targeted at Ahrefs 120–160 char band
 * (too short <120, too long >160).
 */
const homeSeoCopy: Record<Locale, HomeSeoCopy> = {
  de: {
    title: `${homePrimaryKeyword.de} — Hannes Duve (DACH)`,
    description:
      "Senior App Entwickler: Mobile, Web & Backend (Next.js, Expo). App-Entwicklung-Kosten ab 60 €/h. Remote für KMU — Coaching, eigene App erstellen.",
  },
  en: {
    title: `${homePrimaryKeyword.en} — Hannes Duve (DACH & EU)`,
    description:
      "Freelance app developer for mobile, web & backend — Next.js, Expo, Node. From €60/h. Remote for DACH & EU — or coaching to build your own app.",
  },
};

export function homeSeoMeta(locale: Locale): HomeSeoCopy {
  return homeSeoCopy[locale];
}
