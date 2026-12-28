import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AutomationExample } from "@/components/AutomationExample";
import { LandingPage } from "@/components/LandingPage";
import { BaumfitReplay } from "@/components/replay/BaumfitReplay";
import { aiLanding } from "@/data/aiLanding";
import { aiLandingPath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/ogMeta";

export const dynamic = "force-static";

const copy = aiLanding.en;

export function generateStaticParams() {
  return [{ locale: "en" }];
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  return pageMetadata({
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: aiLandingPath(locale),
    alternates: { de: aiLandingPath("de"), en: aiLandingPath("en") },
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  return (
    <LandingPage
      locale={locale}
      offering="build"
      copy={copy}
      below={<BaumfitReplay locale={locale} />}
      example={(className) => <AutomationExample locale={locale} className={className} />}
    />
  );
}
