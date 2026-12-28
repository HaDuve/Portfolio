import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import legalData from "@/data/legal.json";
import { localeOgImages } from "@/lib/ogMeta";
import { SITE_HOST, SITE_URL } from "@/lib/site";
import type { LegalContent } from "@/types/legal";

const legal = legalData as LegalContent;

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
    `Privacy policy for ${SITE_HOST} — how personal data is collected, processed, and protected on this freelance portfolio website.`;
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
      url: `${SITE_URL}/en/privacy/`,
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
