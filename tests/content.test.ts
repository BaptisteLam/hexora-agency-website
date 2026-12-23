import { describe, expect, it } from "vitest";
import { comparisons } from "@/lib/comparisons";
import { projectTypeBySlug } from "@/lib/contact";
import fs from "node:fs";
import path from "node:path";
import { getArticle, getArticles, getCaseStudies } from "@/lib/content";
import { integrations } from "@/lib/integrations";
import { sectors } from "@/lib/sectors";
import { serviceFaq } from "@/lib/service-faq";
import { getService, services } from "@/lib/services";
import { getSolution, solutions } from "@/lib/solutions";
import { glossary } from "@/lib/glossary";
import { glossaryDetails } from "@/lib/glossary-details";
import { screens } from "@/lib/screens";
import { testimonials } from "@/lib/testimonials";

const unique = (xs: string[]) => new Set(xs).size === xs.length;
const slugOk = (s: string) => /^[a-z0-9-]+$/.test(s);

describe("cohérence des données du site", () => {
  it("a des slugs uniques et valides", () => {
    for (const list of [services, sectors, integrations, comparisons]) {
      const slugs = list.map((x) => x.slug);
      expect(unique(slugs)).toBe(true);
      expect(slugs.every(slugOk)).toBe(true);
    }
  });

  it("relie chaque service au formulaire et à une FAQ", () => {
    for (const s of services) {
      expect(projectTypeBySlug[s.slug], s.slug).toBeDefined();
      expect(serviceFaq[s.slug]?.length, s.slug).toBeGreaterThan(0);
    }
  });

  it("ne référence que des services et intégrations existants", () => {
    const integ = new Set(integrations.map((i) => i.slug));
    for (const s of sectors) {
      for (const sol of s.solutions) expect(getService(sol.service), `${s.slug} → ${sol.service}`).toBeDefined();
      for (const i of s.integrations) expect(integ.has(i), `${s.slug} → ${i}`).toBe(true);
      expect(s.faq.length).toBeGreaterThan(0);
      for (const g of s.guides) expect(getArticle(g), `${s.slug} → article ${g}`).toBeDefined();
    }
    for (const i of integrations) {
      for (const p of i.pairsWith) expect(integ.has(p) && p !== i.slug, `${i.slug} → ${p}`).toBe(true);
    }
    for (const c of comparisons) {
      expect(getService(c.service), `${c.slug} → ${c.service}`).toBeDefined();
      if (c.integration) expect(integ.has(c.integration), `${c.slug} → ${c.integration}`).toBe(true);
      expect(c.criteria.length).toBeGreaterThan(2);
    }
    for (const t of testimonials) if (t.service) expect(getService(t.service), t.service).toBeDefined();
  });

  it("lit les études de cas et les articles Markdown", () => {
    for (const c of getCaseStudies()) expect(getService(c.service), `${c.slug} → ${c.service}`).toBeDefined();
    const articles = getArticles();
    expect(articles.length).toBeGreaterThan(0);
    for (const a of articles) {
      expect(a.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(a.excerpt.length).toBeGreaterThan(20);
    }
  });

  it("publie des articles complets, sourcés et sans liens internes cassés", () => {
    const articles = getArticles();
    const slugs = new Set(articles.map((a) => a.slug));
    const pages = new Set([
      ...services.map((s) => `/services/${s.slug}`),
      ...sectors.map((s) => `/secteurs/${s.slug}`),
      ...integrations.map((i) => `/integrations/${i.slug}`),
      ...comparisons.map((c) => `/comparatifs/${c.slug}`),
      ...solutions.map((s) => `/solutions/${s.slug}`),
      ...glossary.map((t) => `/lexique/${t.slug}`),
      ...["/", "/solutions", "/services", "/secteurs", "/integrations", "/comparatifs", "/estimation", "/contact", "/methode", "/agence", "/realisations", "/journal", "/ressources/cahier-des-charges"],
    ]);
    // Articles au nouveau format (avec image) : contrôles complets
    for (const a of articles.filter((x) => x.image)) {
      const full = getArticle(a.slug)!;
      expect(fs.existsSync(path.join("public", a.image!.src)), `${a.slug} : image de couverture`).toBe(true);
      expect(a.keyPoints.length, `${a.slug} : l'essentiel`).toBeGreaterThanOrEqual(3);
      expect(a.faq.length, `${a.slug} : FAQ`).toBeGreaterThanOrEqual(3);
      expect(a.sources.length, `${a.slug} : sources`).toBeGreaterThanOrEqual(2);
      for (const s of a.sources) expect(s.url, `${a.slug} : source`).toMatch(/^https:\/\//);
      if (a.service) expect(getService(a.service), `${a.slug} → ${a.service}`).toBeDefined();
      const text = [a.title, a.excerpt, ...a.keyPoints, ...a.tags, ...a.faq.flatMap((f) => [f.q, f.a]), full.html].join(" ");
      expect(text, `${a.slug} : vocabulaire`).not.toMatch(/logiciel/i);
      for (const m of full.html.matchAll(/href="(\/[^"#?]*)/g)) {
        const href = m[1].replace(/\/$/, "") || "/";
        const ok = pages.has(href) || (href.startsWith("/journal/") && slugs.has(href.slice(9)));
        expect(ok, `${a.slug} : lien interne cassé ${href}`).toBe(true);
      }
      for (const m of full.html.matchAll(/<img src="([^"]+)"/g)) {
        expect(fs.existsSync(path.join("public", m[1])), `${a.slug} : image ${m[1]}`).toBe(true);
      }
    }
  });

  it("publie des pages solutions complètes, distinctes et bien reliées", () => {
    const slugs = solutions.map((s) => s.slug);
    expect(unique(slugs)).toBe(true);
    expect(slugs.every(slugOk)).toBe(true);
    expect(unique(solutions.map((s) => s.intro))).toBe(true);
    expect(unique(solutions.map((s) => s.headline))).toBe(true);
    const integ = new Set(integrations.map((i) => i.slug));
    const secteurs = new Set(sectors.map((s) => s.slug));
    for (const s of solutions) {
      expect(getService(s.service), `${s.slug} → ${s.service}`).toBeDefined();
      expect(screens[s.screen], `${s.slug} : capture`).toBeDefined();
      expect(s.signs.length, `${s.slug} : symptômes`).toBeGreaterThanOrEqual(4);
      expect(s.features.length, `${s.slug} : fonctionnalités`).toBeGreaterThanOrEqual(6);
      expect(s.firstRelease.length, `${s.slug} : premier lot`).toBeGreaterThanOrEqual(3);
      expect(s.faq.length, `${s.slug} : FAQ`).toBeGreaterThanOrEqual(3);
      expect(s.sectors.length, `${s.slug} : secteurs`).toBeGreaterThanOrEqual(2);
      for (const i of s.integrations) expect(integ.has(i), `${s.slug} → ${i}`).toBe(true);
      for (const x of s.sectors) expect(secteurs.has(x.sector), `${s.slug} → ${x.sector}`).toBe(true);
      for (const g of s.guides) expect(getArticle(g), `${s.slug} → article ${g}`).toBeDefined();
      for (const r of s.related) expect(r !== s.slug && slugs.includes(r), `${s.slug} → ${r}`).toBe(true);
      const text = JSON.stringify({ ...s, guides: [] });
      expect(text, `${s.slug} : vocabulaire`).not.toMatch(/logiciel/i);
      expect(text, `${s.slug} : pas de prix`).not.toMatch(/€|euros?\b/i);
    }
  });

  it("publie une page complète pour chaque terme du lexique", () => {
    const slugs = glossary.map((t) => t.slug);
    expect(unique(slugs)).toBe(true);
    expect(slugs.every(slugOk)).toBe(true);
    expect(Object.keys(glossaryDetails).sort()).toEqual([...slugs].sort());
    for (const t of glossary) {
      const d = glossaryDetails[t.slug];
      expect(d.details.length, `${t.slug} : développement`).toBeGreaterThanOrEqual(2);
      expect(d.examples.length, `${t.slug} : exemples`).toBeGreaterThanOrEqual(3);
      expect(d.faq.length, `${t.slug} : FAQ`).toBeGreaterThanOrEqual(2);
      for (const r of d.related) expect(r !== t.slug && slugs.includes(r), `${t.slug} → ${r}`).toBe(true);
      for (const s of d.solutions ?? []) expect(getSolution(s), `${t.slug} → solution ${s}`).toBeDefined();
      for (const g of d.guides) expect(getArticle(g), `${t.slug} → article ${g}`).toBeDefined();
      if (t.link) expect(t.link.href.startsWith("/"), `${t.slug} : lien`).toBe(true);
      const text = JSON.stringify({ ...t, ...d, guides: [], link: undefined });
      expect(text, `${t.slug} : vocabulaire`).not.toMatch(/logiciel/i);
    }
  });
});
