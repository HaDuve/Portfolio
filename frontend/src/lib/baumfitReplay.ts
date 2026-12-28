import type { Locale } from "./i18n";
import { playBeats, typeBeats, type Beat, type Frame } from "./replay";

/**
 * One turn of the Baumfit agent, in the order the real app goes through it:
 * it reads the job, changes the tree, adds the measure, writes the quote and asks before sending.
 */
export type BaumfitScene = {
  typed: string;
  sent: boolean;
  /** "Ich trag's ein …" is on screen. */
  thinking: boolean;
  /** Lines of work shown while the turn runs. */
  work: readonly string[];
  /** Finished steps, each with its own undo. */
  done: readonly string[];
  girthCm: number;
  view: "trees" | "quote";
  confirm: boolean;
};

export const GIRTH = { tree: 14, before: 180, after: 186 } as const;

const VAT = 0.19;
const POSITIONS = [
  { tree: 12, measure: "crown", net: 380 },
  { tree: 14, measure: "deadwood", net: 240 },
  { tree: 17, measure: "crown", net: 290 },
] as const;

const copy = {
  de: {
    title: "Baumfit: Software für Baumpflege-Betriebe",
    body: "Sie begleitet jeden Auftrag vom Aufmaß bis zur Rechnung. Ein Satz an den Agenten, und der Baum ist eingetragen und das Angebot geschrieben. Bevor es rausgeht, fragt er.",
    source: "Nachgebaut aus der echten Oberfläche von Baumfit, mit erfundenen Daten.",
    prompt: "Baum 14 hat jetzt 186 Umfang, Totholz muss raus. Mach das Angebot für Frau Albers fertig.",
    search: "Kunde, Adresse, Baum-Nr. suchen",
    synced: "Synchronisiert",
    jobs: "Aufträge",
    job: "Kronenpflege Hofgarten",
    fields: [
      ["Kunde", "Sabine Albers"],
      ["Adresse", "Lindenweg 4"],
      ["Auftragsart", "Baumpflege"],
    ],
    statusOpen: ["In Bearbeitung…", " · Bericht noch nicht gespeichert"],
    statusQuote: "Angebot noch nicht gesendet",
    ctaTrees: "Bericht erstellen",
    ctaQuote: "Angebot senden",
    steps: ["Erfassen", "Bericht", "Angebot", "Ausführung", "Rechnung"],
    plan: "Plan",
    list: "Liste",
    rated: "6 von 6 bewertet",
    treeHead: ["Baum", "Art", "StU", "Status"],
    species: ["Stieleiche", "Hainbuche", "Winterlinde", "Rotbuche", "Bergahorn", "Winterlinde"],
    ratedPill: "bewertet",
    quote: "Angebot",
    quoteFrom: "Aus den Maßnahmen der bewerteten Bäume",
    draft: "Entwurf",
    quoteHead: ["Pos.", "Leistung", "Menge", "EP", "GP"],
    unit: "Stk.",
    tree: "Baum",
    measures: { crown: "Kronenpflege", deadwood: "Totholz entfernen" },
    net: "Netto",
    vat: "USt. 19 %",
    total: "Gesamt",
    idle: "Tippen und sprechen, z. B. „Baum 5, Linde, Umfang 180, Totholz raus“.",
    thinking: "Ich trag's ein …",
    readJob: "Lese Auftrag…",
    changeTree: "Ändere Baum…",
    working: "Arbeite …",
    treeChanged: "Baum geändert: Baum 14",
    measureAdded: "Maßnahme hinzugefügt: Totholz entfernen",
    undo: "Rückgängig",
    askTitle: "Angebot senden",
    askRecord: "Angebotsentwurf",
    customer: "Kunde: Sabine Albers",
    sum: "Summe",
    confirm: "Bestätigen",
    decline: "Ablehnen",
    context: "Auftrag: Kronenpflege Hofgarten",
    placeholder: "Nachricht schreiben...",
    waiting: "Bitte erst bestätigen oder ablehnen...",
    stop: "Stopp",
  },
  en: {
    title: "Baumfit: software for tree care companies",
    body: "It takes every job from measuring the tree to the invoice. One sentence to the agent, and the tree is updated and the quote is written. Before it goes out, the agent asks.",
    source: "Rebuilt from Baumfit’s real interface and translated from German. The data is made up.",
    prompt: "Tree 14 now measures 186 around, the deadwood has to go. Get the quote ready for Ms Albers.",
    search: "Search customer, address, tree no.",
    synced: "Synced",
    jobs: "Jobs",
    job: "Crown care Hofgarten",
    fields: [
      ["Customer", "Sabine Albers"],
      ["Address", "Lindenweg 4"],
      ["Job type", "Tree care"],
    ],
    statusOpen: ["In progress…", " · Report not saved yet"],
    statusQuote: "Quote not sent yet",
    ctaTrees: "Create report",
    ctaQuote: "Send quote",
    steps: ["Survey", "Report", "Quote", "Work", "Invoice"],
    plan: "Plan",
    list: "List",
    rated: "6 of 6 assessed",
    treeHead: ["Tree", "Species", "Girth", "Status"],
    species: ["English oak", "Hornbeam", "Small-leaved lime", "Beech", "Sycamore", "Small-leaved lime"],
    ratedPill: "assessed",
    quote: "Quote",
    quoteFrom: "From the measures on the assessed trees",
    draft: "Draft",
    quoteHead: ["No.", "Service", "Qty", "Unit", "Total"],
    unit: "pc.",
    tree: "Tree",
    measures: { crown: "Crown care", deadwood: "Remove deadwood" },
    net: "Net",
    vat: "VAT 19%",
    total: "Total",
    idle: "Type or speak, e.g. “Tree 5, lime, girth 180, deadwood out”.",
    thinking: "Writing it down …",
    readJob: "Reading job…",
    changeTree: "Changing tree…",
    working: "Working …",
    treeChanged: "Tree changed: tree 14",
    measureAdded: "Measure added: remove deadwood",
    undo: "Undo",
    askTitle: "Send quote",
    askRecord: "Draft quote",
    customer: "Customer: Sabine Albers",
    sum: "Total",
    confirm: "Confirm",
    decline: "Decline",
    context: "Job: Crown care Hofgarten",
    placeholder: "Write a message...",
    waiting: "Please confirm or decline first...",
    stop: "Stop",
  },
} as const;

export type BaumfitCopy = (typeof copy)[Locale];

export function baumfitCopy(locale: Locale): BaumfitCopy {
  return copy[locale];
}

export function formatEuro(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-GB", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export function quoteFor(locale: Locale) {
  const t = copy[locale];
  const net = POSITIONS.reduce((sum, position) => sum + position.net, 0);
  const vat = Math.round(net * VAT * 100) / 100;
  return {
    positions: POSITIONS.map((position) => ({
      service: `${t.tree} ${position.tree}: ${t.measures[position.measure]}`,
      net: position.net,
    })),
    net,
    vat,
    total: net + vat,
  };
}

export const TREES = [
  { number: 12, girthCm: 240 },
  { number: 13, girthCm: 95 },
  { number: 14, girthCm: GIRTH.before },
  { number: 15, girthCm: 210 },
  { number: 16, girthCm: 130 },
  { number: 17, girthCm: 165 },
] as const;

export function baumfitFrames(locale: Locale): Frame<BaumfitScene>[] {
  const t = copy[locale];
  const start: BaumfitScene = {
    typed: "",
    sent: false,
    thinking: false,
    work: [],
    done: [],
    girthCm: GIRTH.before,
    view: "trees",
    confirm: false,
  };
  const beats: Beat<BaumfitScene>[] = [
    [{}, 700],
    ...typeBeats<BaumfitScene>(t.prompt, 30),
    [{}, 500],
    [{ typed: "", sent: true, thinking: true }, 1100],
    [{ work: [t.readJob] }, 1100],
    [{ work: [t.readJob, t.changeTree] }, 900],
    [{ girthCm: GIRTH.after, done: [t.treeChanged] }, 1300],
    [{ work: [t.readJob, t.changeTree, t.working], done: [t.treeChanged, t.measureAdded] }, 1200],
    [{ view: "quote" }, 1900],
    [{ thinking: false, work: [], confirm: true }, 0],
  ];
  return playBeats(start, beats);
}

export function baumfitStory(locale: Locale): string[] {
  const t = copy[locale];
  const total = formatEuro(quoteFor(locale).total, locale);
  return locale === "de"
    ? [
        `Eingabe an den Agenten: „${t.prompt}“`,
        "Der Agent liest den Auftrag.",
        `Er ändert den Umfang von Baum 14 von ${GIRTH.before} auf ${GIRTH.after} Zentimeter und fügt die Maßnahme „Totholz entfernen“ hinzu. Beides lässt sich rückgängig machen.`,
        `Er schreibt das Angebot mit drei Positionen. Gesamt: ${total}.`,
        "Er fragt, ob er das Angebot an Sabine Albers senden darf, und wartet auf Bestätigen oder Ablehnen.",
      ]
    : [
        `Message to the agent: “${t.prompt}”`,
        "The agent reads the job.",
        `It changes the girth of tree 14 from ${GIRTH.before} to ${GIRTH.after} centimetres and adds the measure “remove deadwood”. Both can be undone.`,
        `It writes the quote with three items. Total: ${total}.`,
        "It asks whether it may send the quote to Sabine Albers and waits for confirm or decline.",
      ];
}
