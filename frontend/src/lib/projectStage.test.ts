import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { locales } from "./i18n";
import { stageProjects } from "./projectStage";

const publicFile = (src: string) => path.join(__dirname, "../../public", src);
const MAX_FILM_BYTES = 1.5 * 1024 * 1024;
const MAX_PICTURE_BYTES = 130 * 1024;

describe.each(locales)("project stage (%s)", (locale) => {
  const projects = stageProjects(locale);

  it("shows five projects, Budget for Nomads first", () => {
    expect(projects.map((project) => project.id)).toEqual([
      "budget",
      "manhunt",
      "hourden",
      "trinkh2o",
      "wikifolio",
    ]);
  });

  it.each(projects)("$name: every picture exists and stays light", (project) => {
    const pictures = [project.icon, project.screen, project.art].filter((src) => src !== null);
    for (const src of pictures) {
      expect(existsSync(publicFile(src)), src).toBe(true);
      expect(statSync(publicFile(src)).size, src).toBeLessThan(MAX_PICTURE_BYTES);
    }
    expect(project.screen ?? project.art).not.toBeNull();
    expect(project.screenAlt).not.toBe("");
  });

  it("only plays films that exist, stay light and have captions in order", () => {
    const films = projects.flatMap((project) => project.film ?? []);
    expect(films).toHaveLength(4);
    for (const film of films) {
      expect(statSync(publicFile(film.src)).size, film.src).toBeLessThan(MAX_FILM_BYTES);
      const starts = film.chapters.map((chapter) => chapter.at);
      expect(starts[0]).toBe(0);
      expect(starts).toEqual([...starts].sort((a, b) => a - b));
      expect(starts.at(-1)).toBeLessThan(film.seconds);
    }
  });

  it("links every project over https", () => {
    for (const { link } of projects) {
      expect(link.href).toMatch(/^https:\/\//);
      expect(link.label).not.toBe("");
    }
  });
});
