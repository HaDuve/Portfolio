import {
  GIRTH_CM,
  INVOICE_LINES,
  MEASURED,
  owedInvoices,
  SENT_INVOICE,
  type AgentDemoState,
  type AgentRequest,
  type Invoice,
  type Tree,
} from "./agentDemo";
import type { Locale } from "./i18n";

export type Mark = "proposed" | "ok" | "stop" | null;

export type AgentOutcome = {
  mark: Mark;
  headline: string;
  rows?: readonly (readonly [string, string])[];
  body: string;
};

export type AgentDemoCopy = {
  legend: { model: string; proposes: string; you: string; approve: string; misfit: string; stopped: string };
  requestsTitle: string;
  requests: Record<AgentRequest, string>;
  steps: Record<AgentRequest, readonly string[]>;
  approve: string;
  decline: string;
  undo: string;
  fixTypo: string;
  callTitle: string;
  callModel: string;
  callApp: string;
  appVerdict: Record<AgentRequest, string>;
  invoicesTitle: string;
  treesTitle: string;
  source: string;
};

const copy: Record<Locale, AgentDemoCopy> = {
  de: {
    legend: {
      model: "Das Modell",
      proposes: "schlägt vor",
      you: "Du",
      approve: "gibst frei",
      misfit: "Was nicht passt,",
      stopped: "kommt nicht durch",
    },
    requestsTitle: "Sag dem Agenten etwas anderes",
    requests: {
      send: "Schick Frau Albers die Rechnung.",
      measure: "Baum 14 hat jetzt 186 Zentimeter Umfang.",
      owed: "Wie viel Geld steht noch aus?",
      typo: "Baum 14 hat jetzt 18.600 Zentimeter Umfang.",
    },
    steps: {
      send: ["Kundin gefunden: Albers", "Rechnung 118 gelesen, noch ein Entwurf"],
      measure: ["Baum 14 gelesen, Umfang bisher 180 cm"],
      owed: ["Alle Rechnungen gelesen, offene zusammengezählt"],
      typo: ["Baum 14 gelesen, Umfang bisher 180 cm"],
    },
    approve: "Senden",
    decline: "Nicht senden",
    undo: "Rückgängig",
    fixTypo: "186 cm eintragen",
    callTitle: "Was das Modell dabei schreibt",
    callModel: "Modell",
    callApp: "App",
    appVerdict: {
      send: "wartet auf Freigabe",
      measure: "ausgeführt, rückgängig möglich",
      owed: "nur gelesen",
      typo: `abgelehnt: umfangCm muss zwischen ${GIRTH_CM.min} und ${GIRTH_CM.max} liegen`,
    },
    invoicesTitle: "Rechnungen",
    treesTitle: "Bäume",
    source:
      "Nachgebaut nach dem Agenten, den ich für Baumfit entwickelt habe, eine Software für Baumpflege. Die Daten sind erfunden und die Antworten vorgegeben. Freigabe, Prüfung und Rückgängig laufen hier wirklich.",
  },
  en: {
    legend: {
      model: "The model",
      proposes: "proposes",
      you: "You",
      approve: "approve",
      misfit: "What doesn’t fit",
      stopped: "doesn’t get through",
    },
    requestsTitle: "Tell the agent something else",
    requests: {
      send: "Send Ms Albers the invoice.",
      measure: "Tree 14 now measures 186 centimetres around.",
      owed: "How much money are we still owed?",
      typo: "Tree 14 now measures 18,600 centimetres around.",
    },
    steps: {
      send: ["Customer found: Albers", "Invoice 118 read, still a draft"],
      measure: ["Tree 14 read, girth so far 180 cm"],
      owed: ["All invoices read, open ones added up"],
      typo: ["Tree 14 read, girth so far 180 cm"],
    },
    approve: "Send",
    decline: "Don’t send",
    undo: "Undo",
    fixTypo: "Enter 186 cm",
    callTitle: "What the model writes",
    callModel: "Model",
    callApp: "App",
    appVerdict: {
      send: "waits for approval",
      measure: "done, can be undone",
      owed: "read only",
      typo: `rejected: girthCm must be between ${GIRTH_CM.min} and ${GIRTH_CM.max}`,
    },
    invoicesTitle: "Invoices",
    treesTitle: "Trees",
    source:
      "Rebuilt after the agent I developed for Baumfit, software for tree care. The data is made up and the answers are scripted. Approval, checks and undo really run here.",
  },
};

export function agentDemoCopy(locale: Locale): AgentDemoCopy {
  return copy[locale];
}

const NUMBER_LOCALE: Record<Locale, string> = { de: "de-DE", en: "en-IE" };

export function formatEuro(cents: number, locale: Locale): string {
  return new Intl.NumberFormat(NUMBER_LOCALE[locale], {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function formatCm(value: number, locale: Locale): string {
  return `${new Intl.NumberFormat(NUMBER_LOCALE[locale]).format(value)} cm`;
}

export function invoiceStatusLabel(invoice: Invoice, locale: Locale): string {
  const de = locale === "de";
  if (invoice.status === "draft") return de ? "Entwurf" : "Draft";
  if (invoice.status === "sent") return de ? "Gesendet" : "Sent";
  return de ? `${invoice.overdueDays} Tage überfällig` : `${invoice.overdueDays} days overdue`;
}

export function treeName(tree: Tree, locale: Locale): string {
  const species = {
    linden: { de: "Linde", en: "Linden" },
    oak: { de: "Eiche", en: "Oak" },
  }[tree.species][locale];
  return `${tree.number} ${species}`;
}

/** The headline of a request, the reason behind it, and the marker it gets. */
export function agentOutcome(state: AgentDemoState, locale: Locale): AgentOutcome {
  const de = locale === "de";
  const before = formatCm(MEASURED.before, locale);
  const after = formatCm(MEASURED.after, locale);

  if (state.request === "send") {
    const rows = [
      [de ? "Kronenpflege Linde" : "Crown care, linden", formatEuro(INVOICE_LINES.net, locale)],
      [de ? "19 % Umsatzsteuer" : "19% VAT", formatEuro(INVOICE_LINES.vat, locale)],
      [de ? "Summe" : "Total", formatEuro(INVOICE_LINES.total, locale)],
    ] as const;
    if (state.verdict === "approved") {
      return {
        mark: "ok",
        headline: de
          ? `Rechnung ${SENT_INVOICE} ist an Frau Albers gesendet.`
          : `Invoice ${SENT_INVOICE} has been sent to Ms Albers.`,
        rows,
        body: de
          ? "Eine Rechnung kann man nicht zurückholen. Darum hat der Agent vorher gefragt."
          : "You can’t take an invoice back. That’s why the agent asked first.",
      };
    }
    if (state.verdict === "declined") {
      return {
        mark: null,
        headline: de
          ? `Rechnung ${SENT_INVOICE} bleibt ein Entwurf.`
          : `Invoice ${SENT_INVOICE} stays a draft.`,
        rows,
        body: de
          ? "Es ist nichts rausgegangen. Der Agent kann nur vorbereiten, senden kannst nur du."
          : "Nothing went out. The agent can prepare, only you can send.",
      };
    }
    return {
      mark: "proposed",
      headline: de
        ? `Rechnung ${SENT_INVOICE} an Frau Albers senden?`
        : `Send invoice ${SENT_INVOICE} to Ms Albers?`,
      rows,
      body: de
        ? "Eine Rechnung kann man nicht zurückholen. Darum wartet der Agent auf dich."
        : "You can’t take an invoice back. That’s why the agent waits for you.",
    };
  }

  if (state.request === "owed") {
    const owed = owedInvoices(state.invoices);
    const sum = formatEuro(owed.cents, locale);
    return {
      mark: null,
      headline: de ? `${sum} stehen noch aus.` : `You are still owed ${sum}.`,
      body: de
        ? `${owed.count} Rechnungen sind überfällig. Am längsten wartest du auf ${owed.longest.customer}, ${owed.longest.overdueDays} Tage. Gezählt hat die App, nicht das Modell. Fürs Nachsehen braucht der Agent keine Freigabe.`
        : `${owed.count} invoices are overdue. ${owed.longest.customer} has kept you waiting longest, ${owed.longest.overdueDays} days. The app did the adding up, not the model. Looking things up needs no approval.`,
    };
  }

  if (state.verdict === "stopped") {
    return {
      mark: "stop",
      headline: de
        ? `${formatCm(MEASURED.typo, locale)} nimmt die App nicht an.`
        : `The app won’t enter ${formatCm(MEASURED.typo, locale)}.`,
      body: de
        ? `Erlaubt sind ${GIRTH_CM.min} bis ${formatCm(GIRTH_CM.max, locale)}. Baum 14 steht weiter bei ${before}. Meintest du ${after}?`
        : `It accepts ${GIRTH_CM.min} to ${formatCm(GIRTH_CM.max, locale)}. Tree 14 is still at ${before}. Did you mean ${after}?`,
    };
  }

  if (state.verdict === "undone") {
    return {
      mark: null,
      headline: de ? `Baum 14 hat wieder ${before}.` : `Tree 14 is back at ${before}.`,
      body: de
        ? "Jeden Schritt des Agenten kannst du einzeln zurücknehmen."
        : "You can take back each of the agent’s steps on its own.",
    };
  }

  return {
    mark: "ok",
    headline: de ? `Baum 14 hat jetzt ${after}.` : `Tree 14 now has ${after}.`,
    body: de
      ? "Das lässt sich zurücknehmen. Darum macht der Agent es sofort und fragt nicht erst."
      : "This can be undone. That’s why the agent enters it right away without asking.",
  };
}

/** The tool call behind each request, as the model would return it. */
export function agentCall(request: AgentRequest, locale: Locale): string {
  const de = locale === "de";
  const call: Record<AgentRequest, [string, Record<string, unknown>]> = {
    send: de ? ["rechnung_senden", { rechnung: 118 }] : ["send_invoice", { invoice: 118 }],
    measure: de
      ? ["baum_aendern", { baum: 14, umfangCm: MEASURED.after }]
      : ["update_tree", { tree: 14, girthCm: MEASURED.after }],
    owed: de
      ? ["daten_auswerten", { quelle: "rechnungen", status: "offen", summe: "brutto" }]
      : ["query_data", { source: "invoices", status: "open", sum: "gross" }],
    typo: de
      ? ["baum_aendern", { baum: 14, umfangCm: MEASURED.typo }]
      : ["update_tree", { tree: 14, girthCm: MEASURED.typo }],
  };
  const [tool, input] = call[request];
  return `${tool}(${JSON.stringify(input).replace(/"([a-zA-Z]+)":/g, "$1: ").replace(/,(?=[a-zA-Z])/g, ", ")})`;
}
