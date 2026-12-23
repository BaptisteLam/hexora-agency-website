import Link from "next/link";
import { getArticles } from "@/lib/content";
import { glossary } from "@/lib/glossary";
import { Reveal } from "./Reveal";
import { SectionHeading, TextLink } from "./ui";

const tools = [
  { href: "/estimation", k: "Outil", t: "Diagnostic de projet", d: "Complexité, durée indicative et approche recommandée, en deux minutes." },
  { href: "/ressources/cahier-des-charges", k: "Modèle", t: "Cahier des charges", d: "Les questions à se poser avant de lancer un projet, à télécharger." },
  { href: "/comparatifs", k: "Guide", t: "Sur mesure ou solution du marché ?", d: "Nos comparatifs honnêtes pour trancher selon votre situation." },
  { href: "/lexique", k: "Lexique", t: `${glossary.length} termes expliqués`, d: "API, ERP, MVP, SSO, recette… le vocabulaire d’un projet, sans jargon." },
];

const fmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });

/** Centre de ressources : outils gratuits et derniers articles du journal (maillage interne). */
export function ResourcesHub() {
  const articles = getArticles().slice(0, 3);
  return (
    <section aria-label="Ressources" className="container-x flex flex-col gap-12 py-28">
      <Reveal>
        <SectionHeading
          label="Ressources"
          title="Préparer son projet, gratuitement."
          action={<TextLink href="/journal">Tout le journal</TextLink>}
        />
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((t, i) => (
          <Reveal key={t.href} delay={i * 70}>
            <Link
              href={t.href}
              className="group flex h-full flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-cobalt"
            >
              <span className="label text-cobalt">{t.k}</span>
              <span className="text-xl font-medium tracking-[-0.02em] group-hover:text-cobalt">{t.t}</span>
              <span className="text-[15px] leading-[1.55] text-muted">{t.d}</span>
              <span aria-hidden="true" className="mt-auto pt-2 text-cobalt transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
      {articles.length > 0 && (
        <ul className="grid border-t border-ink md:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={i * 80} className="border-b border-line md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
              <Link href={`/journal/${a.slug}`} className="group flex h-full flex-col gap-3 py-6">
                <span className="label text-muted">
                  {a.category} · {fmt.format(new Date(a.date))}
                </span>
                <span className="text-xl leading-[1.25] font-medium tracking-[-0.02em] group-hover:text-cobalt">{a.title}</span>
                <span className="line-clamp-3 text-[15px] leading-[1.55] text-muted">{a.excerpt}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      )}
    </section>
  );
}
