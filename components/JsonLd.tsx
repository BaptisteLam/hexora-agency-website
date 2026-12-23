import { site } from "@/lib/site";

type Json = Record<string, unknown>;

/** Données structurées schema.org (JSON-LD). */
export function JsonLd({ data }: { data: Json | Json[] }) {
  // Échappe "<" pour qu'aucune chaîne ne puisse refermer la balise <script>.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

const abs = (path: string) => `${site.url}${path}`;

export function organizationLd(): Json {
  return {
    "@context": "https://schema.org",
    // ProfessionalService est un LocalBusiness, donc aussi une Organization.
    "@type": "ProfessionalService",
    "@id": abs("/#organization"),
    name: site.name,
    url: site.url,
    logo: abs("/icon-512.png"),
    image: abs("/icon-512.png"),
    email: site.email,
    telephone: site.phoneIntl,
    address: { "@type": "PostalAddress", ...site.postalAddress },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: site.phoneIntl,
      email: site.email,
      availableLanguage: ["French"],
      areaServed: "FR",
    },
    description: site.description,
    // Seulement un vrai profil (pas la page d'accueil de LinkedIn, valeur provisoire)
    ...(new URL(site.linkedin).pathname.length > 1 && { sameAs: [site.linkedin] }),
    knowsAbout: [
      "Développement d’applications web sur mesure",
      "Produits SaaS",
      "Intranet et extranet",
      "CRM sur mesure",
      "ERP et back-office",
      "Intégrations d’outils et API",
      "Intelligence artificielle appliquée aux outils métier",
      "Conception UX et design d’interfaces",
    ],
    areaServed: { "@type": "Country", name: "France" },
  };
}

export function websiteLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    name: site.name,
    url: site.url,
    inLanguage: "fr-FR",
    publisher: { "@id": abs("/#organization") },
  };
}

export function articleLd({
  title,
  description,
  path,
  date,
  updated,
  image,
  section,
  keywords,
  wordCount,
  citations,
}: {
  title: string;
  description: string;
  path: string;
  date: string;
  updated?: string;
  image?: string;
  section?: string;
  keywords?: string[];
  wordCount?: number;
  citations?: { title: string; url: string }[];
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: abs(path),
    mainEntityOfPage: abs(path),
    datePublished: date,
    dateModified: updated ?? date,
    inLanguage: "fr-FR",
    ...(image && { image: [abs(image)] }),
    ...(section && { articleSection: section }),
    ...(keywords?.length && { keywords: keywords.join(", ") }),
    ...(wordCount && { wordCount }),
    ...(citations?.length && {
      citation: citations.map((c) => ({ "@type": "CreativeWork", name: c.title, url: c.url })),
    }),
    author: { "@id": abs("/#organization") },
    publisher: { "@id": abs("/#organization") },
    isPartOf: { "@id": abs("/#website") },
  };
}

/** Fil d'Ariane ; l'accueil est ajouté automatiquement en tête. */
export function breadcrumbLd(items: { name: string; path: string }[]): Json {
  const all = [{ name: "Accueil", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function serviceLd({ name, description, path }: { name: string; description: string; path: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: abs(path),
    serviceType: name,
    areaServed: { "@type": "Country", name: "France" },
    provider: { "@id": abs("/#organization") },
  };
}

/** Liste ordonnée de pages (index des services, secteurs, intégrations). */
export function itemListLd(name: string, items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: abs(it.path) })),
  };
}

export function faqLd(faq: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
