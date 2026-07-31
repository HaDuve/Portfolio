import type { Metadata } from "next";
import type { Locale } from "./i18n";

export const OG_IMAGE_ALT =
  "Hannes Duve — Freelance full-stack and mobile development (DACH)";

/** File-based opengraph-image under `[locale]/` — include on every page OG block. */
export function localeOgImages(
  locale: Locale,
): NonNullable<NonNullable<Metadata["openGraph"]>["images"]> {
  return [
    {
      url: `/${locale}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: OG_IMAGE_ALT,
    },
  ];
}
