import { describe, expect, it } from "vitest";
import { baumfitCopy, baumfitFrames, baumfitStory, formatEuro, GIRTH, quoteFor } from "./baumfitReplay";
import { locales } from "./i18n";
import { replayLength } from "./replay";

describe.each(locales)("Baumfit replay (%s)", (locale) => {
  const frames = baumfitFrames(locale);
  const scenes = frames.map((frame) => frame.scene);
  const t = baumfitCopy(locale);

  it("goes from the prompt to the thinking to the actions", () => {
    const typed = scenes.findIndex((scene) => scene.typed === t.prompt);
    const thinking = scenes.findIndex((scene) => scene.thinking);
    const changed = scenes.findIndex((scene) => scene.girthCm === GIRTH.after);
    const quoted = scenes.findIndex((scene) => scene.view === "quote");
    const asked = scenes.findIndex((scene) => scene.confirm);
    expect(typed).toBeGreaterThan(0);
    expect([typed, thinking, changed, quoted, asked]).toEqual(
      [typed, thinking, changed, quoted, asked].toSorted((a, b) => a - b),
    );
  });

  it("ends with a question to a person, and nothing sent", () => {
    const last = scenes.at(-1)!;
    expect(last).toMatchObject({ confirm: true, thinking: false, view: "quote" });
    expect(scenes.filter((scene) => scene.confirm)).toHaveLength(1);
  });

  it("is short enough to watch to the end", () => {
    expect(replayLength(frames)).toBeLessThan(15_000);
  });

  it("adds up", () => {
    const quote = quoteFor(locale);
    expect(quote.net).toBe(910);
    expect(quote.vat).toBe(172.9);
    expect(quote.total).toBeCloseTo(1082.9);
    expect(baumfitStory(locale).join(" ")).toContain(formatEuro(quote.total, locale));
  });
});
