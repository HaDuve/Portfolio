"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import {
  AGENT_REQUESTS,
  agentDemoReducer,
  initialAgentDemo,
  MEASURED,
  type AgentDemoAction,
} from "@/lib/agentDemo";
import {
  agentCall,
  agentDemoCopy,
  agentOutcome,
  formatCm,
  formatEuro,
  invoiceStatusLabel,
  treeName,
} from "@/lib/agentDemoCopy";
import type { Locale } from "@/lib/i18n";
import styles from "./AgentDemo.module.css";

const MARK_CLASS = { proposed: "mark", ok: "mark mark-ok", stop: "mark mark-stop" } as const;

export function AgentDemo({ locale }: { locale: Locale }) {
  const [state, dispatch] = useReducer(agentDemoReducer, initialAgentDemo);
  /** 0 until the visitor does something: the first picture is there without motion. */
  const [run, setRun] = useState(0);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const decided = useRef(false);
  const copy = agentDemoCopy(locale);
  const outcome = agentOutcome(state, locale);

  const ask = (action: Extract<AgentDemoAction, { type: "ask" }>) => {
    setRun((count) => count + 1);
    dispatch(action);
  };

  /** The pressed button disappears, so focus moves to what it caused. */
  const decide = (action: AgentDemoAction) => {
    decided.current = true;
    if (action.type === "ask") ask(action);
    else dispatch(action);
  };

  useEffect(() => {
    if (!decided.current) return;
    decided.current = false;
    headlineRef.current?.focus({ preventScroll: true });
  }, [state]);

  return (
    <div className={styles.demo}>
      <p className={styles.legend}>
        <span>
          {copy.legend.model} <span className="mark">{copy.legend.proposes}</span>.
        </span>{" "}
        <span>
          {copy.legend.you} <span className="mark mark-ok">{copy.legend.approve}</span>.
        </span>{" "}
        <span>
          {copy.legend.misfit} <span className="mark mark-stop">{copy.legend.stopped}</span>.
        </span>
      </p>

      <div className={styles.agent}>
        <div key={run} className={styles.turn} data-replay={run > 0 || undefined} aria-live="polite">
          <p className={styles.request}>{copy.requests[state.request]}</p>
          <ul className={styles.steps}>
            {copy.steps[state.request].map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          <div className={styles.outcome}>
            <h2 ref={headlineRef} tabIndex={-1} className={styles.headline}>
              <span className={outcome.mark ? MARK_CLASS[outcome.mark] : undefined}>
                {outcome.headline}
              </span>
            </h2>
            {outcome.rows ? (
              <dl className={styles.rows}>
                {outcome.rows.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <p className={styles.body}>{outcome.body}</p>
            {state.verdict === "proposed" ? (
              <div className={styles.actions}>
                <button type="button" className="btn" onClick={() => decide({ type: "approve" })}>
                  {copy.approve}
                </button>
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => decide({ type: "decline" })}
                >
                  {copy.decline}
                </button>
              </div>
            ) : null}
            {state.verdict === "done" ? (
              <div className={styles.actions}>
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => decide({ type: "undo" })}
                >
                  {copy.undo}
                </button>
              </div>
            ) : null}
            {state.verdict === "stopped" ? (
              <div className={styles.actions}>
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => decide({ type: "ask", request: "measure" })}
                >
                  {copy.fixTypo}
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <details className={styles.call}>
          <summary>{copy.callTitle}</summary>
          <dl>
            <dt>{copy.callModel}</dt>
            <dd>
              <code>{agentCall(state.request, locale)}</code>
            </dd>
            <dt>{copy.callApp}</dt>
            <dd>{copy.appVerdict[state.request]}</dd>
          </dl>
        </details>
      </div>

      <div className={styles.side}>
        <section aria-labelledby="agent-requests">
          <h3 id="agent-requests" className={styles.sideTitle}>
            {copy.requestsTitle}
          </h3>
          <ul className={styles.requests}>
            {AGENT_REQUESTS.map((request) => (
              <li key={request}>
                <button
                  type="button"
                  aria-pressed={state.request === request}
                  onClick={() => ask({ type: "ask", request })}
                >
                  {copy.requests[request]}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="agent-invoices">
          <h3 id="agent-invoices" className={styles.sideTitle}>
            {copy.invoicesTitle}
          </h3>
          <ul className={styles.records}>
            {state.invoices.map((invoice) => (
              <li key={invoice.number}>
                <span>
                  {invoice.number} {invoice.customer}
                </span>
                <span>{formatEuro(invoice.cents, locale)}</span>
                <span className={styles.status}>
                  <span className={invoice.status === "sent" ? "mark mark-ok" : undefined}>
                    {invoiceStatusLabel(invoice, locale)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="agent-trees">
          <h3 id="agent-trees" className={styles.sideTitle}>
            {copy.treesTitle}
          </h3>
          <ul className={styles.records}>
            {state.trees.map((tree) => (
              <li key={tree.number}>
                <span>{treeName(tree, locale)}</span>
                <span>
                  <span
                    key={`${run}-${tree.girthCm}`}
                    data-late={(run > 0 && state.verdict === "done" && tree.number === MEASURED.tree) || undefined}
                    className={
                      tree.number === MEASURED.tree && tree.girthCm !== MEASURED.before
                        ? "mark mark-ok"
                        : undefined
                    }
                  >
                    {formatCm(tree.girthCm, locale)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className={styles.source}>{copy.source}</p>
    </div>
  );
}
