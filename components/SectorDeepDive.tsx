import type { SectorDetail } from "@/lib/sector-details";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Label, SectionHeading } from "./ui";

/** Bandeau photo + texte de fond du secteur */
export function SectorStory({ detail, forThe }: { detail: SectorDetail; forThe: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 overflow-hidden">
        <Photo name={detail.photo} sizes="100vw" className="hx-parallax h-full w-full object-cover opacity-45" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="container-x relative flex flex-col gap-8 py-28 md:py-36">
        <Label className="text-cobalt-light">Le contexte</Label>
        <h2 className="max-w-[820px] text-[clamp(32px,4.4vw,58px)] leading-[1.04] font-medium tracking-[-0.045em]">
          Ce que nous avons compris du quotidien dans {forThe}.
        </h2>
        <div className="flex max-w-[680px] flex-col gap-5">
          {detail.body.map((p, i) => (
            <Reveal key={i} delay={i * 100}>
              <p className="text-lg leading-[1.65] text-paper/85">{p}</p>
            </Reveal>
          ))}
        </div>
        <span className="text-xs text-paper/50">Photo d’illustration.</span>
      </div>
    </section>
  );
}

/** Indicateurs suivis + points de vigilance */
export function SectorKpis({ detail }: { detail: SectorDetail }) {
  return (
    <section className="border-t border-line bg-surface">
      <div className="container-x grid gap-x-16 gap-y-16 py-28 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <SectionHeading label="Pilotage" title="Les indicateurs que vous suivrez enfin en continu." />
          <ul className="grid grid-cols-2 gap-3">
            {detail.kpis.map((k, i) => (
              <Reveal as="li" key={k} delay={i * 60} className="flex min-h-[110px] flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-line bg-paper p-5">
                <span aria-hidden="true" className="flex h-6 items-end gap-1">
                  {[0.4, 0.7, 0.5, 0.9, 0.65].map((h, j) => (
                    <span key={j} className="w-1.5 rounded-sm bg-cobalt/70" style={{ height: `${h * 100}%`, opacity: 0.35 + j * 0.15 }} />
                  ))}
                </span>
                <span className="text-base leading-[1.35] font-medium tracking-[-0.01em]">{k}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-10">
          <SectionHeading label="Points de vigilance" title="Ce à quoi nous faisons attention." />
          <ul className="flex flex-col">
            {detail.vigilance.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 90} className="flex flex-col gap-2 border-t border-ink py-6">
                <span className="font-mono text-xs text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[22px] font-medium tracking-[-0.02em]">{v.title}</span>
                <span className="text-base leading-[1.6] text-muted">{v.text}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
