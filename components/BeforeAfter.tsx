"use client";

import { useState } from "react";
import { screens } from "@/lib/screens";
import { Reveal } from "./Reveal";
import { ScreenImage } from "./ScreenImage";
import { Label } from "./ui";

/** Tableur « avant » : faux classeur partagé, volontairement chargé. */
const rows = [
  ["Client", "Contact", "Statut", "Montant", "Relance", "Commentaire"],
  ["Durand SA", "M. Durand", "EN COURS ??", "12 400", "15/03", "voir mail de Paul"],
  ["Ets Martin", "—", "gagné", "#REF!", "", "NE PAS TOUCHER"],
  ["Batiplus", "S. Leroy", "Relancé", "8 900", "02/04 ?", "doublon ligne 48"],
  ["Durand SA", "M Durand", "perdu", "12400", "", "ancienne version"],
  ["Nordelec", "?", "devis envoyé", "31 000", "en retard", "qui gère ?"],
  ["Ets Martin", "A. Petit", "Gagné", "4 250", "", "facturé ? à vérifier"],
  ["Logitrans", "C. Morel", "en attente", "#N/A", "10/04", ""],
  ["Batiplus", "", "Relance", "8900", "", "cf. onglet 3"],
  ["Hôtel du Parc", "J. Roux", "RDV ?", "15 600", "hier", "devis V2 ou V3 ?"],
  ["Nordelec", "P. Simon", "Devis envoyé", "31000", "", "doublon ?"],
  ["Garage Fontaine", "—", "gagné", "#DIV/0!", "", "montant à reprendre"],
  ["Sofilog", "M. Blanc", "à relancer", "22 300", "en retard", "voir avec compta"],
  ["Durand S.A.", "", "EN COURS", "", "", "3e fiche Durand ??"],
  ["Logitrans", "C Morel", "perdu ?", "7 800", "", "NE PAS SUPPRIMER"],
  ["Mécanique Duval", "R. Henry", "négo", "48 000", "12/04", "cf. mail du 3"],
  ["Cartonnerie Blanc", "?", "signé", "9 450", "", "facturé ? à vérifier"],
  ["Ets Martin", "A Petit", "Gagné", "4250", "", "ligne en double"],
];

function Spreadsheet() {
  return (
    <div className="flex h-full w-full flex-col bg-[#fbfbf9] font-mono text-[9px] text-[#3f3f3b] sm:text-[11px] md:text-xs">
      <div className="flex items-center gap-2 border-b border-[#d8d8d2] bg-[#efefe9] px-3 py-2">
        <span className="size-2 rounded-full bg-[#d0d0c8]" />
        <span className="size-2 rounded-full bg-[#d0d0c8]" />
        <span className="size-2 rounded-full bg-[#d0d0c8]" />
        <span className="ml-2 truncate">SUIVI_COMMERCIAL_V7_final_DEF(2).xlsx — modifié par 4 personnes</span>
      </div>
      <div className="grid flex-1 grid-cols-[1.2fr_1fr_1fr_0.8fr_0.8fr_1.6fr] content-start overflow-hidden">
        {rows.flatMap((r, i) =>
          r.map((c, j) => {
            const err = c.startsWith("#");
            const warn = /\?|NE PAS|doublon|retard/.test(c);
            return (
              <span
                key={`${i}-${j}`}
                className={`truncate border-r border-b border-[#e2e2dc] px-2 py-1.5 sm:py-2 ${i === 0 ? "bg-[#efefe9] font-semibold" : ""} ${
                  err ? "bg-[#fde8e6] text-error" : warn ? "bg-[#fff6d6]" : ""
                }`}
              >
                {c}
              </span>
            );
          }),
        )}
      </div>
      <div className="flex gap-1 border-t border-[#d8d8d2] bg-[#efefe9] px-3 py-1.5">
        {["Feuil1", "Copie de Feuil1", "NE PAS SUPPR", "export_compta"].map((t, i) => (
          <span key={t} className={`truncate rounded-sm px-2 py-0.5 ${i === 1 ? "bg-white" : ""}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Comparaison avant / après : du tableur partagé au CRM sur mesure. Curseur déplaçable au doigt, à la souris et au clavier. */
export function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section aria-labelledby="avant-apres-titre" className="container-x flex flex-col gap-12 pb-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <div className="flex max-w-[760px] flex-col gap-6">
          <Label className="text-cobalt">Avant / après</Label>
          <h2 id="avant-apres-titre" className="text-[clamp(32px,4.6vw,60px)] leading-[1.03] font-medium tracking-[-0.045em]">
            Du tableur partagé à l’outil que tout le monde utilise.
          </h2>
        </div>
        <p className="max-w-[400px] text-base leading-[1.6] text-muted">
          Faites glisser le curseur. À gauche, le quotidien de beaucoup d’équipes commerciales. À droite, la même activité
          dans un CRM conçu autour de leur façon de vendre.
        </p>
      </Reveal>

      <Reveal>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded sm:aspect-[16/10]-[var(--radius-card)] border border-line bg-paper select-none">
          <ScreenImage screen={screens.crm} sizes="(min-width: 1280px) 1232px, 100vw" className="absolute inset-0 h-full w-full object-cover object-left-top" />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden="true">
            <Spreadsheet />
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-cobalt" style={{ left: `${pos}%` }}>
            <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cobalt text-white shadow-[0_6px_24px_rgba(58,58,255,0.4)]">
              ⇆
            </span>
          </div>

          <span className="label pointer-events-none absolute top-4 left-4 rounded-full bg-ink px-3 py-1.5 text-paper">Avant</span>
          <span className="label pointer-events-none absolute top-4 right-4 rounded-full bg-cobalt px-3 py-1.5 text-white">Après</span>

          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Comparer avant et après"
            className="hx-range absolute inset-0 h-full w-full opacity-0"
          />
        </div>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-3">
        {[
          { t: "Une seule version", d: "Fini les fichiers « V7_final_DEF » : tout le monde travaille sur les mêmes données, à jour." },
          { t: "Des règles, pas des consignes", d: "Champs obligatoires, contrôles de saisie et droits par profil remplacent les « NE PAS TOUCHER »." },
          { t: "L’historique en plus", d: "Qui a modifié quoi, quand : chaque action est tracée, chaque relance est planifiée." },
        ].map((b, i) => (
          <Reveal key={b.t} delay={i * 90} className="flex flex-col gap-3 border-t border-ink pt-6">
            <span className="font-mono text-xs text-cobalt">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-[22px] font-medium tracking-[-0.02em]">{b.t}</span>
            <span className="text-base leading-[1.55] text-muted">{b.d}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
