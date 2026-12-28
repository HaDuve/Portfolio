import type { Locale } from "./i18n";

/** What the blue text in a document stands for. The author decides, not the model. */
export type InkMeaning = "instruction" | "text";

export type MatrixDoc = {
  question: string;
  instruction: string;
  answers: readonly string[];
};

export type SlideBlock =
  | { kind: "heading"; text: string }
  | { kind: "text"; text: string }
  | { kind: "choice"; answers: readonly string[] };

const docs: Record<Locale, MatrixDoc> = {
  de: {
    question: "Was hat dich diese Woche Kraft gekostet?",
    instruction: "Auswahl, mehrere Antworten möglich",
    answers: ["Zu wenig Schlaf", "Zu viele Termine", "Ein Konflikt im Team"],
  },
  en: {
    question: "What cost you energy this week?",
    instruction: "Choice, several answers allowed",
    answers: ["Too little sleep", "Too many meetings", "A conflict in the team"],
  },
};

export function matrixDoc(locale: Locale): MatrixDoc {
  return docs[locale];
}

/**
 * Blocks point at the author's sentences, they never repeat them in other words.
 * Read as an instruction, the blue line shapes the slide and stays off it.
 */
export function buildSlide(doc: MatrixDoc, blueMeans: InkMeaning): SlideBlock[] {
  const heading: SlideBlock = { kind: "heading", text: doc.question };
  if (blueMeans === "instruction") {
    return [heading, { kind: "choice", answers: doc.answers }];
  }
  return [
    heading,
    { kind: "text", text: doc.instruction },
    ...doc.answers.map((text): SlideBlock => ({ kind: "text", text })),
  ];
}
