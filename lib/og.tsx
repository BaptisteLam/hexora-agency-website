import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Image de partage (Open Graph) aux couleurs de la direction artistique. */
export async function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  // Geist (SIL Open Font License), copiée depuis le paquet `geist`.
  const font = await readFile(join(process.cwd(), "assets/fonts/Geist-Medium.ttf"));
  const size = title.length > 60 ? 64 : title.length > 36 ? 80 : 96;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#F7F7F5",
          color: "#0A0A0B",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <polygon points="24,4 41.3,14 24,24 6.7,14" fill="#3A3AFF" />
            <polygon points="24,4 41.3,14 41.3,34 24,44 6.7,34 6.7,14" stroke="#0A0A0B" strokeWidth="3" strokeLinejoin="round" />
            <polyline points="6.7,14 24,24 41.3,14" stroke="#0A0A0B" strokeWidth="3" strokeLinejoin="round" />
            <line x1="24" y1="24" x2="24" y2="44" stroke="#0A0A0B" strokeWidth="3" />
          </svg>
          <span style={{ fontSize: 36, letterSpacing: "-0.04em" }}>hexora</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <span style={{ fontSize: 22, letterSpacing: "0.08em", textTransform: "uppercase", color: "#3A3AFF" }}>
            {eyebrow}
          </span>
          <span style={{ fontSize: size, lineHeight: 1.02, letterSpacing: "-0.045em", maxWidth: 1000 }}>{title}</span>
        </div>
        <div style={{ display: "flex", height: 4, width: "100%", background: "#E4E4E0" }}>
          <div style={{ width: 160, height: 4, background: "#3A3AFF" }} />
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Geist", data: font, weight: 500, style: "normal" }] },
  );
}
