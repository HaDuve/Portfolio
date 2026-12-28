import type { Locale } from "./i18n";
import { playBeats, typeBeats, type Beat, type Frame } from "./replay";

/**
 * One turn in the Ondojo session editor: the author's Word document is attached, the prompt goes out,
 * the AI builds slide after slide, and the preview follows.
 */
export type OndojoScene = {
  typed: string;
  sent: boolean;
  pending: boolean;
  /** How many of the job's step lines have arrived. */
  steps: number;
  /** How many slides exist. The last one is the one in the preview. */
  slides: number;
  answered: boolean;
  /** The phone layout shows one panel at a time. */
  tab: "chat" | "preview";
};

/** A slide in the content panel: its name, and per component the kind and its text. */
export type SlideOutline = { name: string; parts: readonly (readonly [kind: string, text: string])[] };

/** The editor keeps the newest five lines in view. */
export const VISIBLE_STEPS = 5;

const copy = {
  de: {
    source: "Nachgebaut aus dem echten Editor von Ondojo, mit erfundenen Inhalten.",
    prompt: "Bau daraus eine Session. Nimm meinen Text wörtlich.",
    file: "Energie-Check.docx",
    build: "Session bauen",
    session: "Energie-Check",
    editor: "Session-Editor",
    draft: "Entwurf",
    theme: "Blue Shades",
    edit: "Bearbeiten",
    test: "Testen",
    publish: "Veröffentlichen",
    content: "Inhalt",
    count: ["1 Slide", "1 Slide", "2 Slides", "3 Slides"],
    addSlide: "Slide hinzufügen",
    emptySlide: "Slide 1",
    components: ["0 Komponenten", "1 Komponente", "2 Komponenten"],
    chat: "KI-Chat",
    chatTab: "Chat",
    preview: "Vorschau",
    caption: "Slide {n} von {total} · {name}",
    empty: "Noch keine Nachrichten. Beschreibe eine Änderung oder wähle eine Komponente im Simulator aus.",
    placeholder: "Beschreibe, was die KI an der Session ändern soll …",
    pending: "Session wird angepasst …",
    assistant: "ondojo KI",
    answer: "Fertig, drei Slides. Dein Text steht Wort für Wort drin.",
    steps: [
      "Vorbereiten",
      "Zeile 1/3 · Start",
      "Slide 1 angelegt",
      "Text: Nimm dir fünf Minuten",
      "Zeile 2/3 · Rückblick",
      "Slide 2 angelegt",
      "Textfeld: Was lief diese Woche gut?",
      "Zeile 3/3 · Energie",
      "Slide 3 angelegt",
      "Choice: Was hat dich Kraft gekostet?",
    ],
    slides: [
      {
        name: "Start",
        parts: [
          ["Überschrift", "Dein Energie-Check"],
          ["Text", "Nimm dir fünf Minuten."],
        ],
      },
      { name: "Rückblick", parts: [["Textfeld", "Was lief diese Woche gut?"]] },
      { name: "Energie", parts: [["Choice", "Was hat dich Kraft gekostet?"]] },
    ],
    intro: "Nimm dir fünf Minuten. Es geht nur um deine letzte Woche.",
    hint: "Ein Satz reicht",
    choices: ["Zu wenig Schlaf", "Zu viele Termine", "Ein Konflikt im Team"],
  },
  en: {
    source: "Rebuilt from Ondojo’s real editor, with made-up content.",
    prompt: "Build a session from this. Keep my text word for word.",
    file: "Energy-check.docx",
    build: "Build session",
    session: "Energy check",
    editor: "Session Editor",
    draft: "Draft",
    theme: "Blue Shades",
    edit: "Edit",
    test: "Test",
    publish: "Publish",
    content: "Content",
    count: ["1 slide", "1 slide", "2 slides", "3 slides"],
    addSlide: "Add slide",
    emptySlide: "Slide 1",
    components: ["0 components", "1 component", "2 components"],
    chat: "AI chat",
    chatTab: "Chat",
    preview: "Preview",
    caption: "Slide {n} of {total} · {name}",
    empty: "No messages yet. Describe a change or pick a component in the simulator.",
    placeholder: "Describe what the AI should change in the session …",
    pending: "Adjusting the session …",
    assistant: "ondojo AI",
    answer: "Done, three slides. Your text is in there word for word.",
    steps: [
      "Preparing",
      "Row 1/3 · Start",
      "Created slide 1",
      "Text: Take five minutes",
      "Row 2/3 · Looking back",
      "Created slide 2",
      "Text field: What went well this week?",
      "Row 3/3 · Energy",
      "Created slide 3",
      "Choice: What cost you energy?",
    ],
    slides: [
      {
        name: "Start",
        parts: [
          ["Heading", "Your energy check"],
          ["Text", "Take five minutes."],
        ],
      },
      { name: "Looking back", parts: [["Text field", "What went well this week?"]] },
      { name: "Energy", parts: [["Choice", "What cost you energy?"]] },
    ],
    intro: "Take five minutes. It’s only about your last week.",
    hint: "One sentence is enough",
    choices: ["Too little sleep", "Too many meetings", "A conflict in the team"],
  },
} as const;

export type OndojoCopy = (typeof copy)[Locale];

export function ondojoCopy(locale: Locale): OndojoCopy {
  return copy[locale];
}

export function slideCaption(t: OndojoCopy, slides: number): string {
  const n = Math.max(1, slides);
  return t.caption
    .replace("{n}", String(n))
    .replace("{total}", String(n))
    .replace("{name}", slides === 0 ? t.emptySlide : t.slides[slides - 1].name);
}

export function ondojoFrames(locale: Locale): Frame<OndojoScene>[] {
  const t = copy[locale];
  const start: OndojoScene = {
    typed: "",
    sent: false,
    pending: false,
    steps: 0,
    slides: 0,
    answered: false,
    tab: "chat",
  };
  const beats: Beat<OndojoScene>[] = [
    [{}, 900],
    ...typeBeats<OndojoScene>(t.prompt, 38),
    [{}, 500],
    [{ typed: "", sent: true, pending: true }, 900],
    [{ steps: 1 }, 700],
    [{ steps: 2 }, 500],
    [{ steps: 3, slides: 1 }, 700],
    [{ steps: 4 }, 900],
    [{ steps: 5 }, 500],
    [{ steps: 6, slides: 2 }, 700],
    [{ steps: 7 }, 900],
    [{ steps: 8 }, 500],
    [{ steps: 9, slides: 3 }, 700],
    [{ steps: 10 }, 1000],
    [{ pending: false, answered: true }, 2200],
    [{ tab: "preview" }, 0],
  ];
  return playBeats(start, beats);
}

export function ondojoStory(locale: Locale): string[] {
  const t = copy[locale];
  const names = t.slides.map((slide) => slide.name).join(", ");
  return locale === "de"
    ? [
        `Die Autorin hängt ihr Word-Dokument „${t.file}“ an und schreibt: „${t.prompt}“`,
        "Die KI liest das Dokument Zeile für Zeile und legt eine Slide nach der anderen an.",
        `Drei Slides entstehen: ${names}. Die Vorschau zeigt sie auf dem Handy.`,
        `Antwort der KI: „${t.answer}“`,
      ]
    : [
        `The author attaches a Word document, “${t.file}”, and writes: “${t.prompt}”`,
        "The AI reads the document row by row and creates one slide after the other.",
        `Three slides appear: ${names}. The preview shows them on a phone.`,
        `The AI answers: “${t.answer}”`,
      ];
}
