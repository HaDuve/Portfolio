"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore, type Ref } from "react";
import {
  answerAdsQuestion,
  isAdsQuestionReopened,
  readAdsConsent,
  reopenAdsQuestion,
  subscribeToAdsConsent,
  type AdsConsent as Answer,
} from "@/lib/adsConsent";
import { followAdsConsent } from "@/lib/google-ads";
import { datenschutzPath, type Locale } from "@/lib/i18n";
import { KeepWords } from "./KeepWords";

const copy = {
  de: {
    title: "Darf Google messen, ob meine Anzeigen wirken?",
    body: "Dafür lädt die Seite ein Skript von Google. Es setzt Cookies und sendet Daten an Google, auch in die USA. Ohne dein Ja passiert das nicht. Ändern kannst du das jederzeit am Seitenende unter „Cookie-Einstellungen“.",
    privacy: "Datenschutz",
    agree: "Zustimmen",
    decline: "Ablehnen",
    granted: "Bisher: zugestimmt.",
    denied: "Bisher: abgelehnt.",
    settings: "Cookie-Einstellungen",
  },
  en: {
    title: "May Google measure whether my ads work?",
    body: "For that, the page loads a script from Google. It sets cookies and sends data to Google, also to the USA. Without your yes, this does not happen. You can change your answer any time under “Cookie settings” at the bottom of the page.",
    privacy: "Privacy",
    agree: "Agree",
    decline: "Decline",
    granted: "So far: agreed.",
    denied: "So far: declined.",
    settings: "Cookie settings",
  },
} as const;

const SETTINGS_ID = "ads-consent-settings";

/** Asks once whether Google Ads may measure, and loads Google's tag only after a yes. */
export function AdsConsent({ locale }: { locale: Locale }) {
  const consent = useSyncExternalStore<Answer | null | "unknown">(
    subscribeToAdsConsent,
    readAdsConsent,
    () => "unknown",
  );
  const reopened = useSyncExternalStore(subscribeToAdsConsent, isAdsQuestionReopened, () => false);
  const region = useRef<HTMLElement>(null);

  useEffect(() => {
    if (consent !== "unknown") followAdsConsent(consent);
  }, [consent]);

  useEffect(() => {
    if (reopened) region.current?.focus({ preventScroll: true });
  }, [reopened]);

  if (consent === "unknown" || (consent !== null && !reopened)) return null;

  const answer = (value: Answer) => {
    answerAdsQuestion(value);
    if (reopened) document.getElementById(SETTINGS_ID)?.focus();
  };

  return <AdsQuestion ref={region} locale={locale} consent={consent} onAnswer={answer} />;
}

type QuestionProps = {
  ref?: Ref<HTMLElement>;
  locale: Locale;
  consent: Answer | null;
  onAnswer: (answer: Answer) => void;
};

/** The strip itself. Both answers look the same and take one click. */
export function AdsQuestion({ ref, locale, consent, onAnswer }: QuestionProps) {
  const t = copy[locale];
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-labelledby="ads-consent-title"
      data-nosnippet
      data-ads-question
      className="sticky bottom-0 z-40 max-h-[60dvh] overflow-y-auto border-t border-border bg-background py-4 -outline-offset-4"
    >
      <div className="wrap grid items-center gap-x-16 gap-y-4 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h2 id="ads-consent-title" className="text-ui tracking-tight">
            {t.title}
          </h2>
          <p className="mt-1 max-w-[80ch] text-small">
            <KeepWords text={t.body} />{" "}
            <Link href={datenschutzPath(locale)} className="link">
              {t.privacy}
            </Link>
            {consent ? <strong className="mt-1 block">{t[consent]}</strong> : null}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" className="btn btn-quiet" onClick={() => onAnswer("denied")}>
            {t.decline}
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => onAnswer("granted")}>
            {t.agree}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Stands in the footer, so the answer is as easy to change as it was to give. */
export function AdsConsentSettings({ locale }: { locale: Locale }) {
  return (
    <button id={SETTINGS_ID} type="button" onClick={reopenAdsQuestion} className="link min-h-11">
      {copy[locale].settings}
    </button>
  );
}
