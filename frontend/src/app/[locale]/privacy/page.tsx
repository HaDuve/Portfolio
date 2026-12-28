import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import legalData from "@/data/legal.json";
import { localeOgImages } from "@/lib/ogMeta";
import type { LegalContent } from "@/types/legal";

const legal = legalData as LegalContent;

const BASE = "https://hannesduve.com";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ locale: "en" }];
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") {
    return {};
  }
  const title = "Privacy policy";
  const description =
    "Privacy policy for hannesduve.com — how personal data is collected, processed, and protected on this freelance portfolio website.";
  return {
    title,
    description,
    alternates: {
      canonical: "/en/privacy/",
      languages: {
        "de-DE": "/de/datenschutz/",
        en: "/en/privacy/",
        "x-default": "/de/datenschutz/",
      },
    },
    openGraph: {
      title,
      description,
      url: `${BASE}/en/privacy/`,
      locale: "en_US",
      type: "website",
      images: localeOgImages("en"),
    },
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }

  return <LegalPage title="Privacy" body={legal.datenschutzEn} />;
}
