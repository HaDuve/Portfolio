import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hannes Duve, AI Engineer",
    short_name: "Hannes Duve",
    description: "KI-Integration, Automatisierung und Apps.",
    start_url: "/de/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    lang: "de",
  };
}
