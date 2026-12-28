/** A replay is a list of still pictures. Each one stays for `hold` milliseconds. */
export type Frame<Scene> = { scene: Scene; hold: number };

/** What changes, and how long the result stays. */
export type Beat<Scene> = readonly [change: Partial<Scene>, hold: number];

export function playBeats<Scene extends object>(start: Scene, beats: readonly Beat<Scene>[]): Frame<Scene>[] {
  let scene = start;
  return beats.map(([change, hold]) => {
    scene = { ...scene, ...change };
    return { scene, hold };
  });
}

/** One beat per character, with a short stop after a word and a longer one after a sentence. */
export function typeBeats<Scene extends { typed: string }>(text: string, perChar: number): Beat<Scene>[] {
  return Array.from({ length: text.length }, (_, index) => {
    const last = text[index];
    const factor = last === "." || last === "," ? 5 : last === " " ? 1.6 : 1;
    return [{ typed: text.slice(0, index + 1) } as Partial<Scene>, Math.round(perChar * factor)] as const;
  });
}

/** The last picture stays, so its time does not count. */
export function replayLength(frames: readonly Frame<unknown>[]): number {
  return frames.slice(0, -1).reduce((sum, frame) => sum + frame.hold, 0);
}
