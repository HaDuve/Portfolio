import type { StageChapter } from "./projectStage";

export function wrapIndex(index: number, count: number): number {
  return ((index % count) + count) % count;
}

/**
 * Where a poster sits relative to the active one: 0 is in front, positive
 * numbers queue up behind it, -1 has just left. Only one poster is ever -1, so
 * the deck can run in circles without a poster crossing the whole stage.
 */
export function posterOffset(
  index: number,
  active: number,
  count: number,
): number {
  const forward = wrapIndex(index - active, count);
  return count > 1 && forward === count - 1 ? -1 : forward;
}

export const SWIPE_THRESHOLD_PX = 48;

/** Which way a finished drag moves the deck: 1 next, -1 previous, 0 stay. */
export function swipeStep(dragX: number): -1 | 0 | 1 {
  if (dragX <= -SWIPE_THRESHOLD_PX) return 1;
  if (dragX >= SWIPE_THRESHOLD_PX) return -1;
  return 0;
}

/** Arrow, Home and End move through the tabs; null means the key is not ours. */
export function tabIndexForKey(
  key: string,
  active: number,
  count: number,
): number | null {
  switch (key) {
    case "ArrowRight":
      return wrapIndex(active + 1, count);
    case "ArrowLeft":
      return wrapIndex(active - 1, count);
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

/** Index of the caption that belongs to a moment in the film. */
export function chapterAt(chapters: StageChapter[], time: number): number {
  let current = 0;
  chapters.forEach((chapter, index) => {
    if (time >= chapter.at) current = index;
  });
  return current;
}

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}
