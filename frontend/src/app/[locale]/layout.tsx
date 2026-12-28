import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Schibsted_Grotesk } from "next/font/google";
import Script from "next/script";
import { AdsConsent } from "@/components/AdsConsent";
import { AhrefsAnalytics } from "@/components/AhrefsAnalytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/app/json-ld";
import profile from "@/data/profile.json";
import { googleAdsConfigured } from "@/lib/google-ads";
import { isLocale, siteCopy, type Locale } from "@/lib/i18n";
import { localeOgImages } from "@/lib/ogMeta";

/** Its capital I has serifs: "KI" and "AI" never read as "Kl" and "Al". */
const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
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
      images: localeOgImages(locale),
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
      className={`${schibsted.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <AhrefsAnalytics />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        <JsonLd locale={locale} />
        <Header locale={locale} schedulingUrl={profile.schedulingUrl} />
        {children}
        <Footer locale={locale} />
        {googleAdsConfigured ? <AdsConsent locale={locale} /> : null}
      </body>
    </html>
  );
}
