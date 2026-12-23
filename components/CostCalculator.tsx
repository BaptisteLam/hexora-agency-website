"use client";

import Link from "next/link";
import { useId, useState, type CSSProperties } from "react";
import { Reveal } from "./Reveal";
import { Label } from "./ui";

const WEEKS = 45;

const fmt = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
};

function Slider({ label, value, min, max, step, unit, onChange }: SliderProps) {
  const id = useId();
  const p = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-base leading-[1.4]">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm whitespace-nowrap text-cobalt">
          {fmt.format(value)} {unit}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="hx-slider"
        style={{ "--p": `${p}%` } as CSSProperties}
      />
    </div>
  );
}

/**
 * Calculateur du coût des ressaisies et tâches manuelles.
 * Les chiffres sont ceux saisis par le visiteur : aucune statistique n'est inventée.
 */
export function CostCalculator() {
  const [people, setPeople] = useState(15);
  const [hours, setHours] = useState(3);
  const [rate, setRate] = useState(45);

  const yearlyHours = people * hours * WEEKS;
  const yearlyCost = yearlyHours * rate;
  const fte = yearlyHours / 1607;

  return (
    <section aria-labelledby="cout-titre" className="container-x flex flex-col gap-12 py-28 md:py-32">
      <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <div className="flex max-w-[760px] flex-col gap-6">
          <Label className="text-cobalt">Calculateur</Label>
          <h2 id="cout-titre" className="text-[clamp(32px,4.6vw,60px)] leading-[1.03] font-medium tracking-[-0.045em]">
            Combien vous coûtent vos tâches manuelles&nbsp;?
          </h2>
        </div>
        <p className="max-w-[400px] text-base leading-[1.6] text-muted">
          Ressaisies, copier-coller entre outils, relances, consolidation de tableurs : ajustez les curseurs à votre
          réalité. Le calcul se fait dans votre navigateur, rien n’est enregistré.
        </p>
      </Reveal>

      <Reveal className="grid overflow-hidden rounded-[var(--radius-card)] border border-line lg:grid-cols-2">
        <div className="flex flex-col gap-9 bg-surface p-6 md:p-10">
          <Slider label="Personnes concernées" value={people} min={1} max={200} step={1} unit="pers." onChange={setPeople} />
          <Slider
            label="Temps perdu par personne et par semaine"
            value={hours}
            min={0.5}
            max={15}
            step={0.5}
            unit="h"
            onChange={setHours}
          />
          <Slider label="Coût horaire chargé moyen" value={rate} min={20} max={120} step={1} unit="€" onChange={setRate} />
          <p className="text-sm leading-[1.55] text-muted">
            Hypothèse : {WEEKS} semaines travaillées par an et 1 607 heures par équivalent temps plein (durée légale annuelle
            en France).
          </p>
        </div>

        <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-ink p-6 text-paper md:p-10">
          <div aria-hidden="true" className="hx-dotgrid-dark absolute inset-0 opacity-60" />
          <div className="relative flex flex-col gap-2">
            <span className="label text-cobalt-light">Coût annuel estimé</span>
            <span className="text-[clamp(44px,6.5vw,88px)] leading-none font-medium tracking-[-0.05em] tabular-nums">
              {fmt.format(yearlyCost)}&nbsp;€
            </span>
            <span className="text-base text-muted-dark">chaque année, sans compter les erreurs de saisie.</span>
          </div>

          <dl className="relative grid grid-cols-2 gap-6 border-t border-line-dark pt-6">
            <div className="flex flex-col gap-1">
              <dt className="label text-muted-dark">Heures par an</dt>
              <dd className="text-3xl font-medium tracking-[-0.03em] tabular-nums">{fmt.format(yearlyHours)}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="label text-muted-dark">Soit l’équivalent de</dt>
              <dd className="text-3xl font-medium tracking-[-0.03em] tabular-nums">
                {fte.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} ETP
              </dd>
            </div>
          </dl>

          <div className="relative flex flex-col gap-4">
            <p className="text-base leading-[1.6] text-muted-dark">
              C’est le budget que vos équipes consacrent à des tâches qu’une application bien pensée peut automatiser. Une
              partie de ce temps peut être réinvestie dans votre cœur de métier.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/estimation"
                className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-field)] bg-cobalt px-6 font-medium text-white transition-colors hover:bg-cobalt-ink"
              >
                Évaluer le projet qui supprime ce coût →
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
