import { KeepWords } from "@/components/KeepWords";
import type { Locale } from "@/lib/i18n";

const copy = {
  de: {
    before: "Damit fangen viele an",
    vague: "Bau mir einen Login.",
    after: "So geben wir es dem Modell",
    clear: [
      "Bau einen Login mit E-Mail und Passwort. Nimm die Nutzertabelle, die es schon gibt.",
      "Schreib zuerst einen Test, der ein falsches Passwort ablehnt.",
    ],
    ask: "Zeig mir deinen Plan, bevor du Dateien änderst.",
  },
  en: {
    before: "How many people start",
    vague: "Build me a login.",
    after: "How we put it to the model",
    clear: [
      "Build a login with email and password. Use the users table that already exists.",
      "First write a test that rejects a wrong password.",
    ],
    ask: "Show me your plan before you change any files.",
  },
} as const;

/** What a session changes, as two prompts for the same task. */
export function PromptExample({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <div className="rounded-[10px] bg-card p-5 sm:p-7">
      <p className="text-ui font-bold">{t.before}</p>
      <p className="mt-2 text-muted">{t.vague}</p>
      <p className="mt-8 text-ui font-bold">{t.after}</p>
      <div className="mt-3 rounded-md bg-background p-5 sm:p-6">
        {t.clear.map((line) => (
          <p key={line} className="mb-3 leading-normal">
            <KeepWords text={line} />
          </p>
        ))}
        <p className="text-balance font-bold leading-relaxed">
          <span className="mark">{t.ask}</span>
        </p>
      </div>
    </div>
  );
}
