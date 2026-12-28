import type { Locale } from "@/lib/i18n";
import { offeringLadder } from "@/lib/offeringLadder";

export type PriceRow = { label: string; result: string; price: string; timeframe: string };

/** Price rows, one below the other, so the amounts can be compared. */
export function PriceList({ rows }: { rows: readonly PriceRow[] }) {
  return (
    <ul className="border-t border-border">
      {rows.map((row) => (
        <li
          key={row.label}
          className="grid gap-x-8 gap-y-1 border-b border-border py-5 sm:grid-cols-[minmax(0,1fr)_auto]"
        >
          <p className="text-lead font-extrabold tracking-tight">{row.label}</p>
          <p className="text-lead font-extrabold tracking-tight sm:text-right">{row.price}</p>
          <p className="text-ui text-muted">{row.result}</p>
          <p className="text-ui text-muted sm:text-right">{row.timeframe}</p>
        </li>
      ))}
    </ul>
  );
}

export function projectPriceRows(locale: Locale): readonly PriceRow[] {
  return offeringLadder(locale).tiers;
}

export function coachingPriceRows(locale: Locale): readonly PriceRow[] {
  return locale === "de"
    ? [
        {
          label: "Eine Stunde zu zweit",
          result: "An deinem Projekt, mit Cursor oder Claude.",
          price: "100 €",
          timeframe: "60 Minuten",
        },
      ]
    : [
        {
          label: "One hour, one to one",
          result: "On your project, with Cursor or Claude.",
          price: "€100",
          timeframe: "60 minutes",
        },
      ];
}
