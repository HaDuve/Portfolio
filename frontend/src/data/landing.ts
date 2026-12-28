export type FaqItem = { question: string; answer: string };

/** `mark` ties a row to the site's marker colours: yellow proposed, green approved, red stopped. */
export type LandingRow = { term: string; text: string; mark?: "mark" | "mark mark-ok" | "mark mark-stop" };

export type LandingSection =
  | { id: string; title: string; kind: "rows"; rows: readonly LandingRow[] }
  | { id: string; title: string; kind: "steps"; steps: readonly LandingRow[] };

export type LandingCopy = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: readonly LandingSection[];
  pricesTitle: string;
  faqTitle: string;
  faq: readonly FaqItem[];
  contact: { title: string; body: string };
};
