import type { Locale } from "./i18n";

export type OfferingTierId = "micro-mvp" | "mvp" | "ongoing";

export type OfferingTier = {
  id: OfferingTierId;
  label: string;
  /** What is there at the end of it. */
  result: string;
  price: string;
  timeframe: string;
};

export type OfferingLadder = {
  hourlyRate: string;
  tiers: OfferingTier[];
};

/** Numeric EUR baselines for JSON-LD and tests. Keep in sync with the copy below. */
export const offeringBaselineEur = {
  hourly: 60,
  coachingSession: 60,
  tiers: {
    "micro-mvp": 1200,
    mvp: 4800,
    ongoing: 1200,
  } satisfies Record<OfferingTierId, number>,
} as const;

const ladder: Record<Locale, OfferingLadder> = {
  de: {
    hourlyRate: "60 €/h",
    tiers: [
      {
        id: "micro-mvp",
        label: "Prototyp",
        result: "Das Wichtigste läuft, zum Ausprobieren.",
        price: "ab 1.200 €",
        timeframe: "1 bis 2 Wochen",
      },
      {
        id: "mvp",
        label: "Fertige Version",
        result: "Getestet, ausgeliefert, an dein Team übergeben.",
        price: "ab 4.800 €",
        timeframe: "4 bis 8 Wochen",
      },
      {
        id: "ongoing",
        label: "Weiterentwicklung",
        result: "Neue Funktionen, neue Modelle, laufende Pflege.",
        price: "ab 1.200 €/Monat",
        timeframe: "nach Stunden, 60 €/h",
      },
    ],
  },
  en: {
    hourlyRate: "60 €/h",
    tiers: [
      {
        id: "micro-mvp",
        label: "Prototype",
        result: "The main thing works, ready to try out.",
        price: "from €1,200",
        timeframe: "1 to 2 weeks",
      },
      {
        id: "mvp",
        label: "Finished version",
        result: "Tested, shipped, handed over to your team.",
        price: "from €4,800",
        timeframe: "4 to 8 weeks",
      },
      {
        id: "ongoing",
        label: "Ongoing work",
        result: "New features, new models, steady upkeep.",
        price: "from €1,200/month",
        timeframe: "by the hour, €60/h",
      },
    ],
  },
};

export function offeringLadder(locale: Locale): OfferingLadder {
  return ladder[locale];
}

export function offeringTier(locale: Locale, tierId: OfferingTierId): OfferingTier {
  const tier = offeringLadder(locale).tiers.find((t) => t.id === tierId);
  if (!tier) {
    throw new Error(`Unknown offering tier: ${tierId}`);
  }
  return tier;
}
