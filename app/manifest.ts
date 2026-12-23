import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Manifeste web : nom et icônes utilisés par Android, Chrome et les raccourcis d'écran d'accueil. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hexora — Agence de développement web sur mesure",
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#F7F7F5",
    theme_color: "#F7F7F5",
    lang: "fr",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
