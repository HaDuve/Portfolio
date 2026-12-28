import type { Metadata } from "next";
import type { Locale } from "./i18n";
import { SITE_NAME, SITE_URL } from "./site";

const ALT: Record<Locale, string> = {
  de: "Nahtlos: Deine eigene KI, eingebaut in deine Arbeit. Von Hannes Duve, AI Engineer.",
  en: "Nahtlos: Your own AI, built into the way you work. By Hannes Duve, AI engineer.",
};

/** Static cards in public/. Include them on every page's Open Graph and Twitter block. */
export function localeOgImages(locale: Locale) {
  return [{ url: `/og-${locale}.png`, width: 1200, height: 630, alt: ALT[locale] }];
}

type PageMeta = {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  /** The same page per language. */
  alternates: Record<Locale, string>;
};

export function pageMetadata({ locale, title, description, path, alternates }: PageMeta): Metadata {
  const images = localeOgImages(locale);
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: { "de-DE": alternates.de, en: alternates.en, "x-default": alternates.de },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      locale: locale === "en" ? "en_US" : "de_DE",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
