import { describe, expect, it } from "vitest";
import { playBeats, replayLength, typeBeats } from "./replay";

type Scene = { typed: string; sent: boolean };
const start: Scene = { typed: "", sent: false };

describe("replay", () => {
  it("keeps every change until another one replaces it", () => {
    const frames = playBeats<Scene>(start, [[{ typed: "Hi" }, 10], [{ sent: true }, 20], [{ typed: "" }, 0]]);
    expect(frames.map((frame) => frame.scene)).toEqual([
      { typed: "Hi", sent: false },
      { typed: "Hi", sent: true },
      { typed: "", sent: true },
    ]);
  });

  it("types one character at a time and rests after a sentence", () => {
    const beats = typeBeats<Scene>("Ja. B", 10);
    expect(beats.map(([change]) => change.typed)).toEqual(["J", "Ja", "Ja.", "Ja. ", "Ja. B"]);
    expect(beats[2][1]).toBeGreaterThan(beats[1][1]);
  });

  it("does not count the last picture, which stays", () => {
    expect(replayLength(playBeats<Scene>(start, [[{}, 100], [{}, 50], [{}, 999]]))).toBe(150);
  });
});
