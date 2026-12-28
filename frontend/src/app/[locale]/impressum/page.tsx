import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import legalData from "@/data/legal.json";
import { isLocale, type Locale } from "@/lib/i18n";
import { localeOgImages } from "@/lib/ogMeta";
import { SITE_URL } from "@/lib/site";
import type { LegalContent } from "@/types/legal";

const legal = legalData as LegalContent;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: l } = await params;
  if (!isLocale(l)) {
    return {};
  }
  const locale = l;
  const isEn = locale === "en";
  const title = isEn ? "Imprint" : "Impressum";
  const description = isEn
    ? "Legal notice (Impressum) for Hannes Duve — provider identification and contact details required under German law for this website."
    : "Impressum von Hannes Duve — gesetzliche Anbieterkennzeichnung gemäß § 5 TMG und § 55 RStV für diese Website und Kontaktangaben.";
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/impressum/`,
      languages: {
        "de-DE": "/de/impressum/",
        en: "/en/impressum/",
        "x-default": "/de/impressum/",
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}/impressum/`,
      locale: isEn ? "en_US" : "de_DE",
      type: "website",
      images: localeOgImages(locale),
    },
  };
}

export default async function ImpressumPage({ params }: Props) {
  const { locale: l } = await params;
  if (!isLocale(l)) {
    notFound();
  }
  const locale = l as Locale;
  const isEn = locale === "en";
  const body = isEn ? legal.impressumEn : legal.impressumDe;

  return <LegalPage title={isEn ? "Imprint" : "Impressum"} body={body} />;
}
