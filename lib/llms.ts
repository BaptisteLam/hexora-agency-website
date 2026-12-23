import { comparisons } from "./comparisons";
import { glossary } from "./glossary";
import { sectorDetails } from "./sector-details";
import { serviceDetails } from "./service-details";
import { getArticleSources, getArticles, getCaseStudies } from "./content";
import { homeFaq } from "./home-faq";
import { integrations } from "./integrations";
import { processSteps } from "./process";
import { sectors } from "./sectors";
import { serviceFaq } from "./service-faq";
import { services } from "./services";
import { site } from "./site";

const url = (path: string) => `${site.url}${path}`;

const intro = `# Hexora

> Hexora est une agence de développement web qui conçoit et développe des applications web sur mesure pour les ETI et PME : applications web métier, produits SaaS, intranets et extranets, CRM, ERP et intégrations entre outils. Le code source appartient au client ; les projets sont livrés par sprints, avec une démonstration à chaque étape.

- Site : ${site.url}
- Contact : ${site.email}
- Diagnostic de projet en ligne : ${url("/estimation")}`;

/** llms.txt : résumé et plan du site pour les modèles de langage (format llmstxt.org). */
export function buildLlmsTxt() {
  return [
    intro,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${url(`/services/${s.slug}`)}): ${s.summary}`),
    "",
    "## Secteurs",
    ...sectors.map((s) => `- [${s.name}](${url(`/secteurs/${s.slug}`)}): ${s.headline}`),
    "",
    "## Intégrations",
    ...integrations.map((i) => `- [${i.name}](${url(`/integrations/${i.slug}`)}): ${i.about}`),
    "",
    "## Comparatifs",
    ...comparisons.map((c) => `- [${c.title}](${url(`/comparatifs/${c.slug}`)}): ${c.intro}`),
    "",
    "## Articles du journal",
    ...getArticles().map((a) => `- [${a.title}](${url(`/journal/${a.slug}`)}): ${a.excerpt}`),
    "",
    "## Ressources",
    `- [Diagnostic de projet](${url("/estimation")}): complexité, durée indicative et approche recommandée en deux minutes`,
    `- [Méthode](${url("/methode")}): cadrage, design, développement, déploiement`,
    `- [Lexique](${url("/lexique")}): définitions des termes du développement d’applications métier (API, CRM, ERP, MVP, SaaS, SSO…)`,
    `- [Modèle de cahier des charges](${url("/ressources/cahier-des-charges")}): trame gratuite pour préparer un projet web`,
    `- [Journal](${url("/journal")}): articles sur les applications web métier sur mesure`,
    `- [Contact](${url("/contact")}): demande de projet`,
    "",
    "## Optional",
    `- [Contenu complet](${url("/llms-full.txt")}): l’ensemble des pages en texte brut`,
    `- Version Markdown de chaque article : ajouter /index.md à son adresse (ex. ${url(`/journal/${getArticles()[0]?.slug}/index.md`)})`,
    "",
  ].join("\n");
}

/** llms-full.txt : contenu intégral du site en Markdown. */
export function buildLlmsFullTxt() {
  const out: string[] = [intro, ""];

  out.push("## Questions fréquentes", "");
  for (const f of homeFaq) out.push(`### ${f.q}`, f.a, "");

  out.push("## Services", "");
  for (const s of services) {
    out.push(`### ${s.title}`, `URL : ${url(`/services/${s.slug}`)}`, "", s.intro, "", s.description, "", "Livrables :");
    for (const d of s.deliverables) out.push(`- ${d.title} : ${d.text}`);
    out.push("", "Cas d’usage :", ...s.useCases.map((u) => `- ${u}`), "");
    const detail = serviceDetails[s.slug];
    if (detail) {
      out.push(...detail.body, "", "Signes qu’un projet se justifie :", ...detail.signals.map((x) => `- ${x}`), "", "Démarche :");
      out.push(...detail.approach.map((a, i) => `${i + 1}. ${a.title} : ${a.text}`), "", "Fonctionnalités fréquentes :");
      out.push(...detail.features.map((f) => `- ${f.name} : ${f.text}`), "");
    }
    const faq = serviceFaq[s.slug] ?? [];
    for (const f of faq) out.push(`**${f.q}** ${f.a}`, "");
  }

  out.push("## Méthode", "");
  for (const step of processSteps) out.push(`### ${step.number}. ${step.title}`, step.summary, ...step.details.map((d) => `- ${d}`), "");

  out.push("## Secteurs", "");
  for (const s of sectors) {
    out.push(`### Applications web sur mesure pour ${s.forThe}`, `URL : ${url(`/secteurs/${s.slug}`)}`, "", s.intro, "", "Enjeux :");
    for (const c of s.challenges) out.push(`- ${c.title} : ${c.text}`);
    out.push("", "Ce que nous construisons :");
    for (const sol of s.solutions) out.push(`- ${sol.title} : ${sol.text}`);
    out.push("");
    const sd = sectorDetails[s.slug];
    if (sd) {
      out.push(...sd.body, "", "Une journée type, avant et après :");
      out.push(...sd.day.map((d) => `- ${d.time} : avant, ${d.before.charAt(0).toLowerCase()}${d.before.slice(1)} Après : ${d.after}`));
      out.push("", `Indicateurs suivis : ${sd.kpis.join(", ")}.`, "");
    }
    for (const f of s.faq) out.push(`**${f.q}** ${f.a}`, "");
  }

  out.push("## Intégrations", "");
  for (const i of integrations) {
    out.push(`### Intégration ${i.name} (${i.category})`, `URL : ${url(`/integrations/${i.slug}`)}`, "", i.about, "", `Mode d’intégration : ${i.method}`, "", "Flux typiques :");
    for (const f of i.flows) out.push(`- ${f.title} : ${f.text}`);
    out.push("");
    for (const f of i.faq) out.push(`**${f.q}** ${f.a}`, "");
  }

  out.push("## Lexique", `URL : ${url("/lexique")}`, "");
  for (const t of glossary) out.push(`- **${t.term}**${t.full ? ` (${t.full})` : ""} : ${t.definition} ${t.context}`);
  out.push("");

  out.push("## Comparatifs", "");
  for (const c of comparisons) {
    out.push(`### ${c.title}`, `URL : ${url(`/comparatifs/${c.slug}`)}`, "", c.intro, "");
    out.push(`| Critère | ${c.market} | Sur mesure |`, "| --- | --- | --- |", ...c.criteria.map((r) => `| ${r.label} | ${r.market} | ${r.custom} |`), "");
    out.push(`Choisir ${c.market} si :`, ...c.whenMarket.map((w) => `- ${w}`), "", "Choisir le sur mesure si :", ...c.whenCustom.map((w) => `- ${w}`), "", c.hybrid, "");
    for (const f of c.faq) out.push(`**${f.q}** ${f.a}`, "");
  }

  // Études de cas : uniquement celles qui ne sont plus des modèles à compléter
  const studies = getCaseStudies().filter((c) => !c.title.startsWith("["));
  if (studies.length) {
    out.push("## Réalisations", "");
    for (const c of studies) out.push(`- [${c.title}](${url(`/realisations/${c.slug}`)}) — ${c.sector} : ${c.summary}`);
    out.push("");
  }

  out.push("## Journal", "");
  for (const a of getArticleSources()) {
    out.push(`### ${a.title}`, `URL : ${url(`/journal/${a.slug}`)} — publié le ${a.date}, mis à jour le ${a.updated}`, "");
    out.push(...articleBody(a));
  }

  return out.join("\n");
}

type ArticleSource = ReturnType<typeof getArticleSources>[number];

/** Liens et images relatifs rendus absolus, pour un texte lu hors du site. */
const absoluteLinks = (md: string) => md.replace(/\]\(\//g, `](${site.url}/`);

function articleBody(a: ArticleSource) {
  const out: string[] = [];
  if (a.keyPoints.length) out.push("L’essentiel :", ...a.keyPoints.map((k) => `- ${k}`), "");
  out.push(absoluteLinks(a.markdown), "");
  for (const f of a.faq) out.push(`**${f.q}** ${f.a}`, "");
  if (a.sources.length) out.push("Sources :", ...a.sources.map((s) => `- ${s.title} : ${s.url}`), "");
  return out;
}

/** Version Markdown d'un article (/journal/<slug>/index.md), annoncée par <link rel="alternate">. */
export function buildArticleMarkdown(slug: string) {
  const a = getArticleSources().find((x) => x.slug === slug);
  if (!a) return undefined;
  return [
    `# ${a.title}`,
    "",
    `> ${a.excerpt}`,
    "",
    `- Source : ${url(`/journal/${a.slug}`)}`,
    `- Éditeur : ${site.name} (${site.url})`,
    `- Publié le ${a.date}, mis à jour le ${a.updated}`,
    `- Rubrique : ${a.category}`,
    "",
    ...articleBody(a),
  ].join("\n");
}
