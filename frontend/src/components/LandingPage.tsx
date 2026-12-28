import { Fragment, type ReactNode } from "react";
import { ContactProposal } from "@/components/ContactProposal";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { KeepWords } from "@/components/KeepWords";
import { projectPriceRows, coachingPriceRows, PriceList } from "@/components/PriceList";
import { SchedulingLink } from "@/components/SchedulingLink";
import type { LandingCopy, LandingRow, LandingSection } from "@/data/landing";
import profile from "@/data/profile.json";
import { homeCopy } from "@/lib/homeCopy";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  offering: "build" | "coaching";
  copy: LandingCopy;
  /** Proof next to the promise: beside the title, or full width below it. */
  beside?: ReactNode;
  below?: ReactNode;
  /** A worked example after the first section. */
  example?: (className: string) => ReactNode;
};

const SPLIT = "wrap mt-20 grid gap-x-16 gap-y-6 sm:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]";

function Row({ row }: { row: LandingRow }) {
  return (
    <>
      <h3 className="text-lead font-extrabold tracking-tight">
        <span className={row.mark}>{row.term}</span>
      </h3>
      <p>{row.text}</p>
    </>
  );
}

function Section({ section }: { section: LandingSection }) {
  const item = "grid gap-x-8 gap-y-1.5 border-b border-border py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]";
  return (
    <section aria-labelledby={section.id} className={SPLIT}>
      <h2 id={section.id} className="h-section max-w-[14ch]">
        {section.title}
      </h2>
      {section.kind === "steps" ? (
        <ol className="border-t border-border">
          {section.steps.map((step) => (
            <li key={step.term} className={item}>
              <Row row={step} />
            </li>
          ))}
        </ol>
      ) : (
        <ul className="border-t border-border">
          {section.rows.map((row) => (
            <li key={row.term} className={item}>
              <Row row={row} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function LandingPage({ locale, offering, copy, beside, below, example }: Props) {
  const builds = offering === "build";
  const home = homeCopy(locale);
  return (
    <main>
      <FaqJsonLd items={copy.faq} locale={locale} />
      <div className="overflow-x-clip">
        <div
          className={`wrap pt-10 sm:pt-14 ${beside ? "grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]" : ""}`}
        >
          <div>
            <h1 className="h-page max-w-[16ch]">
              <KeepWords text={copy.h1} />
            </h1>
            <p className="mt-6 max-w-[44ch] text-lead text-muted">
              <KeepWords text={copy.lead} />
            </p>
            <p data-book-first className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
              <SchedulingLink
                href={profile.schedulingUrl}
                placement={builds ? "hero-freelance" : "hero-coaching"}
                locale={locale}
                className="btn"
              >
                {home.book}
              </SchedulingLink>
              <span className="text-ui text-muted">{home.bookNote}</span>
            </p>
          </div>
          {beside}
        </div>
      </div>
      {below ? <div className="wrap mt-10">{below}</div> : null}

      {copy.sections.map((section, index) => (
        <Fragment key={section.id}>
          <Section section={section} />
          {index === 0 ? example?.(SPLIT) : null}
        </Fragment>
      ))}

      <section id="prices" aria-labelledby="prices-title" className={SPLIT}>
        <h2 id="prices-title" className="h-section max-w-[14ch]">
          {copy.pricesTitle}
        </h2>
        <PriceList rows={builds ? projectPriceRows(locale) : coachingPriceRows(locale)} />
      </section>

      <section id="faq" aria-labelledby="faq-title" className={SPLIT}>
        <h2 id="faq-title" className="h-section max-w-[14ch]">
          {copy.faqTitle}
        </h2>
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {copy.faq.map((item) => (
            <div key={item.question}>
              <dt className="font-bold leading-snug">{item.question}</dt>
              <dd className="mt-2 text-ui">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ContactProposal
        locale={locale}
        title={copy.contact.title}
        body={copy.contact.body}
        placement={builds ? "contact-freelance" : "contact-coaching"}
      />
    </main>
  );
}
