import { describe, expect, it } from "vitest";
import { buildSlide, matrixDoc } from "./matrixDemo";

describe.each(["de", "en"] as const)("matrix demo (%s)", (locale) => {
  const doc = matrixDoc(locale);
  const texts = (meaning: "instruction" | "text") => JSON.stringify(buildSlide(doc, meaning));

  it("keeps an instruction off the slide and turns the answers into a choice", () => {
    expect(texts("instruction")).not.toContain(doc.instruction);
    expect(buildSlide(doc, "instruction")).toContainEqual({ kind: "choice", answers: doc.answers });
  });

  it("prints the line when it is meant for learners", () => {
    expect(texts("text")).toContain(doc.instruction);
    expect(buildSlide(doc, "text").some((block) => block.kind === "choice")).toBe(false);
  });

  it("uses the author's words unchanged", () => {
    for (const sentence of [doc.question, ...doc.answers]) {
      expect(texts("instruction")).toContain(sentence);
      expect(texts("text")).toContain(sentence);
    }
  });
});
