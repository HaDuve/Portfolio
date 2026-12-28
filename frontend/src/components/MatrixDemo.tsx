"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { buildSlide, matrixDoc, type InkMeaning } from "@/lib/matrixDemo";
import styles from "./MatrixDemo.module.css";

const copy = {
  de: {
    doc: "Das Dokument der Autorin",
    slide: "Die Folie",
    legend: "Blau heißt in diesem Dokument",
    instruction: "Regieanweisung",
    text: "Text für Lernende",
  },
  en: {
    doc: "The author’s document",
    slide: "The slide",
    legend: "In this document, blue means",
    instruction: "Instruction",
    text: "Text for learners",
  },
} as const;

const MEANINGS: readonly InkMeaning[] = ["instruction", "text"];

export function MatrixDemo({ locale }: { locale: Locale }) {
  const [blueMeans, setBlueMeans] = useState<InkMeaning>("instruction");
  const t = copy[locale];
  const doc = matrixDoc(locale);

  return (
    <div className={styles.demo}>
      <figure className={styles.side}>
        <figcaption>{t.doc}</figcaption>
        <div className={styles.paper}>
          <p>{doc.question}</p>
          <p className={styles.blue}>{doc.instruction}</p>
          {doc.answers.map((answer) => (
            <p key={answer}>{answer}</p>
          ))}
        </div>
      </figure>

      <fieldset className={styles.legend}>
        <legend>{t.legend}</legend>
        <div className={styles.options}>
          {MEANINGS.map((meaning) => (
            <label key={meaning}>
              <input
                type="radio"
                name="blue-means"
                value={meaning}
                checked={blueMeans === meaning}
                onChange={() => setBlueMeans(meaning)}
              />
              <span>{t[meaning]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <figure className={styles.side}>
        <figcaption>{t.slide}</figcaption>
        <div className={styles.slide} aria-live="polite">
          {buildSlide(doc, blueMeans).map((block) => {
            if (block.kind === "heading") {
              return (
                <p key={block.text} className={styles.slideHeading}>
                  {block.text}
                </p>
              );
            }
            if (block.kind === "text") return <p key={block.text}>{block.text}</p>;
            return (
              <ul key="choice" className={styles.choice}>
                {block.answers.map((answer) => (
                  <li key={answer}>{answer}</li>
                ))}
              </ul>
            );
          })}
        </div>
      </figure>
    </div>
  );
}
