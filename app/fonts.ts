import localFont from "next/font/local";

// Geist (SIL Open Font License, voir assets/fonts/OFL-Geist.txt), réduite aux caractères latins
// avec pyftsubset : ~33 Ko au lieu de ~70 Ko par police. Commande dans le README.

/** Police principale : préchargée, avec police de secours ajustée pour éviter les sauts de mise en page. */
export const geistSans = localFont({
  src: "../assets/fonts/Geist-Variable-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

/** Police mono (petits labels uniquement) : non préchargée pour ne pas concurrencer le rendu initial. */
export const geistMono = localFont({
  src: "../assets/fonts/GeistMono-Variable-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
});
