/**
 * The agent on the home page, without the model: everything the app around a
 * model decides. Reading runs, changing runs and can be undone, sending waits
 * for a person, and values outside the allowed range never arrive.
 */
export const AGENT_REQUESTS = ["send", "measure", "owed", "typo"] as const;
export type AgentRequest = (typeof AGENT_REQUESTS)[number];

export type AgentVerdict =
  | "proposed"
  | "approved"
  | "declined"
  | "done"
  | "undone"
  | "answered"
  | "stopped";

export type InvoiceStatus = "draft" | "sent" | "overdue";

export type Invoice = {
  number: number;
  customer: string;
  cents: number;
  status: InvoiceStatus;
  overdueDays: number;
};

export type Tree = { number: number; species: "linden" | "oak"; girthCm: number };

export type AgentDemoState = {
  request: AgentRequest;
  verdict: AgentVerdict;
  invoices: readonly Invoice[];
  trees: readonly Tree[];
};

export type AgentDemoAction =
  | { type: "ask"; request: AgentRequest }
  | { type: "approve" }
  | { type: "decline" }
  | { type: "undo" };

export const GIRTH_CM = { min: 5, max: 1500 } as const;
export const MEASURED = { tree: 14, before: 180, after: 186, typo: 18600 } as const;
export const SENT_INVOICE = 118;

const NET_CENTS = 108000;
const VAT_PERCENT = 19;
export const INVOICE_LINES = {
  net: NET_CENTS,
  vat: (NET_CENTS * VAT_PERCENT) / 100,
  total: NET_CENTS + (NET_CENTS * VAT_PERCENT) / 100,
} as const;

const INVOICES: readonly Invoice[] = [
  { number: SENT_INVOICE, customer: "Albers", cents: INVOICE_LINES.total, status: "draft", overdueDays: 0 },
  { number: 112, customer: "Hausverwaltung Nord", cents: 64000, status: "overdue", overdueDays: 12 },
  { number: 109, customer: "Kita Sonnenhof", cents: 231000, status: "overdue", overdueDays: 19 },
];

const TREES: readonly Tree[] = [
  { number: MEASURED.tree, species: "linden", girthCm: MEASURED.before },
  { number: 15, species: "oak", girthCm: 240 },
];

export const initialAgentDemo: AgentDemoState = {
  request: "send",
  verdict: "proposed",
  invoices: INVOICES,
  trees: TREES,
};

function withInvoiceStatus(
  invoices: readonly Invoice[],
  number: number,
  status: InvoiceStatus,
): readonly Invoice[] {
  return invoices.map((entry) => (entry.number === number ? { ...entry, status } : entry));
}

/** The app's own rule. It applies to a person at the form and to the model alike. */
export function setGirth(
  trees: readonly Tree[],
  number: number,
  girthCm: number,
): readonly Tree[] | null {
  if (girthCm < GIRTH_CM.min || girthCm > GIRTH_CM.max) return null;
  return trees.map((tree) => (tree.number === number ? { ...tree, girthCm } : tree));
}

export function owedInvoices(invoices: readonly Invoice[]) {
  const open = invoices.filter((entry) => entry.status === "overdue");
  return {
    count: open.length,
    cents: open.reduce((sum, entry) => sum + entry.cents, 0),
    longest: open.reduce((a, b) => (b.overdueDays > a.overdueDays ? b : a)),
  };
}

/** Every request starts from the record as it was, so each one can be tried again. */
function ask(state: AgentDemoState, request: AgentRequest): AgentDemoState {
  switch (request) {
    case "send":
      return {
        ...state,
        request,
        verdict: "proposed",
        invoices: withInvoiceStatus(state.invoices, SENT_INVOICE, "draft"),
      };
    case "owed":
      return { ...state, request, verdict: "answered" };
    case "measure":
    case "typo": {
      const value = request === "typo" ? MEASURED.typo : MEASURED.after;
      const changed = setGirth(TREES, MEASURED.tree, value);
      return {
        ...state,
        request,
        verdict: changed ? "done" : "stopped",
        trees: changed ?? TREES,
      };
    }
  }
}

export function agentDemoReducer(
  state: AgentDemoState,
  action: AgentDemoAction,
): AgentDemoState {
  switch (action.type) {
    case "ask":
      return ask(state, action.request);
    case "approve":
      if (state.verdict !== "proposed") return state;
      return {
        ...state,
        verdict: "approved",
        invoices: withInvoiceStatus(state.invoices, SENT_INVOICE, "sent"),
      };
    case "decline":
      return state.verdict === "proposed" ? { ...state, verdict: "declined" } : state;
    case "undo":
      return state.verdict === "done" ? { ...state, verdict: "undone", trees: TREES } : state;
  }
}
