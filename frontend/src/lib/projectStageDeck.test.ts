import { describe, expect, it } from "vitest";
import {
  chapterAt,
  formatDuration,
  posterOffset,
  swipeStep,
  tabIndexForKey,
  wrapIndex,
} from "./projectStageDeck";

describe("project stage deck", () => {
  it("runs in circles in both directions", () => {
    expect(wrapIndex(5, 5)).toBe(0);
    expect(wrapIndex(-1, 5)).toBe(4);
  });

  it("puts the active poster in front, one behind it on the left, the rest in a queue", () => {
    expect([0, 1, 2, 3, 4].map((index) => posterOffset(index, 0, 5))).toEqual([0, 1, 2, 3, -1]);
    expect([0, 1, 2, 3, 4].map((index) => posterOffset(index, 3, 5))).toEqual([2, 3, -1, 0, 1]);
  });

  it("keeps a single poster in front", () => {
    expect(posterOffset(0, 0, 1)).toBe(0);
  });

  it("moves only when a drag was meant as a swipe", () => {
    expect(swipeStep(-80)).toBe(1);
    expect(swipeStep(80)).toBe(-1);
    expect(swipeStep(-20)).toBe(0);
    expect(swipeStep(0)).toBe(0);
  });

  it("maps the tab keys and leaves every other key alone", () => {
    expect(tabIndexForKey("ArrowRight", 4, 5)).toBe(0);
    expect(tabIndexForKey("ArrowLeft", 0, 5)).toBe(4);
    expect(tabIndexForKey("Home", 3, 5)).toBe(0);
    expect(tabIndexForKey("End", 1, 5)).toBe(4);
    expect(tabIndexForKey("Tab", 1, 5)).toBeNull();
  });

  it("picks the caption that belongs to the moment", () => {
    const chapters = [
      { at: 0, text: "a" },
      { at: 2, text: "b" },
      { at: 5, text: "c" },
    ];
    expect([0, 1.99, 2, 4.9, 5, 60].map((time) => chapterAt(chapters, time))).toEqual([
      0, 0, 1, 1, 2, 2,
    ]);
  });

  it("prints a film's length like a player does", () => {
    expect(formatDuration(9)).toBe("0:09");
    expect(formatDuration(65)).toBe("1:05");
  });
});
