"use client";

import { useMemo, type ReactNode } from "react";
import { Familjen_Grotesk } from "next/font/google";
import {
  baumfitCopy,
  baumfitFrames,
  baumfitStory,
  formatEuro,
  GIRTH,
  quoteFor,
  TREES,
  type BaumfitCopy,
  type BaumfitScene,
} from "@/lib/baumfitReplay";
import type { Locale } from "@/lib/i18n";
import { Replay } from "./Replay";
import styles from "./BaumfitReplay.module.css";

/** The app's own typeface. It loads late: the page's text comes first. */
const familjen = Familjen_Grotesk({ subsets: ["latin"], preload: false });

const HUES = ["#2c6445", "#30577b", "#8f5c0d", "#5b6b2a", "#a3412b", "#56635b"];

/** The app uses Lucide icons. */
function Icon({ size = 20, bold = false, children }: { size?: number; bold?: boolean; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={bold ? 3 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const micPath = (
  <>
    <path d="M12 19v3M19 10v2a7 7 0 0 1-14 0v-2" />
    <rect x="9" y="2" width="6" height="13" rx="3" />
  </>
);

function Topbar({ t }: { t: BaumfitCopy }) {
  return (
    <div className={styles.topbar}>
      <b>Baumfit</b>
      <span className={styles.search}>
        <Icon size={18}>
          <path d="m21 21-4.34-4.34" />
          <circle cx="11" cy="11" r="8" />
        </Icon>
        {t.search}
      </span>
      <span className={styles.synced}>{t.synced}</span>
      <span className={styles.agentButton}>
        <Icon size={18}>{micPath}</Icon>
        Agent
      </span>
      <span className={styles.menu}>
        <i>S</i>
        <Icon size={18}>
          <path d="M4 5h16M4 12h16M4 19h16" />
        </Icon>
      </span>
    </div>
  );
}

function Rail({ t, quoted }: { t: BaumfitCopy; quoted: boolean }) {
  const counts = quoted ? [2, 0, 1, 0, 0, 0] : [2, 1, 0, 0, 0, 0];
  return (
    <div className={styles.rail}>
      <span className={styles.railOpen}>
        <Icon size={18}>
          <path d="m9 18 6-6-6-6" />
        </Icon>
      </span>
      <b>{t.jobs}</b>
      {HUES.map((hue, index) => (
        <span key={hue} className={styles.folder}>
          <i style={{ background: hue }} />
          {counts[index]}
        </span>
      ))}
    </div>
  );
}

function Stepper({ t, quoted }: { t: BaumfitCopy; quoted: boolean }) {
  const current = quoted ? 2 : 1;
  const open = quoted ? 2 : 0;
  return (
    <div className={styles.stepper} data-quoted={quoted || undefined}>
      {t.steps.map((step, index) => (
        <span
          key={step}
          style={{ "--hue": HUES[index] } as React.CSSProperties}
          data-state={index < current ? "done" : index === current ? "current" : undefined}
          data-open={index === open || undefined}
        >
          <i>
            {index < current ? (
              <Icon size={13} bold>
                <path d="M20 6 9 17l-5-5" />
              </Icon>
            ) : (
              index + 1
            )}
          </i>
          <em>{step}</em>
        </span>
      ))}
    </div>
  );
}

function Trees({ t, girthCm }: { t: BaumfitCopy; girthCm: number }) {
  return (
    <div className={styles.panel}>
      <div className={styles.tools}>
        <span className={styles.segmented}>
          <span>{t.plan}</span>
          <span data-on>{t.list}</span>
        </span>
        {t.rated}
      </div>
      <div className={styles.trees}>
        <div className={styles.head}>
          {t.treeHead.map((cell) => (
            <b key={cell}>{cell}</b>
          ))}
        </div>
        {TREES.map((tree, index) => {
          const measured = tree.number === GIRTH.tree;
          const changed = measured && girthCm !== tree.girthCm;
          return (
            <div key={tree.number} data-changed={changed || undefined}>
              <b>{tree.number}</b>
              <span>{t.species[index]}</span>
              <span>{measured ? girthCm : tree.girthCm} cm</span>
              <span>
                <em className={styles.pill}>{t.ratedPill}</em>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Quote({ t, locale }: { t: BaumfitCopy; locale: Locale }) {
  const quote = quoteFor(locale);
  const euro = (amount: number) => formatEuro(amount, locale);
  return (
    <div className={`${styles.panel} ${styles.quote}`}>
      <div className={styles.quoteTitle}>
        <span>
          <b>{t.quote}</b>
          <span>{t.quoteFrom}</span>
        </span>
        <em className={styles.pill}>{t.draft}</em>
      </div>
      <div className={styles.positions}>
        <div className={styles.head}>
          {t.quoteHead.map((cell) => (
            <b key={cell}>{cell}</b>
          ))}
        </div>
        {quote.positions.map((position, index) => (
          <div key={position.service}>
            <span>{index + 1}</span>
            <span>{position.service}</span>
            <span>
              <i>1</i> {t.unit}
            </span>
            <span>
              <i>{position.net}</i>
            </span>
            <span>{euro(position.net)}</span>
          </div>
        ))}
      </div>
      <div className={styles.totals}>
        <span>
          {t.net}
          <span>{euro(quote.net)}</span>
        </span>
        <span>
          {t.vat}
          <span>{euro(quote.vat)}</span>
        </span>
        <b>
          {t.total}
          <span>{euro(quote.total)}</span>
        </b>
      </div>
    </div>
  );
}

function Job({ t, locale, scene }: { t: BaumfitCopy; locale: Locale; scene: BaumfitScene }) {
  const quoted = scene.view === "quote";
  return (
    <div className={styles.job}>
      <div className={styles.jobHead}>
        <b>{t.job}</b>
        <span className={styles.more}>
          <Icon size={18}>
            <path d="M5 12h.01M12 12h.01M19 12h.01" />
          </Icon>
        </span>
        <span className={styles.cta}>{quoted ? t.ctaQuote : t.ctaTrees}</span>
      </div>
      <div className={styles.fields}>
        {t.fields.map(([label, value]) => (
          <span key={label}>
            <small>{label}</small>
            {value}
          </span>
        ))}
      </div>
      <div className={styles.status} data-quoted={quoted || undefined}>
        <i />
        {quoted ? (
          <b>{t.statusQuote}</b>
        ) : (
          <span>
            <b>{t.statusOpen[0]}</b>
            {t.statusOpen[1]}
          </span>
        )}
      </div>
      <Stepper t={t} quoted={quoted} />
      {quoted ? <Quote t={t} locale={locale} /> : <Trees t={t} girthCm={scene.girthCm} />}
    </div>
  );
}

/** A new message pushes the others up instead of jumping in. */
function Enter({ children }: { children: ReactNode }) {
  return (
    <div className={styles.enter}>
      <div>{children}</div>
    </div>
  );
}

function Agent({ t, locale, scene }: { t: BaumfitCopy; locale: Locale; scene: BaumfitScene }) {
  const quote = quoteFor(locale);
  return (
    <div className={styles.agent}>
      <div className={styles.agentHead}>
        <Icon>
          <path d="m9 18 6-6-6-6" />
        </Icon>
        <b>Agent</b>
        <Icon>
          <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
        </Icon>
        <Icon>
          <path d="M15 3h6v6M21 3l-7 7M3 21l7-7M9 21H3v-6" />
        </Icon>
        <Icon>
          <path d="M18 6 6 18M6 6l12 12" />
        </Icon>
      </div>

      <div className={styles.messages}>
        <div>
          {scene.sent ? (
            <Enter>
              <p className={styles.bubble}>{t.prompt}</p>
            </Enter>
          ) : (
            <p className={styles.idle}>{t.idle}</p>
          )}
          {scene.done.map((step) => (
            <Enter key={step}>
              <div className={styles.step}>
                <span>{step}</span>
                <span className={styles.undo}>
                  <Icon size={15} bold>
                    <path d="M9 14 4 9l5-5" />
                    <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
                  </Icon>
                  {t.undo}
                </span>
              </div>
            </Enter>
          ))}
          {scene.work.length > 0 ? (
            <div className={styles.work}>
              {scene.work.map((line) => (
                <Enter key={line}>
                  <p>{line}</p>
                </Enter>
              ))}
            </div>
          ) : null}
          {scene.thinking ? (
            <Enter>
              <p className={styles.thinking}>
                <span>{t.thinking}</span>
              </p>
            </Enter>
          ) : null}
          {scene.confirm ? (
            <Enter>
              <div className={styles.ask}>
                <b>{t.askTitle}</b>
                <b>{t.askRecord}</b>
                <span>{t.customer}</span>
                <ul>
                  {quote.positions.map((position) => (
                    <li key={position.service}>
                      {`1 × ${position.service}\u00a0·\u00a0${formatEuro(position.net, locale)}`}
                    </li>
                  ))}
                </ul>
                <span>
                  {t.sum}: {formatEuro(quote.total, locale)}
                </span>
                <div>
                  <span className={styles.cta}>{t.confirm}</span>
                  <span className={styles.decline}>{t.decline}</span>
                </div>
              </div>
            </Enter>
          ) : null}
        </div>
      </div>

      <div className={styles.composer}>
        <div className={styles.field} data-typing={scene.typed !== "" || undefined}>
          <span className={styles.context}>{t.context} ×</span>
          {scene.typed ? (
            <p>
              {scene.typed}
              <i className={styles.caret} />
            </p>
          ) : (
            <p className={styles.placeholder}>{scene.confirm ? t.waiting : t.placeholder}</p>
          )}
        </div>
        {scene.thinking ? (
          <span className={styles.stop}>{t.stop}</span>
        ) : (
          <span className={styles.send} data-off={scene.confirm || undefined}>
            <Icon>
              {scene.typed ? (
                <>
                  <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                  <path d="m9 10-5 5 5 5" />
                </>
              ) : (
                micPath
              )}
            </Icon>
          </span>
        )}
      </div>
    </div>
  );
}

export function BaumfitReplay({ locale }: { locale: Locale }) {
  const t = baumfitCopy(locale);
  const frames = useMemo(() => baumfitFrames(locale), [locale]);
  return (
    <section aria-labelledby="baumfit-title">
      <h2 id="baumfit-title" className="text-title font-extrabold">
        {t.title}
      </h2>
      <p className="mb-6 mt-2 max-w-[74ch] text-read text-muted">{t.body}</p>
      <Replay locale={locale} frames={frames} story={baumfitStory(locale)} source={t.source}>
        {(scene) => (
          <div className={`${familjen.className} ${styles.app}`}>
            <Topbar t={t} />
            <div className={styles.body}>
              <Rail t={t} quoted={scene.view === "quote"} />
              <Job t={t} locale={locale} scene={scene} />
              <Agent t={t} locale={locale} scene={scene} />
            </div>
          </div>
        )}
      </Replay>
    </section>
  );
}
