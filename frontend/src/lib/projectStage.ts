import type { Locale } from "./i18n";

export type StageProjectId =
  | "budget"
  | "manhunt"
  | "trinkh2o"
  | "hourden"
  | "wikifolio";

/** Caption shown from `at` seconds on while the film runs. */
export type StageChapter = { at: number; text: string };

export type StageFilm = {
  src: string;
  /** Length in whole seconds, printed next to the play button. */
  seconds: number;
  chapters: StageChapter[];
};

export type StageProject = {
  id: StageProjectId;
  name: string;
  icon: string;
  /** Mono line above the headline: what it is, where it runs. */
  kind: string;
  headline: string;
  /** Phone screenshot. Identical to the film's first frame, so play is seamless. */
  screen: string | null;
  screenAlt: string;
  /** Full-bleed picture behind the phone, or the whole poster if there is no phone. */
  art: string | null;
  film: StageFilm | null;
  link: { href: string; label: string };
};

type Localized<T> = Record<Locale, T>;

type Entry = {
  id: StageProjectId;
  name: string;
  kind: Localized<string>;
  headline: Localized<string>;
  screenAlt: Localized<string>;
  hasScreen: boolean;
  art: string | null;
  film: { seconds: number; chapters: Localized<StageChapter[]> } | null;
  href: Localized<string>;
  linkLabel: Localized<string>;
};

export const STAGE_ASSET_DIR = "/stage";

const APP_STORE: Localized<string> = { de: "Im App Store", en: "App Store" };

const entries: Entry[] = [
  {
    id: "budget",
    name: "Budget for Nomads",
    kind: { de: "Reise-App", en: "Travel app" },
    headline: {
      de: "Abends wissen, was der Tag gekostet hat.",
      en: "Know every evening what the day cost.",
    },
    screenAlt: {
      de: "Budget for Nomads: Ausgaben eines Tages in Japan, in Yen und Euro",
      en: "Budget for Nomads: one day of spending in Japan, in yen and euros",
    },
    hasScreen: true,
    art: null,
    film: {
      seconds: 11,
      chapters: {
        de: [
          { at: 0, text: "Bezahlt in Yen, gezählt in Euro." },
          { at: 1.9, text: "Sieben Tage auf einen Blick." },
          { at: 5.8, text: "Wohin das Geld geht." },
          { at: 8.7, text: "Und wer wem noch etwas schuldet." },
        ],
        en: [
          { at: 0, text: "Paid in yen, counted in euros." },
          { at: 1.9, text: "Seven days at a glance." },
          { at: 5.8, text: "Where the money goes." },
          { at: 8.7, text: "And who still owes whom." },
        ],
      },
    },
    href: {
      de: "https://apps.apple.com/de/app/budget-for-nomads/id6446042796",
      en: "https://apps.apple.com/us/app/budget-for-nomads/id6446042796",
    },
    linkLabel: APP_STORE,
  },
  {
    id: "manhunt",
    name: "Manhunt",
    kind: { de: "Spiel", en: "Game" },
    headline: {
      de: "Eine ganze Stadt sucht dich.",
      en: "A whole city is looking for you.",
    },
    screenAlt: {
      de: "Manhunt: Flucht durch eine nächtliche Stadt, Scanner-Ringe zeigen die Verfolger",
      en: "Manhunt: on the run through a city at night, scanner rings give people away",
    },
    hasScreen: true,
    art: `${STAGE_ASSET_DIR}/manhunt-city.webp`,
    film: {
      seconds: 9,
      chapters: {
        de: [
          { at: 0, text: "Der Scanner verrät, wo du bist." },
          { at: 3.9, text: "Entdeckt. Lauf!" },
          { at: 6.2, text: "Diesmal war der Konzern schneller." },
        ],
        en: [
          { at: 0, text: "The scanner gives you away." },
          { at: 4.4, text: "Spotted. Run!" },
          { at: 6.6, text: "This time the corporation was faster." },
        ],
      },
    },
    href: {
      de: "https://survive-the-city.expo.app",
      en: "https://survive-the-city.expo.app",
    },
    linkLabel: { de: "Im Browser spielen", en: "Play in the browser" },
  },
  {
    id: "hourden",
    name: "HourDen",
    kind: { de: "Web-App", en: "Web app" },
    headline: {
      de: "Vom Timer zur fertigen Rechnung.",
      en: "From timer to finished invoice.",
    },
    screenAlt: {
      de: "HourDen: Arbeitszeit pro Tag, nach Projekten eingefärbt",
      en: "HourDen: working hours per day, coloured by project",
    },
    hasScreen: true,
    art: null,
    film: {
      seconds: 10,
      chapters: {
        de: [
          { at: 0, text: "Jedes Projekt hat seine Farbe." },
          { at: 2, text: "Jede Stunde steht im Tracker." },
          { at: 5, text: "Und am Monatsende auf der Rechnung." },
        ],
        en: [
          { at: 0, text: "Every project has its colour." },
          { at: 2, text: "Every hour is in the tracker." },
          { at: 5, text: "And on the invoice at month's end." },
        ],
      },
    },
    href: {
      de: "https://hourden.hannesduve.com",
      en: "https://hourden.hannesduve.com",
    },
    linkLabel: { de: "hourden.hannesduve.com", en: "hourden.hannesduve.com" },
  },
  {
    id: "trinkh2o",
    name: "TrinkH2O",
    kind: { de: "iPhone-App", en: "iPhone app" },
    headline: {
      de: "Ein Tipp pro Glas, bis der Kreis voll ist.",
      en: "One tap per glass until the circle is full.",
    },
    screenAlt: {
      de: "TrinkH2O: Wasserstand im Kreis, 1250 von 2000 Millilitern",
      en: "TrinkH2O: water level in a circle, 1250 of 2000 millilitres",
    },
    hasScreen: true,
    art: null,
    film: {
      seconds: 7,
      chapters: {
        de: [
          { at: 0, text: "Fünf Gläser hast du schon." },
          { at: 1.4, text: "Noch eins. Und noch eins." },
          { at: 4.9, text: "Ziel erreicht." },
        ],
        en: [
          { at: 0, text: "Five glasses down." },
          { at: 1.8, text: "One more. And one more." },
          { at: 5.6, text: "Goal reached." },
        ],
      },
    },
    href: {
      de: "https://apps.apple.com/de/app/id6760930852",
      en: "https://apps.apple.com/us/app/id6760930852",
    },
    linkLabel: APP_STORE,
  },
  {
    id: "wikifolio",
    name: "wikifolio",
    kind: { de: "Kundenprojekt", en: "Client work" },
    headline: {
      de: "Börsen-News, über die Anleger abstimmen.",
      en: "Market news that investors vote on.",
    },
    screenAlt: {
      de: "wikifolio App auf dem iPhone: Smart News mit Community Voting",
      en: "wikifolio app on an iPhone: smart news with a community vote",
    },
    hasScreen: false,
    art: `${STAGE_ASSET_DIR}/wikifolio.webp`,
    film: null,
    href: {
      de: "https://apps.apple.com/de/app/wikifolio/id6476974452",
      en: "https://apps.apple.com/us/app/wikifolio/id6476974452",
    },
    linkLabel: APP_STORE,
  },
];

export function stageProjects(locale: Locale): StageProject[] {
  return entries.map((entry) => ({
    id: entry.id,
    name: entry.name,
    icon: `${STAGE_ASSET_DIR}/icon-${entry.id}.webp`,
    kind: entry.kind[locale],
    headline: entry.headline[locale],
    screen: entry.hasScreen
      ? `${STAGE_ASSET_DIR}/${entry.id}-${locale}.webp`
      : null,
    screenAlt: entry.screenAlt[locale],
    art: entry.art,
    film: entry.film
      ? {
          src: `${STAGE_ASSET_DIR}/${entry.id}-${locale}.mp4`,
          seconds: entry.film.seconds,
          chapters: entry.film.chapters[locale],
        }
      : null,
    link: { href: entry.href[locale], label: entry.linkLabel[locale] },
  }));
}
