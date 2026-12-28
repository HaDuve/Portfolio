"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { Frame } from "@/lib/replay";
import styles from "./Replay.module.css";

const copy = {
  de: { pause: "Anhalten", resume: "Weiter", play: "Abspielen", again: "Noch einmal" },
  en: { pause: "Pause", resume: "Continue", play: "Play", again: "Play again" },
} as const;

const REDUCED = "(prefers-reduced-motion: reduce)";

function usePrefersStill(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCED);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

type Props<Scene> = {
  locale: Locale;
  frames: readonly Frame<Scene>[];
  /** The app window for one scene. A picture only: nothing in it can be used. */
  children: (scene: Scene) => ReactNode;
  /** The same story in words, for everyone who does not see the picture. */
  story: readonly string[];
  source: string;
};

/**
 * Plays once, as soon as the lower part of the window is in view, and then holds its last picture.
 * With reduced motion the last picture is there from the start.
 */
export function Replay<Scene>({ locale, frames, children, story, source }: Props<Scene>) {
  const t = copy[locale];
  const last = frames.length - 1;
  const still = usePrefersStill();
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(true);
  const [asked, setAsked] = useState(false);
  const [inView, setInView] = useState(false);
  const startRef = useRef<HTMLSpanElement>(null);

  const holdsEnd = still && !asked;
  const shown = holdsEnd ? last : index;
  const done = shown === last;
  const playing = running && inView && !done;

  useEffect(() => {
    const start = startRef.current;
    if (!start) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(start);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex(index + 1), frames[index].hold);
    return () => clearTimeout(timer);
  }, [playing, index, frames]);

  const press = () => {
    setAsked(true);
    if (done) {
      setIndex(0);
      setRunning(true);
    } else setRunning(!running);
  };

  const label = holdsEnd ? t.play : done ? t.again : running ? t.pause : t.resume;

  return (
    <figure className={styles.replay}>
      <div className={styles.stage}>
        <div aria-hidden="true" data-moving={playing || undefined} className={styles.window}>
          {children(frames[shown].scene)}
        </div>
        <span ref={startRef} className={styles.start} />
      </div>
      <ol className="sr-only">
        {story.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
      <figcaption className={styles.foot}>
        <span>{source}</span>
        <button type="button" onClick={press} className={styles.control}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            {!done && running ? (
              <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
            ) : done && !holdsEnd ? (
              <path
                d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M4.4 1.9v2.9h2.9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path d="M4.5 2.8v10.4L13 8z" fill="currentColor" />
            )}
          </svg>
          {label}
        </button>
      </figcaption>
    </figure>
  );
}
