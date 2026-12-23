import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, marked } from "marked";
import { isIndexable } from "./site";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  sector: string;
  /** Slug d'un service de lib/services.ts */
  service: string;
  year: string;
  summary: string;
  /** Teinte du visuel de couverture */
  tone: "light" | "dark";
  order: number;
};

export type ArticleImage = {
  /** Chemin dans public/ (ex. /journal/mon-article.webp) */
  src: string;
  alt: string;
  /** Photographe et page de la photo (licence Unsplash) */
  credit?: string;
  creditUrl?: string;
};

export type Article = {
  slug: string;
  title: string;
  /** Titre court pour la balise <title> (sinon : title) */
  seoTitle?: string;
  date: string;
  /** Date de dernière mise à jour (sinon : date) */
  updated: string;
  category: string;
  excerpt: string;
  tags: string[];
  image?: ArticleImage;
  /** « L'essentiel » : réponses courtes, reprises telles quelles par les moteurs et les IA */
  keyPoints: string[];
  faq: { q: string; a: string }[];
  sources: { title: string; url: string; publisher?: string }[];
  /** Slug d'un service de lib/services.ts, pour l'appel à l'action */
  service?: string;
  readingMinutes: number;
};

export const categorySlug = (category: string) =>
  category
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "et")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Identifiant d'ancre d'un intertitre (sommaire) */
export const headingId = (text: string) => categorySlug(text.replace(/<[^>]+>/g, "")).slice(0, 80);

/** Typographie française : espace fine insécable avant ; ? ! : » et après «, pour éviter les signes orphelins en fin de ligne. */
export function frTypo(text: string) {
  return text.replace(/ ([;?!:»])/g, "\u202F$1").replace(/« /g, "«\u202F");
}

/** Applique frTypo au texte d'un fragment HTML, sans toucher aux balises */
const frTypoHtml = (html: string) => html.replace(/>([^<]+)</g, (_, t: string) => `>${frTypo(t)}<`);

/** Rendu Markdown des articles : intertitres ancrés, liens externes sûrs, images en <figure>. */
const articleMarked = new Marked({
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      return `<h${depth} id="${headingId(text)}">${text}</h${depth}>\n`;
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const attrs = external ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${href}"${title ? ` title="${title}"` : ""}${attrs}>${text}</a>`;
    },
    image({ href, title, text }) {
      const caption = title ? `<figcaption>${title}</figcaption>` : "";
      return `<figure><img src="${href}" alt="${text}" loading="lazy" decoding="async" width="1440" height="810" />${caption}</figure>`;
    },
    paragraph({ tokens }) {
      // Une image seule ne doit pas être enveloppée dans un <p> (une <figure> n'y est pas autorisée)
      if (tokens.length === 1 && tokens[0].type === "image") return this.parser.parseInline(tokens);
      return `<p>${this.parser.parseInline(tokens)}</p>\n`;
    },
  },
});

type Collection = "realisations" | "journal";

function readCollection(collection: Collection) {
  const dir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      return { slug: file.replace(/\.md$/, ""), data, content };
    });
}

function readEntry(collection: Collection, slug: string) {
  // Les slugs viennent de l'URL : on n'accepte que des noms de fichiers simples.
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  const file = path.join(CONTENT_DIR, collection, `${slug}.md`);
  if (!fs.existsSync(file)) return undefined;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const html =
    collection === "journal" ? frTypoHtml(articleMarked.parse(content, { async: false })) : marked.parse(content, { async: false });
  return { data, content, html };
}

function toCaseStudy(slug: string, data: Record<string, unknown>): CaseStudy {
  return {
    slug,
    title: String(data.title ?? slug),
    client: String(data.client ?? ""),
    sector: String(data.sector ?? ""),
    service: String(data.service ?? ""),
    year: String(data.year ?? ""),
    summary: String(data.summary ?? ""),
    tone: data.tone === "dark" ? "dark" : "light",
    order: Number(data.order ?? 99),
  };
}

const isoDate = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v) : "");
const list = (v: unknown) => (Array.isArray(v) ? v : []);

function toArticle(slug: string, data: Record<string, unknown>, content: string): Article {
  const date = isoDate(data.date);
  const img = data.image as Record<string, unknown> | undefined;
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: frTypo(String(data.title ?? slug)),
    seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
    date,
    updated: isoDate(data.updated) || date,
    category: String(data.category ?? ""),
    excerpt: frTypo(String(data.excerpt ?? "")),
    tags: list(data.tags).map(String),
    image: img?.src
      ? {
          src: String(img.src),
          alt: String(img.alt ?? ""),
          credit: img.credit ? String(img.credit) : undefined,
          creditUrl: img.creditUrl ? String(img.creditUrl) : undefined,
        }
      : undefined,
    keyPoints: list(data.keyPoints).map((k) => frTypo(String(k))),
    faq: list(data.faq).map((f: Record<string, unknown>) => ({ q: frTypo(String(f.q)), a: frTypo(String(f.a)) })),
    sources: list(data.sources).map((s: Record<string, unknown>) => ({
      title: String(s.title),
      url: String(s.url),
      publisher: s.publisher ? String(s.publisher) : undefined,
    })),
    service: data.service ? String(data.service) : undefined,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

/** Une étude de cas encore au stade de modèle (« [Nom du projet] ») n'est jamais publiée en production. */
export const isDraftStudy = (c: Pick<CaseStudy, "title">) => c.title.startsWith("[");

export function getCaseStudies(): CaseStudy[] {
  return readCollection("realisations")
    .map(({ slug, data }) => toCaseStudy(slug, data))
    .filter((c) => !(isIndexable && isDraftStudy(c)))
    .sort((a, b) => a.order - b.order);
}

export function getCaseStudy(slug: string) {
  const entry = readEntry("realisations", slug);
  if (!entry || (isIndexable && String(entry.data.title ?? "").startsWith("["))) return undefined;
  return { ...toCaseStudy(slug, entry.data), html: entry.html };
}

// Plus récent d'abord ; à date égale, ordre fixé par `order` puis par titre
const byDate = (a: Article & { order?: number }, b: Article & { order?: number }) =>
  b.date.localeCompare(a.date) || (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title, "fr");

export function getArticles(): Article[] {
  return readCollection("journal")
    .map(({ slug, data, content }) => ({ ...toArticle(slug, data, content), order: Number(data.order ?? 99) }))
    .sort(byDate);
}

export function getArticle(slug: string) {
  const entry = readEntry("journal", slug);
  if (!entry) return undefined;
  return { ...toArticle(slug, entry.data, entry.content), html: entry.html };
}

/** Rubriques du journal, dans l'ordre d'affichage, avec leur nombre d'articles */
export function getCategories() {
  const counts = new Map<string, number>();
  for (const a of getArticles()) counts.set(a.category, (counts.get(a.category) ?? 0) + 1);
  return [...counts.entries()]
    .map(([name, count]) => ({ name, slug: categorySlug(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr"));
}

/** Articles proches : même rubrique d'abord, puis tags communs */
/** Petit hachage stable : départage les ex æquo sans favoriser toujours les articles récents. */
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export function getRelatedArticles(article: Article, limit = 3) {
  const score = (a: Article) =>
    (a.category === article.category ? 2 : 0) +
    (a.service && a.service === article.service ? 1 : 0) +
    a.tags.filter((t) => article.tags.includes(t)).length;
  return getArticles()
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({ a, s: score(a), h: hash(article.slug + a.slug) }))
    .sort((x, y) => y.s - x.s || x.h - y.h)
    .slice(0, limit)
    .map((x) => x.a);
}

/**
 * Articles voisins dans la même rubrique (ordre chronologique, en boucle) :
 * chaque article reçoit ainsi des liens de plusieurs autres, même les plus anciens.
 */
export function getCategoryNeighbours(article: Article, exclude: string[] = [], limit = 6) {
  const same = getArticles().filter((a) => a.category === article.category);
  const i = same.findIndex((a) => a.slug === article.slug);
  const picked: Article[] = [];
  for (let step = 1; step < same.length && picked.length < limit; step++) {
    for (const j of [i + step, i - step]) {
      const a = same[(j + same.length) % same.length];
      if (picked.length < limit && a.slug !== article.slug && !exclude.includes(a.slug) && !picked.includes(a)) picked.push(a);
    }
  }
  return picked;
}

/** Articles liés à un service (champ `service` du frontmatter), les plus récents d'abord */
export function getArticlesByService(service: string, limit = 6) {
  return getArticles()
    .filter((a) => a.service === service)
    .slice(0, limit);
}

/** Articles désignés par leurs slugs, dans l'ordre donné (les slugs inconnus sont ignorés) */
export function getArticlesBySlugs(slugs: string[]) {
  const all = getArticles();
  return slugs.map((s) => all.find((a) => a.slug === s)).filter((a): a is Article => a !== undefined);
}

/** Coupe une description à ~155 caractères (limite d'affichage de Google), sur une fin de phrase ou un mot. */
export function metaDescription(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:–—-]+$/, "") + "…";
}

/** Intertitres de niveau 2 (sommaire de l'article) */
export function getHeadings(html: string) {
  return [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map((m) => ({ id: m[1], text: decodeEntities(m[2].replace(/<[^>]+>/g, "")) }));
}

function decodeEntities(s: string) {
  return s
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

/** Texte Markdown brut des articles (pour llms-full.txt) */
export function getArticleSources() {
  return readCollection("journal")
    .map(({ slug, data, content }) => ({ ...toArticle(slug, data, content), markdown: content.trim() }))
    .sort(byDate);
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(d);
}
