import type { SchedulingPlacement } from "./click-telemetry";
import {
  aiLandingPath,
  appLandingPath,
  coachingLandingPath,
  locales,
  localePath,
  type Locale,
} from "./i18n";

type SchedulingClick = { path: string; placement: SchedulingPlacement; locale: Locale };

/** Every place a booking link stands. The header takes the offering's name on landing pages. */
export const INSTRUMENTED_SCHEDULING_CLICKS: readonly SchedulingClick[] = locales.flatMap(
  (locale) => {
    const on = (path: string, ...placements: SchedulingPlacement[]) =>
      placements.map((placement) => ({ path, placement, locale }));
    return [
      ...on(localePath(locale), "header", "hero-freelance", "contact-freelance"),
      ...on(aiLandingPath(locale), "hero-freelance", "contact-freelance"),
      ...on(appLandingPath(locale), "hero-freelance", "contact-freelance"),
      ...on(coachingLandingPath(locale), "hero-coaching", "contact-coaching"),
    ];
  },
);
