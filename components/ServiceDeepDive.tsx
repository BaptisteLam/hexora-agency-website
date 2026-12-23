import type { ServiceDetail } from "@/lib/service-details";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Label, SectionHeading } from "./ui";

/** Éditorial de fond : photo, accroche et paragraphes (contenu riche pour le référencement et les moteurs d'IA). */
export function ServiceEditorial({ detail, title }: { detail: ServiceDetail; title: string }) {
  return (
    <section className="container-x grid items-center gap-x-16 gap-y-12 py-28 lg:grid-cols-2">
      <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-ink sm:aspect-[4/3] lg:aspect-[4/5]">
        <Photo name={detail.photo} sizes="(min-width: 1024px) 600px, 100vw" className="hx-parallax h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
        <p className="absolute right-6 bottom-6 left-6 text-[clamp(20px,2.2vw,28px)] leading-[1.2] font-medium tracking-[-0.02em] text-paper">
          {detail.lead}
        </p>
      </Reveal>
      <div className="flex flex-col gap-6">
        <Label className="text-cobalt">En bref</Label>
        <h2 className="text-[clamp(30px,3.6vw,48px)] leading-[1.05] font-medium tracking-[-0.04em]">{title} : de quoi parle-t-on&nbsp;?</h2>
        {detail.body.map((p, i) => (
          <Reveal key={i} delay={i * 80}>
            <p className="text-lg leading-[1.65] text-[#3f3f3b]">{p}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Signaux d'alerte + démarche en quatre temps */
export function ServiceSignals({ detail }: { detail: ServiceDetail }) {
  return (
    <section className="bg-ink text-paper">
      <div className="container-x grid gap-x-16 gap-y-16 py-28 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <SectionHeading dark label="Les signaux" title="Vous vous reconnaissez ?" />
          <ul className="flex flex-col">
            {detail.signals.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 70} className="flex items-start gap-5 border-t border-line-dark py-5">
                <span className="font-mono text-xs leading-7 text-cobalt-light">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-[1.5]">{s}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-10">
          <SectionHeading dark label="Notre démarche" title="Quatre temps, un cap." />
          <ol className="relative flex flex-col gap-8 pl-8">
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-cobalt-light via-line-dark to-transparent" />
            {detail.approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 110} className="relative flex flex-col gap-2">
                <span aria-hidden="true" className="absolute top-1.5 -left-8 size-[15px] rounded-full border-2 border-cobalt-light bg-ink" />
                <span className="label text-cobalt-light">Étape {i + 1}</span>
                <span className="text-2xl font-medium tracking-[-0.02em]">{a.title}</span>
                <span className="text-base leading-[1.6] text-muted-dark">{a.text}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Tableau sur mesure / solution générique + questions à se poser */
export function ServiceVersus({ detail }: { detail: ServiceDetail }) {
  return (
    <section className="container-x flex flex-col gap-20 py-28">
      <div className="flex flex-col gap-10">
        <SectionHeading label="Sur mesure ou générique" title="Ce qui change vraiment." />
        <Reveal className="overflow-hidden rounded-[var(--radius-card)] border border-line">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Comparaison entre une solution générique et une solution sur mesure</caption>
            <thead>
              <tr className="bg-surface">
                <th scope="col" className="label w-[24%] px-4 py-4 text-muted md:px-6">Critère</th>
                <th scope="col" className="label px-4 py-4 text-muted md:px-6">Solution générique</th>
                <th scope="col" className="label px-4 py-4 text-cobalt md:px-6">Sur mesure Hexora</th>
              </tr>
            </thead>
            <tbody>
              {detail.versus.map((v) => (
                <tr key={v.label} className="border-t border-line align-top">
                  <th scope="row" className="px-4 py-5 text-base font-medium md:px-6">{v.label}</th>
                  <td className="px-4 py-5 text-[15px] leading-[1.5] text-muted md:px-6">{v.generic}</td>
                  <td className="bg-cobalt-soft/50 px-4 py-5 text-[15px] leading-[1.5] md:px-6">{v.custom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>

      <div className="flex flex-col gap-10">
        <SectionHeading label="Avant de vous lancer" title="Les quatre questions à se poser." />
        <div className="grid gap-4 md:grid-cols-2">
          {detail.questions.map((q, i) => (
            <Reveal key={q.q} delay={(i % 2) * 90} className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-6 md:p-8">
              <span className="font-mono text-xs text-cobalt">Q{i + 1}</span>
              <span className="text-[22px] leading-[1.25] font-medium tracking-[-0.02em]">{q.q}</span>
              <span className="text-base leading-[1.55] text-muted">{q.hint}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
