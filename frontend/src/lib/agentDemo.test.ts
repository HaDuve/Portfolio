import { describe, expect, it } from "vitest";
import {
  agentDemoReducer,
  initialAgentDemo,
  INVOICE_LINES,
  MEASURED,
  owedInvoices,
  SENT_INVOICE,
  setGirth,
  type AgentDemoAction,
  type AgentDemoState,
} from "./agentDemo";

const run = (...actions: AgentDemoAction[]): AgentDemoState =>
  actions.reduce(agentDemoReducer, initialAgentDemo);

const invoice = (state: AgentDemoState) =>
  state.invoices.find((entry) => entry.number === SENT_INVOICE)?.status;
const girth = (state: AgentDemoState) =>
  state.trees.find((tree) => tree.number === MEASURED.tree)?.girthCm;

describe("agent demo", () => {
  it("opens with an invoice that waits for the visitor", () => {
    expect(initialAgentDemo.verdict).toBe("proposed");
    expect(invoice(initialAgentDemo)).toBe("draft");
  });

  it("sends only after approval", () => {
    expect(invoice(run({ type: "decline" }))).toBe("draft");
    expect(invoice(run({ type: "approve" }))).toBe("sent");
  });

  it("ignores a second press and a late decision", () => {
    const sent = run({ type: "approve" });
    expect(agentDemoReducer(sent, { type: "approve" })).toBe(sent);
    expect(agentDemoReducer(sent, { type: "decline" })).toBe(sent);
    expect(agentDemoReducer(sent, { type: "undo" })).toBe(sent);
  });

  it("changes a value at once and takes it back", () => {
    const changed = run({ type: "ask", request: "measure" });
    expect(girth(changed)).toBe(MEASURED.after);
    expect(girth(agentDemoReducer(changed, { type: "undo" }))).toBe(MEASURED.before);
  });

  it("stops a value outside the range and leaves the tree alone", () => {
    const stopped = run({ type: "ask", request: "measure" }, { type: "ask", request: "typo" });
    expect(stopped.verdict).toBe("stopped");
    expect(girth(stopped)).toBe(MEASURED.before);
    expect(setGirth(initialAgentDemo.trees, 14, 4)).toBeNull();
    expect(setGirth(initialAgentDemo.trees, 14, 1500)).not.toBeNull();
  });

  it("adds up what is owed from the records", () => {
    const owed = owedInvoices(run({ type: "ask", request: "owed" }).invoices);
    expect(owed).toMatchObject({ count: 2, cents: 295000 });
    expect(owed.longest.customer).toBe("Kita Sonnenhof");
  });

  it("starts a request again from the draft", () => {
    expect(invoice(run({ type: "approve" }, { type: "ask", request: "send" }))).toBe("draft");
  });

  it("calculates the invoice total", () => {
    expect(INVOICE_LINES.total).toBe(128520);
  });
});
