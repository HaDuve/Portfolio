import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import legalData from "@/data/legal.json";
import { localeOgImages } from "@/lib/ogMeta";
import { SITE_URL } from "@/lib/site";
import type { LegalContent } from "@/types/legal";

const legal = legalData as LegalContent;

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ locale: "de" }];
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "de") {
    return {};
  }
  const title = "Datenschutz";
  const description =
    "Datenschutzerklärung von Hannes Duve — wie personenbezogene Daten auf dieser Website verarbeitet, gespeichert und geschützt werden.";
  return {
    title,
    description,
    alternates: {
      canonical: "/de/datenschutz/",
      languages: {
        "de-DE": "/de/datenschutz/",
        en: "/en/privacy/",
        "x-default": "/de/datenschutz/",
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/de/datenschutz/`,
      locale: "de_DE",
      type: "website",
      images: localeOgImages("de"),
    },
  };
}

export default async function DatenschutzPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "de") {
    notFound();
  }

  return <LegalPage title="Datenschutz" body={legal.datenschutzDe} />;
}
