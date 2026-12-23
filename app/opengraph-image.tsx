import { ogSize, renderOg } from "@/lib/og";

export const alt = "Hexora — Agence de développement web sur mesure";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Agence de développement web",
    title: "Les applications web qui font tourner votre entreprise.",
  });
}
