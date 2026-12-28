import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(path.join(__dirname, "../app/globals.css"), "utf8");
const block = (selector: string) => {
  const start = css.indexOf(`${selector} {`);
  return css.slice(start, css.indexOf("}", start));
};

type Colour = { l: number; c: number; h: number };

function token(theme: string, name: string): Colour {
  const match = new RegExp(`--${name}: oklch\\(([\\d.]+)% ([\\d.]+) ([\\d.]+)\\)`).exec(block(theme));
  if (!match) throw new Error(`${name} is missing in ${theme}`);
  return { l: Number(match[1]) / 100, c: Number(match[2]), h: Number(match[3]) };
}

/** Relative luminance of an OKLCH colour. */
function luminance({ l, c, h }: Colour): number {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  const red = clamp(4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S);
  const green = clamp(-1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S);
  const blue = clamp(-0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(one: Colour, other: Colour): number {
  const [low, high] = [luminance(one), luminance(other)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

describe.each([":root", ".dark"])("colours in %s", (theme) => {
  it.each([
    ["fg", "bg"],
    ["fg", "surface"],
    ["muted", "bg"],
    ["muted", "surface"],
    ["on-accent", "fg"],
  ])("%s on %s is readable (4.5:1)", (text, ground) => {
    expect(contrast(token(theme, text), token(theme, ground))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(["mark", "mark-ok", "mark-stop"])("ink on %s is readable (4.5:1)", (marker) => {
    expect(contrast(token(":root", "on-mark"), token(theme, marker))).toBeGreaterThanOrEqual(4.5);
  });
});

describe("theme mapping", () => {
  it("gives Tailwind the same tokens", () => {
    for (const [name, value] of [
      ["background", "bg"],
      ["foreground", "fg"],
      ["card", "surface"],
      ["mark", "mark"],
      ["mark-ok", "mark-ok"],
      ["mark-stop", "mark-stop"],
    ]) {
      expect(css).toContain(`--color-${name}: var(--${value})`);
    }
  });
});
