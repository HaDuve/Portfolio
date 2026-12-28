import type { FaqItem } from "@/data/landing";
import { buildFaqJsonLdPayload } from "@/lib/faqJsonLd";
import type { Locale } from "@/lib/i18n";

type Props = { items: readonly FaqItem[]; locale: Locale };

export function FaqJsonLd({ items, locale }: Props) {
  const payload = buildFaqJsonLdPayload(items, locale);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
