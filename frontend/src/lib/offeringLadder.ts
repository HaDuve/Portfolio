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

/** Numeric EUR baselines for JSON-LD and tests. Tiers are hours × hourly rate: 15, 60 and 15 per month. Keep in sync with the copy below. */
export const offeringBaselineEur = {
  hourly: 100,
  coachingSession: 100,
  tiers: {
    "micro-mvp": 1500,
    mvp: 6000,
    ongoing: 1500,
  } satisfies Record<OfferingTierId, number>,
} as const;

const ladder: Record<Locale, OfferingLadder> = {
  de: {
    hourlyRate: "100 €/h",
    tiers: [
      {
        id: "micro-mvp",
        label: "Prototyp",
        result: "Das Wichtigste läuft, zum Ausprobieren.",
        price: "ab 1.500 €",
        timeframe: "4 bis 8 Arbeitstage",
      },
      {
        id: "mvp",
        label: "Fertige Version",
        result: "Getestet, ausgeliefert, an dein Team übergeben.",
        price: "ab 6.000 €",
        timeframe: "3 bis 6 Wochen",
      },
      {
        id: "ongoing",
        label: "Weiterentwicklung",
        result: "Neue Funktionen, neue Modelle, laufende Pflege.",
        price: "ab 1.500 €/Monat",
        timeframe: "nach Stunden, 100 €/h",
      },
    ],
  },
  en: {
    hourlyRate: "100 €/h",
    tiers: [
      {
        id: "micro-mvp",
        label: "Prototype",
        result: "The main thing works, ready to try out.",
        price: "from €1,500",
        timeframe: "4 to 8 working days",
      },
      {
        id: "mvp",
        label: "Finished version",
        result: "Tested, shipped, handed over to your team.",
        price: "from €6,000",
        timeframe: "3 to 6 weeks",
      },
      {
        id: "ongoing",
        label: "Ongoing work",
        result: "New features, new models, steady upkeep.",
        price: "from €1,500/month",
        timeframe: "by the hour, €100/h",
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
