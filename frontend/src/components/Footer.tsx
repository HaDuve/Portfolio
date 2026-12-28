import Link from "next/link";
import profile from "@/data/profile.json";
import { googleAdsConfigured } from "@/lib/google-ads";
import { coachingLandingPath, datenschutzPath, impressumPath, type Locale } from "@/lib/i18n";
import { SITE_NAME } from "@/lib/site";
import { AdsConsentSettings } from "./AdsConsent";
import { ThemeToggle } from "./ThemeToggle";

export function Footer({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const link = "link inline-flex min-h-11 items-center";
  return (
    <footer className="mt-auto py-8 text-ui">
      <div className="wrap flex flex-wrap items-center gap-x-7 gap-y-1">
        <p className="w-full sm:mr-auto sm:w-auto">
          {SITE_NAME} {de ? "von" : "by"} Hannes Duve, Bremen
        </p>
        {profile.social.map((item) => (
          <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={link}>
            {item.label}
          </a>
        ))}
        <Link href={coachingLandingPath(locale)} className={link}>
          Coaching
        </Link>
        <Link href={impressumPath(locale)} className={link}>
          {de ? "Impressum" : "Imprint"}
        </Link>
        <Link href={datenschutzPath(locale)} className={link}>
          {de ? "Datenschutz" : "Privacy"}
        </Link>
        {googleAdsConfigured ? <AdsConsentSettings locale={locale} /> : null}
        <ThemeToggle locale={locale} />
      </div>
    </footer>
  );
}
