import type { CSSProperties } from "react";
import { clientLogos, type ClientLogo } from "@/lib/client-logos";
import { isIndexable } from "@/lib/site";
import { ClientSphere } from "./ClientSphere";
import { Reveal } from "./Reveal";
import { Label } from "./ui";

/** Surface visuelle commune (px²) : les logos très larges sont moins hauts, pour un même poids optique. */
const AREA = 2400;

/** Hauteur d'un logo-texte, déduite de ses proportions et bornée. */
function wordmarkHeight(viewBox: string) {
  const [, , w, h] = viewBox.split(" ").map(Number);
  return Math.round(Math.min(32, Math.max(16, Math.sqrt(AREA / (w / h)))));
}

function Logo({ logo }: { logo: ClientLogo }) {
  const height = logo.height ?? (logo.kind === "mark" ? 26 : wordmarkHeight(logo.viewBox));
  const svg = (
    <svg
      viewBox={logo.viewBox}
      aria-hidden="true"
      className="h-[calc(var(--h)*0.82)] w-auto max-w-full shrink-0 md:h-[var(--h)]"
      style={{ "--h": `${height}px` } as CSSProperties}
      fill="currentColor"
    >
      {logo.paths.map((p, i) => (
        <path key={i} d={p.d} transform={p.transform} fillRule={p.evenOdd ? "evenodd" : undefined} />
      ))}
    </svg>
  );
  if (logo.kind === "wordmark")
    return (
      <>
        {svg}
        <span className="sr-only">{logo.name}</span>
      </>
    );
  return (
    <span className="flex items-center gap-2">
      {svg}
      <span className="text-[15px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[19px]">{logo.name}</span>
    </span>
  );
}

/**
 * Module « Ils nous ont fait confiance » : titre en blocs surlignés, sphère de logos en rotation,
 * puis la liste des logos (lisible sans WebGL, sans JavaScript et par les lecteurs d'écran).
 * Les logos à confirmer ne s'affichent que hors production (site non indexé) ; s'il n'en reste aucun,
 * le module disparaît.
 */
export function ClientLogos() {
  const items = isIndexable ? clientLogos.filter((l) => !l.placeholder) : clientLogos;
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="clients-titre" className="overflow-hidden bg-ink text-paper">
      <div className="container-x flex flex-col gap-6 pt-24 md:pt-32">
        <Reveal>
          <Label className="text-cobalt-light">Références</Label>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="clients-titre"
            className="flex flex-col items-start gap-1.5 font-mono text-[clamp(26px,4vw,48px)] leading-[1.1] font-normal tracking-[0.01em] uppercase"
          >
            <span className="hx-highlight px-3 py-1 md:px-4">Ils nous ont</span>
            <span className="hx-highlight px-3 py-1 [transition-delay:400ms] md:px-4">fait confiance</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="max-w-[440px] font-mono text-xs leading-[1.6] tracking-[0.02em] text-muted-dark uppercase md:text-sm">
            Industrie, distribution, transport, énergie : des équipes exigeantes utilisent nos applications chaque jour.
          </p>
        </Reveal>
      </div>

      <div className="mt-4 md:-mt-6">
        <ClientSphere logos={items} count={items.length} />
      </div>

      <div className="container-x relative pb-24 md:pb-28">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line-dark bg-line-dark lg:grid-cols-5">
          {items.map((logo, i) => (
            <Reveal
              as="li"
              key={logo.slug}
              delay={(i % 5) * 70}
              className="flex h-20 items-center justify-center bg-ink px-4 text-muted-dark transition-colors duration-300 hover:text-paper md:h-28 md:px-6"
            >
              <Logo logo={logo} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
