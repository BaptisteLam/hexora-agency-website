import type { MetadataRoute } from "next";
import { getArticles, getCaseStudies, getCategories } from "@/lib/content";
import { comparisons } from "@/lib/comparisons";
import { glossary } from "@/lib/glossary";
import { integrations } from "@/lib/integrations";
import { sectors } from "@/lib/sectors";
import { services } from "@/lib/services";
import { solutions } from "@/lib/solutions";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services",
    "/secteurs",
    "/solutions",
    "/integrations",
    "/estimation",
    "/comparatifs",
    "/ressources/cahier-des-charges",
    "/lexique",
    "/realisations",
    "/methode",
    "/agence",
    "/journal",
    "/contact",
    "/confidentialite",
    "/cgv",
    "/mentions-legales",
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}` })),
    ...sectors.map((s) => ({ url: `${site.url}/secteurs/${s.slug}` })),
    ...solutions.map((s) => ({ url: `${site.url}/solutions/${s.slug}` })),
    ...glossary.map((t) => ({ url: `${site.url}/lexique/${t.slug}` })),
    ...integrations.map((i) => ({ url: `${site.url}/integrations/${i.slug}` })),
    ...comparisons.map((c) => ({ url: `${site.url}/comparatifs/${c.slug}` })),
    ...getCaseStudies().map((c) => ({ url: `${site.url}/realisations/${c.slug}` })),
    ...getCategories().map((c) => ({ url: `${site.url}/journal/categorie/${c.slug}` })),
    ...getArticles().map((a) => ({ url: `${site.url}/journal/${a.slug}`, lastModified: a.updated })),
  ];
}
