import type { PhotoKey } from "@/lib/photos";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Label } from "./ui";

const moments: { photo: PhotoKey; step: string; title: string; text: string; className: string }[] = [
  {
    photo: "atelier",
    step: "Semaine 1",
    title: "Ateliers avec ceux qui feront l’outil au quotidien",
    text: "Nous partons du terrain : processus réels, irritants, exceptions. Les décisions se prennent avec les utilisateurs, pas à leur place.",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    photo: "maquettes",
    step: "Avant le code",
    title: "Des maquettes cliquables",
    text: "Vos équipes testent les écrans avant qu’une ligne soit écrite.",
    className: "",
  },
  {
    photo: "demo",
    step: "Toutes les deux semaines",
    title: "Une démo, pas un rapport",
    text: "Vous voyez le produit avancer et vous réorientez si besoin.",
    className: "",
  },
  {
    photo: "binome",
    step: "En continu",
    title: "Relecture et tests systématiques",
    text: "Chaque modification est relue par un second développeur et testée automatiquement.",
    className: "",
  },
  {
    photo: "reussite",
    step: "Mise en service",
    title: "Formation et accompagnement",
    text: "Nous restons aux côtés des équipes pendant la prise en main.",
    className: "",
  },
];

/** Mosaïque photo « Comment ça se passe » : la méthode racontée en images (photos d'illustration). */
export function Coulisses() {
  return (
    <section aria-labelledby="coulisses-titre" className="container-x flex flex-col gap-12 pb-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <div className="flex max-w-[760px] flex-col gap-6">
          <Label className="text-cobalt">Comment ça se passe</Label>
          <h2 id="coulisses-titre" className="text-[clamp(32px,4.6vw,60px)] leading-[1.03] font-medium tracking-[-0.045em]">
            Un projet mené avec vos équipes, pas dans leur dos.
          </h2>
        </div>
      </Reveal>
      <ul className="grid auto-rows-[260px] gap-4 md:grid-cols-4 md:auto-rows-[240px]">
        {moments.map((m, i) => (
          <Reveal
            as="li"
            key={m.title}
            delay={(i % 3) * 90}
            className={`group relative overflow-hidden rounded-[var(--radius-card)] bg-ink ${m.className}`}
          >
            <div className="absolute inset-0 overflow-hidden">
              <Photo
                name={m.photo}
                sizes={i === 0 ? "(min-width: 768px) 640px, 100vw" : "(min-width: 768px) 320px, 100vw"}
                className="hx-parallax h-full w-full object-cover opacity-80 transition-[opacity,scale] duration-700 group-hover:scale-[1.04] group-hover:opacity-60"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="relative flex h-full flex-col justify-end gap-2 p-5 text-paper md:p-6">
              <span className="label text-cobalt-light">{m.step}</span>
              <span className={`font-medium tracking-[-0.02em] ${i === 0 ? "text-[clamp(22px,2.6vw,34px)] leading-[1.1]" : "text-xl leading-[1.2]"}`}>
                {m.title}
              </span>
              <span className="max-w-[460px] text-[15px] leading-[1.5] text-paper/75">{m.text}</span>
            </div>
          </Reveal>
        ))}
      </ul>
      <p className="text-xs text-muted">Photos d’illustration.</p>
    </section>
  );
}
