import Link from "next/link";
import { AgentDemo } from "@/components/AgentDemo";
import { ContactProposal } from "@/components/ContactProposal";
import { KeepWords } from "@/components/KeepWords";
import { MatrixDemo } from "@/components/MatrixDemo";
import { ModelTrial } from "@/components/ModelTrial";
import { projectPriceRows, PriceList } from "@/components/PriceList";
import { ProjectStage } from "@/components/ProjectStage";
import { SchedulingLink } from "@/components/SchedulingLink";
import profile from "@/data/profile.json";
import { homeCopy } from "@/lib/homeCopy";
import { aiLandingPath, appLandingPath, coachingLandingPath, type Locale } from "@/lib/i18n";

export function HomePage({ locale }: { locale: Locale }) {
  const t = homeCopy(locale);
  const { matrix } = t;
  const offers = [
    { ...t.prices.offers.ai, href: aiLandingPath(locale) },
    { ...t.prices.offers.automation, href: `${aiLandingPath(locale)}#automation` },
    { ...t.prices.offers.apps, href: appLandingPath(locale) },
  ];

  return (
    <main>
      <div className="wrap pt-10 sm:pt-14">
        <h1 className="h-page max-w-[21ch]">
          <KeepWords text={t.headline} />
        </h1>
        <div className="mt-6 grid items-end gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <p className="max-w-[62ch] text-read text-muted">{t.subhead}</p>
          <p data-book-first className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <SchedulingLink
              href={profile.schedulingUrl}
              placement="hero-freelance"
              locale={locale}
              className="btn"
            >
              {t.book}
            </SchedulingLink>
            <span className="text-ui text-muted">{t.bookNote}</span>
          </p>
        </div>
      </div>

      <section id="work" className="wrap mt-10">
        <AgentDemo locale={locale} />
      </section>

      <section aria-labelledby="matrix-title" className="wrap mt-24 sm:mt-36">
        <h2 id="matrix-title" className="h-section max-w-[24ch]">
          <KeepWords text={matrix.title} />
        </h2>
        <p className="mt-5 max-w-[62ch] text-read">{matrix.body}</p>
        <div className="mt-10">
          <MatrixDemo locale={locale} />
        </div>
        <p className="mt-10 max-w-[62ch] text-read">
          {matrix.checkBefore} <span className="mark mark-stop">{matrix.checkMark}</span>.{" "}
          {matrix.checkAfter}
        </p>
      </section>

      <section aria-labelledby="trial-title" className="wrap mt-24 sm:mt-36">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2">
          <h2 id="trial-title" className="h-section max-w-[14ch]">
            {t.trial.title}
          </h2>
          <p className="max-w-[52ch] text-read lg:self-end">{t.trial.body}</p>
        </div>
        <div className="mt-10">
          <ModelTrial locale={locale} />
        </div>
      </section>

      <section id="apps" aria-labelledby="apps-title" className="mt-24 overflow-x-clip sm:mt-36">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]">
          <div>
            <h2 id="apps-title" className="h-section max-w-[12ch]">
              {t.apps.title}
            </h2>
            <p className="mt-5 max-w-[40ch] text-read">{t.apps.body}</p>
            <Link href={appLandingPath(locale)} className="link mt-5 inline-flex min-h-11 items-center">
              {t.apps.more}
            </Link>
          </div>
          <ProjectStage locale={locale} />
        </div>
      </section>

      <section id="prices" aria-labelledby="prices-title" className="wrap mt-24 sm:mt-36">
        <h2 id="prices-title" className="h-section">
          {t.prices.title}
        </h2>
        <div className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-ui font-bold tracking-normal">{t.prices.offersTitle}</h3>
            <ul className="border-t border-border">
              {offers.map(({ name, text, href }) => (
                <li key={name} className="border-b border-border pb-5 pt-3">
                  <Link href={href} className="link inline-flex min-h-11 items-center text-lead font-extrabold tracking-tight">
                    {name}
                  </Link>
                  <p className="max-w-[46ch] text-ui text-muted">
                    <KeepWords text={text} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-ui font-bold tracking-normal">{t.prices.pricesTitle}</h3>
            <PriceList rows={projectPriceRows(locale)} />
            <p className="mt-2 text-ui leading-[2.75rem]">
              {t.prices.coachingBefore}{" "}
              <Link href={coachingLandingPath(locale)} className="link inline-block">
                {t.prices.coachingLink}
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <ContactProposal
        locale={locale}
        title={t.contact.title}
        body={t.contact.body}
        placement="contact-freelance"
      />
    </main>
  );
}
