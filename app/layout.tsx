import type { Metadata } from "next";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd, organizationLd, websiteLd } from "@/components/JsonLd";
import { MobileCta } from "@/components/MobileCta";
import { googleSiteVerification, isIndexable, site } from "@/lib/site";
import { geistMono, geistSans } from "./fonts";
import "./globals.css";
import "./widgets.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Hexora — Agence de développement web sur mesure",
    template: "%s — Hexora",
  },
  description: site.description,
  // Tant que le domaine définitif n'est pas en place, aucune page n'est indexée.
  robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Hexora",
    description: site.description,
  },
  // Favicons : app/favicon.ico, app/icon.svg, app/apple-icon.png et app/manifest.ts (conventions Next.js).
  ...(googleSiteVerification && { verification: { google: googleSiteVerification } }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Active les animations d'apparition uniquement quand JavaScript tourne */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[var(--radius-field)] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCta />
        <Analytics />
      </body>
    </html>
  );
}
