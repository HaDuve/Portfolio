"use client";

import { useMemo, type ReactNode } from "react";
import { Inter } from "next/font/google";
import type { Locale } from "@/lib/i18n";
import {
  ondojoCopy,
  ondojoFrames,
  ondojoStory,
  slideCaption,
  VISIBLE_STEPS,
  type OndojoCopy,
  type OndojoScene,
  type SlideOutline,
} from "@/lib/ondojoReplay";
import { Replay } from "./Replay";
import styles from "./OndojoReplay.module.css";

/** The app's own typeface. It loads late: the page's text comes first. */
const inter = Inter({ subsets: ["latin"], preload: false });

function Icon({ size = 16, width = 1.5, d }: { size?: number; width?: number; d: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={width}>
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const DOWN = "M6 9L12 15L18 9";
const LEFT = "M15 18L9 12L15 6";
const RIGHT = "M9 18L15 12L9 6";

function Logo({ white = false }: { white?: boolean }) {
  const file = white
    ? { src: "/replay/ondojo-white.webp", width: 16, height: 11 }
    : { src: "/replay/ondojo.webp", width: 50, height: 32 };
  // eslint-disable-next-line @next/next/no-img-element -- static export, two tiny files
  return <img {...file} alt="" />;
}

function Topbar({ t, pending }: { t: OndojoCopy; pending: boolean }) {
  return (
    <div className={styles.topbar}>
      <Icon size={24} width={2} d="M3 12.5H15M3 6.5H21M3 18.5H21" />
      <Logo />
      <span className={styles.title}>
        <small>{t.editor}</small>
        <b>
          {t.session} <em>{t.draft}</em>
        </b>
      </span>
      <span className={styles.controls} data-pending={pending || undefined}>
        <span className={styles.theme}>
          <i />
          {t.theme}
          <Icon width={2} d={DOWN} />
        </span>
        <span className={styles.mode}>
          <b>{t.edit}</b>
          <span>{t.test}</span>
        </span>
      </span>
      <span className={styles.publish}>{t.publish}</span>
    </div>
  );
}

function Content({ t, scene }: { t: OndojoCopy; scene: OndojoScene }) {
  const slides: readonly SlideOutline[] =
    scene.slides === 0 ? [{ name: t.emptySlide, parts: [] }] : t.slides.slice(0, scene.slides);
  return (
    <div className={styles.content}>
      <div className={styles.panelHead}>
        <b>{t.content}</b>
        <small>{t.count[scene.slides]}</small>
        <Icon d={LEFT} />
      </div>
      <div className={styles.slides} data-pending={scene.pending || undefined}>
        <b className={styles.sessionName}>{t.session}</b>
        {slides.map((slide, index) => (
          <div key={slide.name} className={styles.slideGroup}>
            <div className={styles.slideRow} data-active={index === slides.length - 1 || undefined}>
              <i>{index + 1}</i>
              <span>
                <b>{slide.name}</b>
                <small>Slide · {t.components[slide.parts.length]}</small>
              </span>
              <Icon width={2} d={DOWN} />
            </div>
            {slide.parts.map(([kind, text]) => (
              <p key={kind}>
                <b>{kind}</b> {text}
              </p>
            ))}
          </div>
        ))}
        {scene.pending ? null : <span className={styles.addSlide}>+ {t.addSlide}</span>}
      </div>
    </div>
  );
}

function Chat({ t, scene }: { t: OndojoCopy; scene: OndojoScene }) {
  const from = Math.max(0, scene.steps - VISIBLE_STEPS);
  const visible = t.steps.slice(from, scene.steps);
  return (
    <div className={styles.chat}>
      <div className={styles.panelHead}>
        <b>{t.chat}</b>
        <Icon d={LEFT} />
      </div>
      <div className={styles.messages}>
        {scene.sent ? <p className={styles.bubble}>{t.prompt}</p> : <p className={styles.empty}>{t.empty}</p>}
        {scene.pending ? (
          <>
            <p className={styles.sender}>
              <i>
                <Logo white />
              </i>
              <span className={styles.pending}>{t.pending}</span>
            </p>
            <div className={styles.steps}>
              {visible.map((step, index) => (
                <p key={step} data-latest={index === visible.length - 1 || undefined}>
                  {step}
                </p>
              ))}
            </div>
          </>
        ) : null}
        {scene.answered ? (
          <div className={styles.answer}>
            <p className={styles.sender}>
              <i>
                <Logo white />
              </i>
              <b>{t.assistant}</b>
            </p>
            <p>{t.answer}</p>
            <div className={styles.changes}>
              {t.slides
                .flatMap((slide: SlideOutline) => slide.parts)
                .map(([kind, text]) => (
                  <p key={text}>
                    <svg viewBox="0 0 19 19" width="16" height="16" fill="currentColor">
                      <path d="M16.9212 3.52539H15.6242C15.4424 3.52539 15.2698 3.60889 15.1585 3.75176L7.50841 13.4429L3.84014 8.79492C3.78465 8.72447 3.71392 8.6675 3.63326 8.62829C3.5526 8.58909 3.46411 8.56866 3.37442 8.56855H2.07745C1.95313 8.56855 1.88448 8.71143 1.96055 8.80791L7.04268 15.2464C7.28018 15.547 7.73663 15.547 7.97598 15.2464L17.0381 3.76289C17.1142 3.66826 17.0455 3.52539 16.9212 3.52539Z" />
                    </svg>
                    <span>
                      {kind}: {text}
                    </span>
                    <Icon d={RIGHT} />
                  </p>
                ))}
            </div>
          </div>
        ) : null}
      </div>
      <div className={styles.composer}>
        <div className={styles.chips}>
          <span>{t.file} ×</span>
          {scene.sent ? null : <b>{t.build}</b>}
        </div>
        {scene.typed ? (
          <p>
            {scene.typed}
            <i className={styles.caret} />
          </p>
        ) : (
          <p className={styles.placeholder}>{t.placeholder}</p>
        )}
        <div className={styles.tools}>
          <Icon
            size={18}
            width={2}
            d="M19 10V12C19 15.866 15.866 19 12 19M5 10V12C5 15.866 8.13401 19 12 19M12 19V22M8 22H16M12 15C10.3431 15 9 13.6569 9 12V5C9 3.34315 10.3431 2 12 2C13.6569 2 15 3.34315 15 5V12C15 13.6569 13.6569 15 12 15Z"
          />
          <span className={styles.send} data-on={scene.typed !== "" || scene.pending || undefined}>
            {scene.pending ? <i /> : <Icon size={18} d="M19 15L12 8L5 15" />}
          </span>
        </div>
      </div>
    </div>
  );
}

function Slide({ t, slides }: { t: OndojoCopy; slides: number }): ReactNode {
  if (slides === 0) return null;
  if (slides === 1) {
    return (
      <>
        <b className={styles.slideTitle}>{t.slides[0].parts[0][1]}</b>
        <p>{t.intro}</p>
      </>
    );
  }
  if (slides === 2) {
    return (
      <>
        <b>{t.slides[1].parts[0][1]}</b>
        <span className={styles.textarea}>{t.hint}</span>
      </>
    );
  }
  return (
    <>
      <b>{t.slides[2].parts[0][1]}</b>
      {t.choices.map((choice) => (
        <span key={choice} className={styles.choice}>
          {choice}
          <i />
        </span>
      ))}
    </>
  );
}

function Preview({ t, scene }: { t: OndojoCopy; scene: OndojoScene }) {
  return (
    <div className={styles.preview}>
      <div className={styles.panelHead}>
        <b>{t.preview}</b>
        <em>iPhone 15 Pro</em>
        <small>{slideCaption(t, scene.slides)}</small>
      </div>
      <div className={styles.deviceSlot} data-pending={scene.pending || undefined}>
        <div className={styles.device}>
          <div className={styles.screen}>
            <div className={styles.clock}>
              9:41 <i />
            </div>
            <div className={styles.appHead} data-slide={Math.max(1, scene.slides)}>
              <b>{t.session}</b>
              <Icon size={22} width={1.4} d="M13 3H5V19L12 22V6L5 3M13 3H17V8M17 16V19H12M14 12H22M19 9L22 12L19 15" />
            </div>
            <div key={scene.slides} className={styles.slide}>
              <Slide t={t} slides={scene.slides} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OndojoReplay({ locale }: { locale: Locale }) {
  const t = ondojoCopy(locale);
  const frames = useMemo(() => ondojoFrames(locale), [locale]);
  return (
    <Replay locale={locale} frames={frames} story={ondojoStory(locale)} source={t.source}>
      {(scene) => (
        <div className={`${inter.className} ${styles.app}`} data-tab={scene.tab}>
          <Topbar t={t} pending={scene.pending} />
          <div className={styles.tabs}>
            <span>{t.content}</span>
            <span data-for="chat">{t.chatTab}</span>
            <span data-for="preview">{t.preview}</span>
          </div>
          <Content t={t} scene={scene} />
          <Chat t={t} scene={scene} />
          <Preview t={t} scene={scene} />
        </div>
      )}
    </Replay>
  );
}
