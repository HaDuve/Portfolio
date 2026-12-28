import { describe, expect, it } from "vitest";
import { locales } from "./i18n";
import { ondojoCopy, ondojoFrames, slideCaption } from "./ondojoReplay";
import { replayLength } from "./replay";

describe.each(locales)("Ondojo replay (%s)", (locale) => {
  const frames = ondojoFrames(locale);
  const scenes = frames.map((frame) => frame.scene);
  const t = ondojoCopy(locale);

  it("types the prompt, thinks, then builds slide after slide", () => {
    expect(scenes.some((scene) => scene.typed === t.prompt)).toBe(true);
    const built = scenes.filter((scene) => scene.pending).map((scene) => scene.slides);
    expect(built).toEqual(built.toSorted((a, b) => a - b));
    expect(built.at(-1)).toBe(t.slides.length);
  });

  it("shows a slide only after the step that names it", () => {
    t.slides.forEach((slide, index) => {
      const scene = scenes.find((entry) => entry.slides === index + 1)!;
      expect(t.steps.slice(0, scene.steps).some((step) => step.includes(slide.name))).toBe(true);
    });
  });

  it("ends with the answer and the finished slides on the phone", () => {
    expect(scenes.at(-1)).toMatchObject({ pending: false, answered: true, slides: 3, tab: "preview" });
    expect(slideCaption(t, 3)).toContain(t.slides[2].name);
  });

  it("is short enough to watch to the end", () => {
    expect(replayLength(frames)).toBeLessThan(17_000);
  });
});
