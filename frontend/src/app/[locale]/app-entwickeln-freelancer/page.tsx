import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import profile from "@/data/profile.json";
import {
  appEntwickelnFreelancerFaq,
  appEntwickelnFreelancerMeta,
  appEntwickelnSections,
} from "@/data/appEntwickelnFreelancer";
import { isLocale, type Locale } from "@/lib/i18n";
import { localeOgImages } from "@/lib/ogMeta";
import {
  freelanceLandingSections,
} from "@/lib/serviceLandingSections";
import type { Profile } from "@/types/content";

const BASE = "https://hannesduve.com";
const p = profile as Profile;

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ locale: "de" }];
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: l } = await params;
  if (!isLocale(l) || l !== "de") {
    return {};
  }
  const locale = l;
  const meta = appEntwickelnFreelancerMeta.de;

  const canonical = "/de/app-entwickeln-freelancer/";

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: {
        "de-DE": "/de/app-entwickeln-freelancer/",
        en: "/en/freelance-app-development/",
        "x-default": "/de/app-entwickeln-freelancer/",
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${BASE}${canonical}`,
      locale: "de_DE",
      type: "website",
      images: localeOgImages(locale),
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function AppEntwickelnFreelancerPage({ params }: Props) {
  const { locale: l } = await params;
  if (!isLocale(l) || l !== "de") {
    notFound();
  }
  const locale = l as Locale;
  const copy = appEntwickelnSections.de;
  const faq = appEntwickelnFreelancerFaq.de;

  return (
    <>
      <FaqJsonLd items={faq} locale={locale} />
      <ServiceLandingPage
        locale={locale}
        schedulingUrl={p.schedulingUrl}
        eyebrow={copy.eyebrow}
        h1={copy.h1}
        lead={copy.lead}
        sections={freelanceLandingSections(copy)}
        scopeTitle={copy.scopeTitle}
        scopeExamples={copy.scopeExamples}
        faq={faq}
        variant="freelance"
        cta={{
          title: copy.ctaTitle,
          body: copy.ctaBody,
          buttonLabel: "Gespräch buchen (30 Min.)",
        }}
      />
    </>
  );
}
