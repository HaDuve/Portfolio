"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SchedulingPlacement } from "@/lib/click-telemetry";
import {
  aiLandingPath,
  appLandingPath,
  coachingLandingPath,
  getAlternateLocalePath,
  localePath,
  type Locale,
} from "@/lib/i18n";
import { SITE_NAME } from "@/lib/site";
import { SchedulingLink } from "./SchedulingLink";

const copy = {
  de: {
    nav: "Hauptnavigation",
    home: `${SITE_NAME}, Startseite`,
    ai: "KI-Integration",
    apps: "Apps",
    prices: "Preise",
    book: "Gespräch buchen",
    bookShort: "Buchen",
    menu: "Menü",
    close: "Schließen",
    other: "English",
  },
  en: {
    nav: "Main navigation",
    home: `${SITE_NAME}, home`,
    ai: "AI integration",
    apps: "Apps",
    prices: "Prices",
    book: "Book a call",
    bookShort: "Book",
    menu: "Menu",
    close: "Close",
    other: "Deutsch",
  },
} as const;

/** The offering is part of the name on landing pages, so a booking says what it is about. */
function bookingPlacement(pathname: string, locale: Locale): SchedulingPlacement {
  const at = (path: string) => pathname.startsWith(path.slice(0, -1));
  if (at(aiLandingPath(locale)) || at(appLandingPath(locale))) return "hero-freelance";
  if (at(coachingLandingPath(locale))) return "hero-coaching";
  return "header";
}

export function Header({ locale, schedulingUrl }: { locale: Locale; schedulingUrl: string }) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [bookable, setBookable] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const t = copy[locale];
  const home = localePath(locale);
  const other: Locale = locale === "de" ? "en" : "de";
  /** Bound to the page it was opened on, so going somewhere else closes it. */
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  /** One booking button at a time: this one waits until the page's own has scrolled away. */
  useEffect(() => {
    const first = document.querySelector("[data-book-first]");
    /* Fast scrolling delivers several entries at once. Only the last one is current. */
    const observer = new IntersectionObserver(
      (entries) => setBookable(!entries[entries.length - 1].isIntersecting),
      { rootMargin: "-64px 0px 0px" },
    );
    observer.observe(first ?? document.createElement("i"));
    return () => observer.disconnect();
  }, [pathname]);

  const links = [
    { href: aiLandingPath(locale), label: t.ai },
    { href: appLandingPath(locale), label: t.apps },
    { href: `${home}#prices`, label: t.prices },
  ];

  const language = (className: string) => (
    <Link
      href={getAlternateLocalePath(pathname, other)}
      hrefLang={other}
      lang={other}
      className={className}
      onClick={close}
    >
      {t.other}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="wrap flex h-16 items-center gap-3 sm:gap-8">
        <Link
          href={home}
          aria-label={t.home}
          className="mr-auto whitespace-nowrap py-3 text-read font-extrabold tracking-tight md:mr-0"
        >
          {SITE_NAME}
        </Link>
        <nav aria-label={t.nav} className="mr-auto hidden gap-7 text-ui md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === pathname ? "page" : undefined}
              className="py-3 decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <SchedulingLink
          href={schedulingUrl}
          placement={bookingPlacement(pathname, locale)}
          locale={locale}
          className={`btn btn-quiet !min-h-11 whitespace-nowrap !px-4 !py-1.5 sm:!px-5 ${bookable ? "" : "!hidden"}`}
        >
          <span className="sm:hidden">{t.bookShort}</span>
          <span className="hidden sm:inline">{t.book}</span>
        </SchedulingLink>
        {language("hidden py-3 text-ui hover:underline hover:decoration-2 hover:underline-offset-8 md:block")}
        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 min-h-11 px-2 text-ui md:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? t.close : t.menu}
        </button>
      </div>
      <nav
        id="site-menu"
        hidden={!open}
        aria-label={t.menu}
        className="absolute inset-x-0 top-full border-b border-border bg-background pb-4 md:hidden"
      >
        <div className="wrap flex flex-col">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === pathname ? "page" : undefined}
              className="border-b border-border py-3.5 text-lead font-bold tracking-tight"
              onClick={close}
            >
              {item.label}
            </Link>
          ))}
          {language("py-3.5 text-read")}
        </div>
      </nav>
    </header>
  );
}
