"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n";

const copy = {
  de: { dark: "Dunkel anzeigen", light: "Hell anzeigen" },
  en: { dark: "Switch to dark", light: "Switch to light" },
} as const;

function subscribe(listener: () => void) {
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle({ locale }: { locale: Locale }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark);
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      /* Private windows may refuse storage. The switch still works for this visit. */
    }
  };

  return (
    <button type="button" onClick={toggle} className="link min-h-11">
      {copy[locale][dark ? "light" : "dark"]}
    </button>
  );
}
