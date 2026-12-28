import type { Locale } from "@/lib/i18n";
import { MODEL_TRIAL, TRIAL_TASKS } from "@/lib/modelTrial";
import styles from "./ModelTrial.module.css";

const copy = {
  de: {
    caption: "Vier Modelle im Vergleich",
    model: "Modell",
    passed: "Gelöste Aufgaben",
    time: "Zeit je Aufgabe",
    timeShort: "Zeit",
    eu: "Daten in der EU",
    euShort: "In der EU",
    of: "von",
    yes: "ja",
    no: "nein",
    note: "Gemessen am 25. Dezember 2026. Die Zeit ist der Median. Ob die Daten in der EU bleiben, gilt für dieses Projekt.",
  },
  en: {
    caption: "Four models compared",
    model: "Model",
    passed: "Tasks solved",
    time: "Time per task",
    timeShort: "Time",
    eu: "Data in the EU",
    euShort: "In the EU",
    of: "of",
    yes: "yes",
    no: "no",
    note: "Measured on 25 December 2026. Time is the median. Whether data stays in the EU applies to this project.",
  },
} as const;

export function ModelTrial({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <div>
      <table className={styles.table}>
        <caption className="sr-only">{t.caption}</caption>
        <thead>
          <tr>
            <th scope="col">{t.model}</th>
            <th scope="col">{t.passed}</th>
            <th scope="col">{t.time}</th>
            <th scope="col">{t.eu}</th>
          </tr>
        </thead>
        <tbody>
          {MODEL_TRIAL.map((model) => (
            <tr key={model.name}>
              <th scope="row">
                <span className={model.chosen ? "mark mark-ok" : undefined}>{model.name}</span>
              </th>
              <td className={styles.passed}>
                <span className={styles.tasks} aria-hidden>
                  {Array.from({ length: TRIAL_TASKS }, (_, index) => (
                    <i key={index} data-missed={index >= model.passed || undefined} />
                  ))}
                </span>
                <span className={styles.count}>
                  {model.passed} {t.of} {TRIAL_TASKS}
                </span>
              </td>
              <td data-label={t.timeShort}>{model.seconds} s</td>
              <td data-label={t.euShort}>{model.eu ? t.yes : t.no}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-5 text-small text-muted">{t.note}</p>
    </div>
  );
}
