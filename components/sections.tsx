import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseStudy } from "@/lib/content";
import { getService } from "@/lib/services";
import { ScreenImage } from "./ScreenImage";
import { screenByService } from "@/lib/screens";
import { Reveal } from "./Reveal";
import { ButtonLink } from "./ui";
import { Watermark } from "./Watermark";

/** En-tête des pages internes : fil d'Ariane, titre, introduction */
export function PageHeader({
  crumbs,
  title,
  intro,
  children,
  visual,
}: {
  crumbs: { href?: string; label: string }[];
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  /** Illustration affichée à droite sur grand écran */
  visual?: ReactNode;
}) {
  const content = (
    <div className="flex min-w-0 flex-col gap-10">
      <nav aria-label="Fil d'Ariane" className="label text-muted">
        <ol className="flex flex-wrap gap-2">
          {crumbs.map((c, i) => (
            <li key={c.label} className="flex gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {c.href ? (
                <Link href={c.href} className="hover:text-ink">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className={`max-w-[960px] animate-rise leading-none font-medium tracking-[-0.05em] ${visual ? "text-[clamp(40px,5.5vw,76px)]" : "text-[clamp(44px,7vw,96px)]"}`}>
        {title}
      </h1>
      {intro && <p className="max-w-[620px] animate-rise text-xl leading-normal text-muted [animation-delay:100ms]">{intro}</p>}
      {children && <div className="animate-rise [animation-delay:180ms]">{children}</div>}
    </div>
  );

  if (!visual) return <section className="container-x pt-24 pb-24">{content}</section>;
  return (
    <section className="container-x grid items-center gap-x-16 gap-y-12 pt-24 pb-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      {content}
      <div className="animate-rise overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper [animation-delay:200ms]">
        {visual}
      </div>
    </section>
  );
}

/** Bandeau d'appel à l'action de fin de page */
export function CtaBanner({
  title = "Un projet ? Parlons-en.",
  tone = "cobalt",
}: {
  title?: string;
  tone?: "cobalt" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section className={`relative overflow-hidden print:hidden ${dark ? "bg-ink text-paper" : "bg-cobalt text-white"}`}>
      <Watermark className={`-right-20 -bottom-40 w-[min(600px,100vw)] ${dark ? "text-cobalt-light opacity-[0.09]" : "text-white opacity-[0.12]"}`} />
      <div className="container-x relative flex flex-wrap items-end justify-between gap-12 py-28 md:py-32">
        <h2 className="scroll-rise max-w-[800px] flex-[1_1_480px] text-[clamp(40px,7vw,96px)] leading-[0.98] font-medium tracking-[-0.05em]">
          {title}
        </h2>
        <ButtonLink href="/contact" variant={dark ? "primary" : "light"} size="lg" arrow>
          Démarrer un projet
        </ButtonLink>
      </div>
    </section>
  );
}

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const service = getService(study.service);
  const dark = study.tone === "dark";
  return (
    <Link href={`/realisations/${study.slug}`} className="group flex min-w-0 flex-[1_1_480px] flex-col gap-5">
      <Reveal
        className={`h-[clamp(240px,30vw,380px)] overflow-hidden rounded-[var(--radius-card)] border transition-transform duration-500 ease-[var(--ease-hexora)] group-hover:-translate-y-1 ${
          dark ? "border-line-dark bg-ink" : "border-line bg-paper"
        }`}
      >
        <ScreenImage
          screen={screenByService[study.service] ?? screenByService.erp}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="h-full w-full object-cover object-left-top"
        />
      </Reveal>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[22px] font-medium tracking-[-0.02em] group-hover:text-cobalt">{study.title}</span>
        <span className="shrink-0 text-sm text-muted">
          {service?.shortTitle ?? study.service} · {study.sector}
        </span>
      </div>
    </Link>
  );
}
