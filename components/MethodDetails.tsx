import { definitionOfDone, raci, rituals } from "@/lib/method-details";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";

/** Rituels de projet, répartition des rôles et définition de « terminé » */
export function MethodDetails() {
  return (
    <>
      <section className="container-x flex flex-col gap-14 py-28">
        <SectionHeading label="Rituels" title="Un rythme que vous connaissez à l’avance." />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {rituals.map((r, i) => (
            <Reveal as="li" key={r.name} delay={i * 80} className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-6">
              <span className="label text-cobalt">{r.cadence}</span>
              <span className="text-[22px] font-medium tracking-[-0.02em]">{r.name}</span>
              <span className="text-[15px] leading-[1.55] text-muted">{r.text}</span>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container-x grid gap-x-16 gap-y-12 pb-28 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-10">
          <SectionHeading label="Qui fait quoi" title="Des rôles clairs dès le premier jour." />
          <Reveal className="overflow-hidden rounded-[var(--radius-card)] border border-line">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Répartition des rôles entre votre équipe et Hexora</caption>
              <thead>
                <tr className="bg-surface">
                  <th scope="col" className="label px-4 py-4 text-muted md:px-6">Étape</th>
                  <th scope="col" className="label px-4 py-4 text-muted md:px-6">Vous</th>
                  <th scope="col" className="label px-4 py-4 text-cobalt md:px-6">Hexora</th>
                </tr>
              </thead>
              <tbody>
                {raci.map((r) => (
                  <tr key={r.task} className="border-t border-line align-top">
                    <th scope="row" className="px-4 py-4 text-[15px] font-medium md:px-6">{r.task}</th>
                    <td className="px-4 py-4 text-[15px] text-muted md:px-6">{r.you}</td>
                    <td className="bg-cobalt-soft/50 px-4 py-4 text-[15px] md:px-6">{r.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
        <div className="flex flex-col gap-6">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-ink">
            <Photo name="demo" sizes="(min-width: 1024px) 500px, 100vw" className="hx-parallax h-full w-full object-cover" />
          </Reveal>
          <div className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-ink p-6 text-paper md:p-8">
            <span className="label text-cobalt-light">Notre définition de « terminé »</span>
            <ul className="flex flex-col gap-3">
              {definitionOfDone.map((d) => (
                <li key={d} className="flex items-start gap-3 text-[15px] leading-[1.5]">
                  <span aria-hidden="true" className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cobalt text-[11px]">
                    ✓
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
