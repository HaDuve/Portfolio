import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import { AhrefsAnalytics } from "@/components/AhrefsAnalytics";
import { GoogleAdsTag } from "@/components/GoogleAdsTag";
import { Header } from "@/components/Header";
import { JsonLd } from "@/app/json-ld";
import profile from "@/data/profile.json";
import { ACTIVE_MOTION_CUTS } from "@/lib/motionBudget";
import { isLocale, siteCopy, type Locale } from "@/lib/i18n";
import { localeOgImages } from "@/lib/ogMeta";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const displaySerif = Instrument_Serif({
  variable: "--font-display-serif",
  subsets: ["latin"],
  weight: "400",
});

const themeInit = `
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (t === "dark") document.documentElement.classList.add("dark");
    else if (t === "light") document.documentElement.classList.remove("dark");
    else if (
      t === "system" ||
      !t
    ) {
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.documentElement.classList.add("dark");
      }
    }
  } catch (e) {}
})();
`;

export function generateStaticParams() {
  return [{ locale: "de" }, { locale: "en" }];
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: l } = await params;
  if (!isLocale(l)) {
    return { title: "Not found" };
  }
  const locale = l;
  const copy = siteCopy[locale];
  const isEn = locale === "en";

  return {
    title: {
      default: copy.title,
      template: "%s · Hannes Duve",
    },
    description: copy.description,
    metadataBase: new URL("https://hannesduve.com"),
    alternates: {
      canonical: `/${locale}/`,
      languages: {
        "de-DE": "/de/",
        "de-AT": "/de/",
        "de-CH": "/de/",
        en: "/en/",
        "x-default": "/de/",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: `https://hannesduve.com/${locale}/`,
      siteName: "Hannes Duve",
      locale: isEn ? "en_US" : "de_DE",
      alternateLocale: isEn
        ? ["de_DE", "de_AT", "de_CH"]
        : ["de_AT", "de_CH", "en_US"],
      type: "website",
      images: localeOgImages(locale),
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
    },
    category: "technology",
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: l } = await params;
  if (!isLocale(l)) {
    notFound();
  }
  const locale = l as Locale;

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${displaySerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <GoogleAdsTag />
        {ACTIVE_MOTION_CUTS.introSequence ? null : (
          <link rel="preload" href="/fan-object.png" as="image" type="image/png" />
        )}
        <AhrefsAnalytics />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        <JsonLd locale={locale} />
        <Header locale={locale} schedulingUrl={profile.schedulingUrl} />
        {children}
      </body>
    </html>
  );
}
