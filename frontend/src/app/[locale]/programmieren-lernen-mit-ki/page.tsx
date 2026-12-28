import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { PromptExample } from "@/components/PromptExample";
import { coachingLanding } from "@/data/coachingLanding";
import { coachingLandingPath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/ogMeta";

export const dynamic = "force-static";

const copy = coachingLanding.de;

export function generateStaticParams() {
  return [{ locale: "de" }];
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "de") return {};
  return pageMetadata({
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: coachingLandingPath(locale),
    alternates: { de: coachingLandingPath("de"), en: coachingLandingPath("en") },
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "de") notFound();
  return (
    <LandingPage
      locale={locale}
      offering="coaching"
      copy={copy}
      beside={<PromptExample locale={locale} />}
    />
  );
}
