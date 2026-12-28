import Image from "next/image";
import profile from "@/data/profile.json";
import type { Locale } from "@/lib/i18n";
import { SchedulingLink } from "./SchedulingLink";

const shared = {
  de: { book: "Gespräch buchen", portrait: "Hannes Duve" },
  en: { book: "Book a call", portrait: "Hannes Duve" },
} as const;

type Props = {
  locale: Locale;
  title: string;
  body: string;
  placement: "contact-freelance" | "contact-coaching";
};

/** Every page ends the way the agent works: a proposal in yellow, and the visitor decides. */
export function ContactProposal({ locale, title, body, placement }: Props) {
  const t = shared[locale];
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mt-24 bg-mark text-on-mark sm:mt-32 [--bg:oklch(93.5%_0.176_104)] [--border:oklch(21%_0.02_265/0.4)] [--fg:oklch(21%_0.02_265)] [--on-accent:oklch(100%_0_0)]"
    >
      <div className="wrap grid items-end gap-x-16 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="py-16 sm:py-24">
          <h2 id="contact-title" className="h-section max-w-[16ch]">
            {title}
          </h2>
          <p className="mt-5 max-w-[44ch] text-read">{body}</p>
          <SchedulingLink
            href={profile.schedulingUrl}
            placement={placement}
            locale={locale}
            className="btn mt-8"
          >
            {t.book}
          </SchedulingLink>
        </div>
        <Image
          src="/hannes-duve.webp"
          alt={t.portrait}
          width={890}
          height={1069}
          className="h-auto w-64 justify-self-center sm:mt-12 sm:w-72 lg:w-[25rem]"
        />
      </div>
    </section>
  );
}
