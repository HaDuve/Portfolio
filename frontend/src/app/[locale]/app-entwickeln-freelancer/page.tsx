import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { ProjectStage } from "@/components/ProjectStage";
import { appLanding } from "@/data/appLanding";
import { appLandingPath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/ogMeta";

export const dynamic = "force-static";

const copy = appLanding.de;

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
    path: appLandingPath(locale),
    alternates: { de: appLandingPath("de"), en: appLandingPath("en") },
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "de") notFound();
  return (
    <LandingPage
      locale={locale}
      offering="build"
      copy={copy}
      beside={<ProjectStage locale={locale} />}
    />
  );
}
