import type { Locale } from "./i18n";
import { SITE_NAME } from "./site";

export type HomeSeoCopy = {
  description: string;
  title: string;
};

/** Head term since the move to AI engineering (ADR-0006). Not yet checked in Keyword Planner. */
export const homePrimaryKeyword: Record<Locale, string> = {
  de: "AI Engineer",
  en: "AI Engineer",
};

/** Descriptions stay within the 120 to 160 characters Ahrefs asks for. */
const homeSeoCopy: Record<Locale, HomeSeoCopy> = {
  de: {
    title: `${homePrimaryKeyword.de} für KI-Integration und Apps | ${SITE_NAME}`,
    description:
      "Hannes Duve, AI Engineer: Ich baue KI in deine Software ein, automatisiere Abläufe und entwickle Apps. Prototyp ab 1.500 €, Erstgespräch kostenlos.",
  },
  en: {
    title: `${homePrimaryKeyword.en} for integration, automation and apps | ${SITE_NAME}`,
    description:
      "Hannes Duve, AI engineer in Bremen: I integrate AI into your software, automate workflows and build apps. Prototypes from €1,500, the intro call is free.",
  },
};

export function homeSeoMeta(locale: Locale): HomeSeoCopy {
  return homeSeoCopy[locale];
}
