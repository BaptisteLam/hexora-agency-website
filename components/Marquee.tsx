import Link from "next/link";
import { brandLogos } from "@/lib/brand-logos";
import { integrations } from "@/lib/integrations";
import { InView } from "./InView";
import { Label } from "./ui";

/** Logo d'un outil, d'une seule couleur et calé sur une même hauteur optique. */
function BrandLogo({ slug, name }: { slug: string; name: string }) {
  const logo = brandLogos[slug] ?? { kind: "text" as const };
  const text = <span className="text-[19px] font-medium tracking-[-0.03em]">{logo.kind === "mark" ? (logo.text ?? name) : name}</span>;
  if (logo.kind === "text") return text;
  const svg = (
    <svg
      viewBox={logo.viewBox}
      aria-hidden="true"
      className="w-auto shrink-0"
      style={{ height: logo.height ?? (logo.kind === "mark" ? 24 : 22) }}
      fill="currentColor"
      fillRule={logo.evenOdd ? "evenodd" : undefined}
    >
      <path d={logo.d} />
    </svg>
  );
  if (logo.kind === "wordmark")
    return (
      <>
        {svg}
        <span className="sr-only">{name}</span>
      </>
    );
  return (
    <>
      {svg}
      {text}
    </>
  );
}

/** Bandeau défilant des outils que nous connectons. En pause au survol ; figé si animations réduites. */
export function IntegrationsMarquee() {
  const items = integrations.map((i) => ({ href: `/integrations/${i.slug}`, slug: i.slug, label: i.name }));
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16" aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <li key={it.href}>
          <Link
            href={it.href}
            tabIndex={hidden ? -1 : undefined}
            className="flex h-8 items-center gap-2.5 whitespace-nowrap text-muted transition-colors hover:text-ink"
          >
            <BrandLogo slug={it.slug} name={it.label} />
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Outils que nous connectons" className="border-y border-line">
      <div className="container-x flex flex-wrap items-center gap-x-12 gap-y-4 py-8">
        <Label className="shrink-0 text-muted">Connecté à vos outils</Label>
        <div className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <InView>
            <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {row(false)}
              {row(true)}
            </div>
          </InView>
        </div>
      </div>
    </section>
  );
}
