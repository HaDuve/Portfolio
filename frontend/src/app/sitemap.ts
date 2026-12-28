import type { MetadataRoute } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import {
  absoluteUrl,
  aiLandingPath,
  appLandingPath,
  coachingLandingPath,
  datenschutzPath,
  impressumPath,
  localePath,
  locales,
  type Locale,
} from "@/lib/i18n";
import { stageProjects } from "@/lib/projectStage";

export const dynamic = "force-static";

function homeImages(locale: Locale): string[] {
  const images = stageProjects(locale).flatMap((project) => [project.screen, project.art]);
  return [...new Set(images)]
    .filter((src): src is string => Boolean(src))
    .filter((src) => existsSync(path.join(process.cwd(), "public", src)))
    .map(absoluteUrl);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (
    pathFor: (locale: Locale) => string,
    priority: number,
    changeFrequency: "monthly" | "yearly" = "monthly",
  ) =>
    locales.map((locale) => ({
      url: absoluteUrl(pathFor(locale)),
      lastModified,
      changeFrequency,
      priority,
    }));

  return [
    ...entry((locale) => localePath(locale), 1).map((home, index) => ({
      ...home,
      images: homeImages(locales[index]),
    })),
    ...entry(aiLandingPath, 0.9),
    ...entry(appLandingPath, 0.9),
    ...entry(coachingLandingPath, 0.9),
    ...entry(impressumPath, 0.5, "yearly"),
    ...entry(datenschutzPath, 0.5, "yearly"),
  ];
}
