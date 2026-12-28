import profile from "@/data/profile.json";
import { aiLandingPath, appLandingPath, coachingLandingPath, type Locale } from "./i18n";
import {
  offeringBaselineEur,
  offeringLadder,
  offeringTier,
  type OfferingTierId,
} from "./offeringLadder";

export const SITE_JSON_LD_BASE = "https://hannesduve.com";

export type JsonLdGraphNode = Record<string, unknown>;

const AREA_SERVED = ["Germany", "Austria", "Switzerland"].map((name) => ({
  "@type": "Country",
  name,
}));

function personJobTitle(locale: Locale): string {
  return locale === "en" ? "Freelance AI Engineer" : "AI Engineer (freiberuflich)";
}

function aiServiceCopy(locale: Locale) {
  const isEn = locale === "en";
  return {
    name: isEn ? "AI integration and automation" : "KI-Integration und Automatisierung",
    description: isEn
      ? "AI built into existing software and automated workflows, with approval before anything is sent or paid."
      : "KI in bestehender Software und automatisierte Abläufe, mit Freigabe vor jedem Versand und jeder Zahlung.",
    types: isEn
      ? ["AI integration", "Workflow automation", "AI agent development"]
      : ["KI-Integration", "Automatisierung", "Entwicklung von KI-Agenten"],
  };
}

function freelanceServiceCopy(locale: Locale) {
  const isEn = locale === "en";
  return {
    name: isEn ? "Freelance app development" : "Freelance App-Entwicklung",
    description: isEn
      ? "Websites, web applications, mobile apps, and full-stack systems for SMEs in the DACH region."
      : "Websites, Webanwendungen, Mobile Apps und Full-Stack-Systeme für KMU im DACH-Raum.",
    types: isEn
      ? [
          "Web development",
          "Mobile app development",
          "Backend development",
          "Full-stack development",
        ]
      : [
          "Webentwicklung",
          "Mobile App Entwicklung",
          "Backend-Entwicklung",
          "Full-Stack-Entwicklung",
        ],
  };
}

function coachingServiceCopy(locale: Locale) {
  const isEn = locale === "en";
  return {
    name: isEn ? "AI coding coaching" : "KI-Programmier-Coaching",
    description: isEn
      ? "1:1 coaching on your project with Cursor or Claude and a repeatable workflow."
      : "1:1 Coaching an deinem Projekt mit Cursor oder Claude und einem wiederholbaren Workflow.",
  };
}

function hourlyOffer(locale: Locale): JsonLdGraphNode {
  const ladder = offeringLadder(locale);
  const price = offeringBaselineEur.hourly;
  return {
    "@type": "Offer",
    "@id": `${SITE_JSON_LD_BASE}/#offer-hourly`,
    name: ladder.hourlyRate,
    price: String(price),
    priceCurrency: "EUR",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: String(price),
      priceCurrency: "EUR",
      unitCode: "HUR",
      name: ladder.hourlyRate,
    },
  };
}

function tierOffer(
  locale: Locale,
  tierId: OfferingTierId,
  serviceId: string,
): JsonLdGraphNode {
  const tier = offeringTier(locale, tierId);
  const price = offeringBaselineEur.tiers[tierId];
  const isMonthly = tierId === "ongoing";
  return {
    "@type": "Offer",
    "@id": `${SITE_JSON_LD_BASE}/#offer-${tierId}`,
    name: tier.label,
    price: String(price),
    priceCurrency: "EUR",
    itemOffered: { "@id": serviceId },
    priceSpecification: {
      "@type": isMonthly ? "UnitPriceSpecification" : "PriceSpecification",
      price: String(price),
      priceCurrency: "EUR",
      ...(isMonthly
        ? { unitCode: "MON", name: tier.price }
        : { minPrice: String(price), name: tier.price }),
    },
  };
}

function coachingSessionOffer(locale: Locale, serviceId: string): JsonLdGraphNode {
  const isEn = locale === "en";
  const price = offeringBaselineEur.coachingSession;
  const priceLabel = isEn ? "100 € / 60 min" : "100 € / 60 Min.";
  return {
    "@type": "Offer",
    "@id": `${SITE_JSON_LD_BASE}/#offer-coaching-session`,
    name: isEn ? "60 min coaching session" : "60-Min.-Coaching-Session",
    price: String(price),
    priceCurrency: "EUR",
    itemOffered: { "@id": serviceId },
    priceSpecification: {
      "@type": "PriceSpecification",
      price: String(price),
      priceCurrency: "EUR",
      name: priceLabel,
      description: isEn ? "60-minute session" : "60-Minuten-Session",
    },
  };
}

/** Collects every `@id` in the site graph, including nested service offers. */
export function collectSiteJsonLdIds(graph: JsonLdGraphNode[]): string[] {
  const ids: string[] = [];
  for (const node of graph) {
    if (typeof node["@id"] === "string") {
      ids.push(node["@id"]);
    }
    if (Array.isArray(node.offers)) {
      for (const offer of node.offers as JsonLdGraphNode[]) {
        /* A node with nothing but an @id points at an offer defined elsewhere. */
        if (typeof offer["@id"] === "string" && offer["@type"]) {
          ids.push(offer["@id"]);
        }
      }
    }
  }
  return ids;
}

export function buildSiteJsonLdGraph(locale: Locale): JsonLdGraphNode[] {
  const p = profile;
  const aiId = `${SITE_JSON_LD_BASE}/#service-ai`;
  const freelanceId = `${SITE_JSON_LD_BASE}/#service-freelance`;
  const coachingId = `${SITE_JSON_LD_BASE}/#service-coaching`;
  const ai = aiServiceCopy(locale);
  const freelance = freelanceServiceCopy(locale);
  const coaching = coachingServiceCopy(locale);

  const websiteDesc =
    locale === "en"
      ? "AI integration, automation and apps for your business."
      : "KI-Integration, Automatisierung und Apps für dein Unternehmen.";

  return [
    {
      "@type": "Person",
      "@id": `${SITE_JSON_LD_BASE}/#person`,
      name: p.name,
      url: `${SITE_JSON_LD_BASE}/${locale}/`,
      image: `${SITE_JSON_LD_BASE}/hannes-duve.jpg`,
      jobTitle: personJobTitle(locale),
      knowsLanguage: ["de", "en"],
      sameAs: p.social.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_JSON_LD_BASE}/#website`,
      url: `${SITE_JSON_LD_BASE}/${locale}/`,
      name: "Hannes Duve, AI Engineer",
      description: websiteDesc,
      inLanguage: locale === "en" ? ["en", "de-DE"] : ["de-DE", "en"],
      publisher: { "@id": `${SITE_JSON_LD_BASE}/#person` },
    },
    {
      "@type": "Service",
      "@id": aiId,
      name: ai.name,
      description: ai.description,
      url: `${SITE_JSON_LD_BASE}${aiLandingPath(locale)}`,
      provider: { "@id": `${SITE_JSON_LD_BASE}/#person` },
      areaServed: AREA_SERVED,
      serviceType: ai.types,
      /* Same price list as app work, so the offers are referenced instead of repeated. */
      offers: (["micro-mvp", "mvp", "ongoing"] as const).map((tier) => ({
        "@id": `${SITE_JSON_LD_BASE}/#offer-${tier}`,
      })),
    },
    {
      "@type": "Service",
      "@id": freelanceId,
      name: freelance.name,
      description: freelance.description,
      url: `${SITE_JSON_LD_BASE}${appLandingPath(locale)}`,
      provider: { "@id": `${SITE_JSON_LD_BASE}/#person` },
      areaServed: AREA_SERVED,
      serviceType: freelance.types,
      offers: [
        hourlyOffer(locale),
        tierOffer(locale, "micro-mvp", freelanceId),
        tierOffer(locale, "mvp", freelanceId),
        tierOffer(locale, "ongoing", freelanceId),
      ],
    },
    {
      "@type": "Service",
      "@id": coachingId,
      name: coaching.name,
      description: coaching.description,
      url: `${SITE_JSON_LD_BASE}${coachingLandingPath(locale)}`,
      provider: { "@id": `${SITE_JSON_LD_BASE}/#person` },
      offers: [coachingSessionOffer(locale, coachingId)],
    },
  ];
}
