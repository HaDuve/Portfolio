import type { Locale } from "@/lib/i18n";

const copy = {
  de: {
    title: "Ein Ablauf, den ich für mich gebaut habe",
    body: "Bucht jemand auf dieser Seite ein Gespräch, erkennt der Ablauf am angeklickten Knopf, worum es geht, und schreibt mir eine Nachricht mit Stichpunkten zur Vorbereitung. Dafür reichen feste Regeln, KI braucht es hier nicht.",
    subject: "Erstgespräch gebucht",
    facts: [
      ["Wer", "Mara Beispiel"],
      ["Wann", "12. Januar, 10:00 Uhr"],
      ["Worum", "Projekt, von der Seite KI-Integration"],
    ],
    prepTitle: "Zur Vorbereitung",
    prep: [
      "Was soll entstehen, und was machen die Nutzer zuerst?",
      "Bis wann, und reicht erst ein Prototyp?",
      "Welcher Rahmen ist eingeplant?",
    ],
    note: "Nachgebaut, Name und Termin sind erfunden. Das Original ist mit n8n, Calendly und Discord gebaut.",
  },
  en: {
    title: "A workflow I built for myself",
    body: "When someone books a call on this site, the workflow tells from the button they clicked what it is about and sends me a message with notes to prepare. Fixed rules are enough for that, no AI needed.",
    subject: "Intro call booked",
    facts: [
      ["Who", "Mara Example"],
      ["When", "12 January, 10:00"],
      ["About", "Project, from the AI integration page"],
    ],
    prepTitle: "To prepare",
    prep: [
      "What should it become, and what do users do first?",
      "By when, and is a prototype enough to start?",
      "What budget is planned?",
    ],
    note: "Rebuilt, with a made-up name and date. The original is built with n8n, Calendly and Discord.",
  },
} as const;

/** Hannes's own booking alert (HaDuve/n8n). Rule-based, so the text says so. */
export function AutomationExample({ locale, className }: { locale: Locale; className: string }) {
  const t = copy[locale];
  return (
    <section id="automation" aria-labelledby="automation-title" className={className}>
      <h2 id="automation-title" className="h-section max-w-[14ch]">
        {t.title}
      </h2>
      <div>
        <p className="max-w-[60ch]">{t.body}</p>
        <div className="mt-7 rounded-[10px] bg-card p-5 sm:p-7">
          <p className="text-lead font-extrabold tracking-tight">{t.subject}</p>
          <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1 text-ui">
            {t.facts.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-ui font-bold">{t.prepTitle}</p>
          <ul className="mt-1 list-disc pl-5 text-ui">
            {t.prep.map((line) => (
              <li key={line} className="py-0.5">
                {line}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-small text-muted">{t.note}</p>
      </div>
    </section>
  );
}
