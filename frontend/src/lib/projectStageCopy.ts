import type { Locale } from "./i18n";

export type ProjectStageCopy = {
  stageLabel: string;
  tabsLabel: string;
  play: string;
  pause: string;
  failed: string;
};

const copy: Record<Locale, ProjectStageCopy> = {
  de: {
    stageLabel: "Projekte von Hannes Duve",
    tabsLabel: "Projekt auswählen",
    play: "Ansehen",
    pause: "Pause",
    failed: "Nochmal versuchen",
  },
  en: {
    stageLabel: "Projects by Hannes Duve",
    tabsLabel: "Choose a project",
    play: "Watch",
    pause: "Pause",
    failed: "Try again",
  },
};

export function projectStageCopy(locale: Locale): ProjectStageCopy {
  return copy[locale];
}
