import { Fragment } from "react";

/** Keeps "KI-Agenten" or "E-Mail" on one line. The text itself stays plain for search and copying. */
export function KeepWords({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 ? " " : null}
      {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
    </Fragment>
  ));
}
