"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { stageProjects, type StageProject } from "@/lib/projectStage";
import {
  chapterAt,
  formatDuration,
  posterOffset,
  swipeStep,
  tabIndexForKey,
  wrapIndex,
} from "@/lib/projectStageDeck";
import { projectStageCopy, type ProjectStageCopy } from "@/lib/projectStageCopy";
import { StageBackdrop } from "./StageBackdrop";
import styles from "./ProjectStage.module.css";

/** `cued`: play was pressed, the still stays up until the film really runs. */
type FilmState = "still" | "cued" | "running" | "paused" | "failed";

const DRAG_START_PX = 6;

export function ProjectStage({ locale }: { locale: Locale }) {
  const projects = stageProjects(locale);
  const copy = projectStageCopy(locale);
  const [active, setActive] = useState(0);
  const [filming, setFilming] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const show = useCallback((index: number) => {
    setFilming(false);
    setActive(index);
  }, []);

  const onTabKey = (event: KeyboardEvent) => {
    const next = tabIndexForKey(event.key, active, projects.length);
    if (next === null) return;
    event.preventDefault();
    show(next);
    tabRefs.current[next]?.focus();
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    suppressClick.current = false;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const deck = deckRef.current;
    if (!deck) return;
    const start = drag.current;
    if (start && start.id === event.pointerId) {
      const dx = event.clientX - start.x;
      if (!start.moved && Math.abs(dx) > DRAG_START_PX) {
        start.moved = true;
        deck.setPointerCapture(event.pointerId);
        deck.dataset.dragging = "true";
      }
      if (start.moved) deck.style.setProperty("--drag", `${dx}px`);
      return;
    }
    if (event.pointerType !== "mouse") return;
    const box = deck.getBoundingClientRect();
    deck.style.setProperty("--tilt-x", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    deck.style.setProperty("--tilt-y", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const deck = deckRef.current;
    const start = drag.current;
    drag.current = null;
    if (!deck || !start?.moved) return;
    suppressClick.current = true;
    delete deck.dataset.dragging;
    deck.style.setProperty("--drag", "0px");
    if (event.type === "pointercancel") return;
    const step = swipeStep(event.clientX - start.x);
    if (step !== 0) show(wrapIndex(active + step, projects.length));
  };

  const levelOut = () => {
    deckRef.current?.style.setProperty("--tilt-x", "0");
    deckRef.current?.style.setProperty("--tilt-y", "0");
  };

  const current = projects[active];

  return (
    <div className={styles.stage} role="group" aria-label={copy.stageLabel}>
      <div
        ref={deckRef}
        className={styles.deck}
        data-filming={filming || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={levelOut}
        onClickCapture={(event) => {
          if (!suppressClick.current) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        {projects.map((project, index) => (
          <Poster
            key={project.id}
            project={project}
            copy={copy}
            offset={posterOffset(index, active, projects.length)}
            onSelect={() => show(index)}
            onFilming={setFilming}
          />
        ))}
      </div>

      <div className={styles.bar}>
        <div role="tablist" aria-label={copy.tabsLabel} className={styles.tabs} onKeyDown={onTabKey}>
          {projects.map((project, index) => (
            <button
              key={project.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`stage-tab-${project.id}`}
              aria-controls={`stage-panel-${project.id}`}
              aria-selected={index === active}
              aria-label={project.name}
              title={project.name}
              tabIndex={index === active ? 0 : -1}
              className={styles.tab}
              onClick={() => show(index)}
            >
              <Image src={project.icon} alt="" width={88} height={88} className={styles.icon} />
            </button>
          ))}
        </div>
        <a className={styles.link} href={current.link.href} target="_blank" rel="noopener noreferrer">
          {current.link.label}
          <span aria-hidden> ↗</span>
          <span className="sr-only"> {current.name}</span>
        </a>
      </div>
    </div>
  );
}

type PosterProps = {
  project: StageProject;
  copy: ProjectStageCopy;
  offset: number;
  onSelect: () => void;
  onFilming: (filming: boolean) => void;
};

function Poster({ project, copy, offset, onSelect, onFilming }: PosterProps) {
  const isActive = offset === 0;
  return (
    <section
      id={`stage-panel-${project.id}`}
      role="tabpanel"
      aria-labelledby={`stage-tab-${project.id}`}
      aria-hidden={!isActive}
      data-offset={offset}
      data-project={project.id}
      className={styles.poster}
      onClick={isActive ? undefined : onSelect}
    >
      <div className={styles.sheet}>
        <StageBackdrop project={project} priority={isActive} />
        {/* Leaving the front unmounts the film: it stops, and the still is back. */}
        <PosterFront
          key={isActive ? "front" : "queued"}
          project={project}
          copy={copy}
          isActive={isActive}
          onFilming={onFilming}
        />
      </div>
    </section>
  );
}

function PosterFront({
  project,
  copy,
  isActive,
  onFilming,
}: Omit<PosterProps, "offset" | "onSelect"> & { isActive: boolean }) {
  const [state, setState] = useState<FilmState>("still");
  const [chapter, setChapter] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const { film } = project;
  const isFilming = state === "running" || state === "paused";
  const wantsVideo = state === "cued" || isFilming;

  // A ring drawn per frame: timeupdate only fires about four times a second.
  useEffect(() => {
    if (state !== "running") return;
    let frame = 0;
    const tick = () => {
      const video = videoRef.current;
      if (video?.duration) {
        playRef.current?.style.setProperty(
          "--progress",
          (video.currentTime / video.duration).toFixed(4),
        );
      }
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [state]);

  const backToStill = (next: "still" | "failed") => {
    playRef.current?.style.setProperty("--progress", "0");
    setChapter(0);
    setState(next);
    onFilming(false);
  };

  const toggle = () => {
    const video = videoRef.current;
    if (state === "running") video?.pause();
    else if (state === "paused") void video?.play();
    else setState("cued");
  };

  return (
    <div className={styles.front} data-state={state}>
      <div className={styles.head}>
        <p className={styles.kind}>
          <span>{project.name}</span>
          <span className={styles.kindWhere}>{project.kind}</span>
        </p>
        <p className={styles.headline}>{project.headline}</p>
        {film ? (
          <p className={styles.chapter} aria-hidden={!isFilming}>
            <span key={chapter}>{film.chapters[chapter]?.text}</span>
          </p>
        ) : null}
      </div>

      {project.screen ? (
        <div className={styles.device}>
          <div className={styles.screen}>
            <Image
              src={project.screen}
              alt={project.screenAlt}
              width={590}
              height={1280}
              priority={isActive}
              draggable={false}
              className={styles.still}
            />
            {film && wantsVideo ? (
              <video
                ref={videoRef}
                className={styles.film}
                src={film.src}
                muted
                playsInline
                autoPlay
                preload="auto"
                aria-label={project.screenAlt}
                onPlaying={() => {
                  setState("running");
                  onFilming(true);
                }}
                onPause={(event) => {
                  if (!event.currentTarget.ended) setState("paused");
                }}
                onTimeUpdate={(event) =>
                  setChapter(chapterAt(film.chapters, event.currentTarget.currentTime))
                }
                onEnded={() => backToStill("still")}
                onError={() => backToStill("failed")}
              />
            ) : null}
            <span className={styles.island} aria-hidden />
          </div>
        </div>
      ) : null}

      {film && isActive ? (
        <button
          ref={playRef}
          type="button"
          className={styles.play}
          onClick={toggle}
          aria-label={
            state === "running"
              ? `${copy.pause}: ${project.name}`
              : `${state === "failed" ? copy.failed : copy.play} ${formatDuration(film.seconds)}, ${project.name}`
          }
        >
          <span className={styles.playDisc} aria-hidden>
            <svg viewBox="0 0 64 64" className={styles.ring}>
              <circle cx="32" cy="32" r="29" pathLength={1} />
            </svg>
            <svg viewBox="0 0 24 24" className={styles.glyph}>
              {state === "running" ? (
                <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" />
              ) : (
                <path d="M8 4.9c0-.9 1-1.5 1.8-1L20 11c.8.5.8 1.6 0 2.1L9.8 20.2c-.8.5-1.8-.1-1.8-1z" />
              )}
            </svg>
          </span>
          <span className={styles.playLabel} aria-hidden>
            {state === "failed" ? copy.failed : copy.play}{" "}
            <span className={styles.playTime}>{formatDuration(film.seconds)}</span>
          </span>
        </button>
      ) : null}
    </div>
  );
}
