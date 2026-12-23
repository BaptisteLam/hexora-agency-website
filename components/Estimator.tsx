"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { readAttribution } from "@/lib/attribution";
import {
  assessProject,
  defaultSelections,
  designLevels,
  integrationCounts,
  migrations,
  modules,
  projectKinds,
  userScales,
  type EstimatorSelections,
} from "@/lib/estimator";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { BookingLink } from "./BookingLink";
import { ArrowRight } from "./Icons";
import { buttonClasses } from "./ui";

const pill =
  "inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 py-2 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobalt";

const darkField =
  "h-12 w-full rounded-[var(--radius-field)] border border-line-dark bg-[#16161a] px-4 text-base text-paper placeholder:text-muted-dark focus:border-cobalt-light focus:outline-none";

function Question({ n, title, hint, children }: { n: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4 border-t border-line pt-8 first:border-ink">
      <legend className="contents">
        <span className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-cobalt">{n}</span>
          <span className="text-2xl font-medium tracking-[-0.02em]">{title}</span>
        </span>
      </legend>
      {hint && <p className="-mt-1 text-sm text-muted">{hint}</p>}
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Choice({
  name,
  type = "radio",
  checked,
  onChange,
  children,
}: {
  name: string;
  type?: "radio" | "checkbox";
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <label className="cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className={pill}>{children}</span>
    </label>
  );
}

export function Estimator() {
  const [sel, setSel] = useState<EstimatorSelections>(defaultSelections);
  const [formOpen, setFormOpen] = useState(false);
  const [contact, setContact] = useState({ name: "", email: "", company: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const estimate = assessProject(sel);
  const pick = <K extends keyof EstimatorSelections>(key: K, value: EstimatorSelections[K]) =>
    setSel((s) => ({ ...s, [key]: value }));
  const toggleModule = (id: string) =>
    setSel((s) => ({ ...s, modules: s.modules.includes(id) ? s.modules.filter((m) => m !== id) : [...s.modules, id] }));

  function openForm() {
    if (!estimate) return;
    track("Estimation calculée", { projet: sel.kind, niveau: estimate.level });
    setFormOpen(true);
    requestAnimationFrame(() => document.getElementById("est-name")?.focus());
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...contact, selections: sel, attribution: readAttribution() }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        track("Lead estimateur", { projet: sel.kind });
        setStatus("sent");
        return;
      }
      setErrors(json.errors ?? {});
      setServerError(json.error ?? "Vérifiez les champs signalés.");
      setStatus("error");
    } catch {
      setServerError("Connexion impossible. Réessayez dans un instant.");
      setStatus("error");
    }
  }

  const fieldErr = (k: string) =>
    errors[k] ? (
      <span id={`est-${k}-error`} className="text-sm text-[#ff8a80]">
        {errors[k]}
      </span>
    ) : null;

  return (
    <div className="flex flex-wrap items-start gap-x-16 gap-y-12">
      {/* Questions */}
      <div className="flex min-w-0 flex-[3_1_560px] flex-col gap-12">
        <Question n="01" title="Quel type de projet ?">
          {projectKinds.map((k) => (
            <Choice key={k.id} name="kind" checked={sel.kind === k.id} onChange={() => pick("kind", k.id)}>
              {k.label}
            </Choice>
          ))}
        </Question>
        <Question n="02" title="Combien d’utilisateurs ?">
          {userScales.map((u) => (
            <Choice key={u.id} name="users" checked={sel.users === u.id} onChange={() => pick("users", u.id)}>
              {u.label}
            </Choice>
          ))}
        </Question>
        <Question n="03" title="Quelles fonctionnalités ?" hint="Plusieurs choix possibles.">
          {modules.map((m) => (
            <Choice
              key={m.id}
              name="modules"
              type="checkbox"
              checked={sel.modules.includes(m.id)}
              onChange={() => toggleModule(m.id)}
            >
              {m.label}
            </Choice>
          ))}
        </Question>
        <Question n="04" title="Combien d’outils à connecter ?" hint="ERP, CRM, comptabilité, e-commerce, messagerie…">
          {integrationCounts.map((i) => (
            <Choice
              key={i.id}
              name="integrations"
              checked={sel.integrations === i.id}
              onChange={() => pick("integrations", i.id)}
            >
              {i.label}
            </Choice>
          ))}
        </Question>
        <Question n="05" title="Faut-il reprendre des données existantes ?">
          {migrations.map((m) => (
            <Choice key={m.id} name="migration" checked={sel.migration === m.id} onChange={() => pick("migration", m.id)}>
              {m.label}
            </Choice>
          ))}
        </Question>
        <Question n="06" title="Quel niveau de design ?">
          {designLevels.map((d) => (
            <Choice key={d.id} name="design" checked={sel.design === d.id} onChange={() => pick("design", d.id)}>
              {d.label}
            </Choice>
          ))}
        </Question>
      </div>

      {/* Résultat */}
      <aside
        id="diagnostic"
        aria-live="polite"
        className="flex w-full flex-[2_1_360px] flex-col gap-8 rounded-[var(--radius-card)] bg-ink p-8 text-paper lg:sticky lg:top-24"
      >
        <span className="label text-cobalt-light">Votre diagnostic</span>
        {estimate ? (
          <>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-muted-dark">Niveau de complexité</span>
              <span className="text-[clamp(40px,5vw,56px)] leading-none font-medium tracking-[-0.045em]">{estimate.level}</span>
              <span className="text-sm leading-[1.55] text-muted-dark">{estimate.levelText}</span>
            </div>
            <dl className="grid grid-cols-1 gap-4 border-t border-line-dark pt-6 text-sm">
              <div className="flex flex-col gap-1">
                <dt className="label text-muted-dark">Durée indicative</dt>
                <dd className="text-xl tracking-[-0.02em]">
                  {estimate.weeksLow} à {estimate.weeksHigh} semaines
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="label text-muted-dark">Approche recommandée</dt>
                <dd className="leading-[1.55]">{estimate.approach}</dd>
              </div>
            </dl>

            {status === "sent" ? (
              <div role="status" className="flex flex-col gap-4 border-t border-line-dark pt-6">
                <span className="text-xl font-medium tracking-[-0.02em]">Merci, votre diagnostic nous est parvenu.</span>
                <span className="text-sm leading-[1.55] text-muted-dark">
                  Un expert revient vers vous avec un plan de projet détaillé.
                </span>
                <BookingLink variant="primary" from="estimateur-merci" />
              </div>
            ) : formOpen ? (
              <form noValidate onSubmit={submit} className="flex flex-col gap-4 border-t border-line-dark pt-6">
                <p className="text-base font-medium">Recevez un plan de projet détaillé par un expert</p>
                <div className="flex flex-col gap-2">
                  <label htmlFor="est-name" className="text-sm">
                    Nom
                  </label>
                  <input
                    id="est-name"
                    autoComplete="name"
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "est-name-error" : undefined}
                    className={darkField}
                  />
                  {fieldErr("name")}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="est-email" className="text-sm">
                    E-mail professionnel
                  </label>
                  <input
                    id="est-email"
                    type="email"
                    autoComplete="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "est-email-error" : undefined}
                    className={darkField}
                  />
                  {fieldErr("email")}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="est-company" className="text-sm">
                    Entreprise <span className="text-muted-dark">(facultatif)</span>
                  </label>
                  <input
                    id="est-company"
                    autoComplete="organization"
                    value={contact.company}
                    onChange={(e) => setContact({ ...contact, company: e.target.value })}
                    className={darkField}
                  />
                </div>
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="est-website">Site web</label>
                  <input
                    id="est-website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={contact.website}
                    onChange={(e) => setContact({ ...contact, website: e.target.value })}
                  />
                </div>
                <label htmlFor="est-consent" className="flex cursor-pointer items-start gap-3 text-sm leading-[1.55] text-muted-dark">
                  <input
                    id="est-consent"
                    type="checkbox"
                    checked={contact.consent}
                    onChange={(e) => setContact({ ...contact, consent: e.target.checked })}
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? "est-consent-error" : undefined}
                    className="mt-0.5 size-5 shrink-0 accent-cobalt"
                  />
                  <span>
                    J’accepte d’être recontacté au sujet de mon projet (
                    <Link href="/confidentialite" className="text-paper underline underline-offset-2">
                      confidentialité
                    </Link>
                    ).
                  </span>
                </label>
                {fieldErr("consent")}
                {status === "error" && serverError && (
                  <p role="alert" className="text-sm text-[#ff8a80]">
                    {serverError}{" "}
                    <a href={`mailto:${site.email}`} className="underline underline-offset-2">
                      {site.email}
                    </a>
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`${buttonClasses("primary", "lg")} disabled:opacity-60`}
                >
                  {status === "sending" ? "Envoi…" : "Recevoir mon plan de projet"}
                  <ArrowRight />
                </button>
              </form>
            ) : (
              <button type="button" onClick={openForm} className={buttonClasses("primary", "lg")}>
                Faire valider par un expert
                <ArrowRight />
              </button>
            )}
          </>
        ) : (
          <p className="text-xl leading-snug tracking-[-0.02em] text-muted-dark">
            Choisissez un type de projet pour obtenir votre diagnostic.
          </p>
        )}
      </aside>
      {/* Récapitulatif fixe sur mobile : le résultat est visible pendant qu'on répond */}
      {estimate && status !== "sent" && (
        <a
          href="#diagnostic"
          className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between gap-4 rounded-[var(--radius-card)] bg-ink px-5 py-4 text-paper shadow-[0_10px_30px_rgba(10,10,11,0.25)] lg:hidden"
        >
          <span className="flex flex-col">
            <span className="label text-cobalt-light">Votre diagnostic</span>
            <span className="text-lg font-medium tracking-[-0.02em]">
              {estimate.level} · {estimate.weeksLow} à {estimate.weeksHigh} sem.
            </span>
          </span>
          <span className="text-sm text-muted-dark">Voir ↓</span>
        </a>
      )}
    </div>
  );
}
