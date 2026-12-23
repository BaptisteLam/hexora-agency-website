import { Faq } from "./Faq";
import { JsonLd, faqLd } from "./JsonLd";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Label } from "./ui";

const promises = [
  { t: "Sans engagement", d: "Le premier échange sert à comprendre votre besoin. Vous ne vous engagez à rien." },
  { t: "Confidentiel", d: "Vos informations ne servent qu’à traiter votre demande. Un accord de confidentialité peut être signé avant d’entrer dans le détail." },
  { t: "Un vrai interlocuteur", d: "Vous échangez avec une personne qui conçoit et construit des projets, pas avec un service commercial." },
  { t: "Un avis franc", d: "Si une solution du marché répond mieux à votre besoin, nous vous le dirons." },
];

const contactFaq = [
  { q: "Faut-il un cahier des charges pour vous contacter ?", a: "Non. Quelques lignes sur votre contexte, vos irritants et vos objectifs suffisent. Nous construisons le cahier des charges ensemble pendant le cadrage." },
  { q: "Combien coûte un premier échange ?", a: "Rien. Le premier échange et la proposition qui suit sont gratuits et sans engagement." },
  { q: "Travaillez-vous avec des entreprises partout en France ?", a: "Oui. Les ateliers peuvent se tenir dans vos locaux ou à distance, et le suivi de projet se fait en visioconférence avec des démonstrations régulières." },
  { q: "Pouvez-vous reprendre une application existante ?", a: "Oui, après un audit du code et de l’infrastructure. Nous vous disons ce qui peut être conservé, ce qui doit être refait, et dans quel ordre." },
  { q: "Que contient votre proposition ?", a: "Le périmètre découpé en lots, les hypothèses retenues, le planning, l’équipe et le budget, ainsi que les risques identifiés." },
];

/** Réassurance et FAQ sous le formulaire de contact */
export function ContactReassurance() {
  return (
    <>
      <JsonLd data={faqLd(contactFaq)} />
      <section className="border-t border-line bg-surface">
        <div className="container-x grid items-center gap-x-16 gap-y-12 py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <Label className="text-cobalt">Avant d’écrire</Label>
              <h2 className="text-[clamp(32px,4.2vw,52px)] leading-[1.04] font-medium tracking-[-0.045em]">Ce que nous vous garantissons.</h2>
            </div>
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {promises.map((p, i) => (
                <Reveal key={p.t} delay={i * 80} className="flex flex-col gap-2 border-t border-ink pt-5">
                  <span className="text-xl font-medium tracking-[-0.02em]">{p.t}</span>
                  <span className="text-[15px] leading-[1.6] text-muted">{p.d}</span>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-ink">
            <Photo name="tableReunion" sizes="(min-width: 1024px) 520px, 100vw" className="hx-parallax h-full w-full object-cover" />
          </Reveal>
        </div>
      </section>
      <Faq items={contactFaq} title="Avant de nous contacter" />
    </>
  );
}
