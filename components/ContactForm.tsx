"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { readAttribution } from "@/lib/attribution";
import {
  contactSteps,
  projectTypeBySlug,
  projectTypes,
  timelines,
  urgentTimelines,
  validateContact,
  type ContactErrors,
  type ContactPayload,
} from "@/lib/contact";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { BookingLink } from "./BookingLink";
import { ArrowRight } from "./Icons";
import { buttonClasses } from "./ui";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "h-12 w-full rounded-[var(--radius-field)] border bg-surface px-4 text-base text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-[#9a9a94] focus:border-cobalt focus:shadow-[0_0_0_3px_var(--color-cobalt-soft)] focus:outline-none";

const pillClass =
  "inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobalt";

const stepTitles = ["Votre projet", "Vos coordonnées"];

/** Formulaire pré-rempli depuis l'URL (/contact?type=<slug>). À placer dans un <Suspense>. */
export function ContactFormFromUrl() {
  const type = useSearchParams().get("type") ?? "";
  return <ContactForm key={type} initialType={projectTypeBySlug[type] ?? ""} />;
}

export function ContactForm({ initialType = "" }: { initialType?: string }) {
  const [values, setValues] = useState<ContactPayload>(() => ({
    name: "",
    email: "",
    company: "",
    projectType: initialType,
    timeline: "",
    message: "",
    consent: false,
    website: "",
  }));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const set = <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  /** Valide les champs d'une étape ; renvoie true si elle est complète. */
  function checkStep(index: number) {
    const all = validateContact(values);
    const stepErrors: ContactErrors = {};
    for (const key of contactSteps[index]) if (all[key]) stepErrors[key] = all[key];
    setErrors(stepErrors);
    const first = Object.keys(stepErrors)[0];
    if (first) document.getElementById(`contact-${first}`)?.focus();
    return !first;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 0) {
      if (checkStep(0)) {
        setStep(1);
        requestAnimationFrame(() => document.getElementById("contact-name")?.focus());
      }
      return;
    }
    if (!checkStep(1)) return;

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, attribution: readAttribution() }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        track("Lead contact", { type: values.projectType, echeance: values.timeline || "—" });
        setStatus("sent");
        return;
      }
      if (json.errors) {
        setErrors(json.errors);
        // Erreur sur un champ de la première étape : on y retourne.
        if (contactSteps[0].some((k) => json.errors[k])) setStep(0);
      }
      setServerError(json.error ?? "Vérifiez les champs signalés.");
      setStatus("error");
    } catch {
      setServerError("Connexion impossible. Réessayez dans un instant.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    const priority = urgentTimelines.includes(values.timeline);
    return (
      <div role="status" className="flex flex-col gap-6 border-t border-ink pt-8">
        <span className="label text-success">Demande envoyée</span>
        <p className="text-[32px] leading-tight font-medium tracking-[-0.03em]">
          Merci {values.name.split(" ")[0]}, nous revenons vers vous rapidement.
        </p>
        <p className="max-w-[560px] text-base leading-[1.55] text-muted">
          {site.bookingUrl
            ? priority
              ? "Pour aller plus vite, choisissez dès maintenant un créneau pour un premier échange de 30 minutes."
              : "Vous pouvez aussi réserver directement un premier échange de 30 minutes."
            : "Vous recevrez une réponse personnalisée à l’adresse indiquée."}
        </p>
        <div>
          <BookingLink variant={priority ? "primary" : "outline"} from="contact-merci" />
        </div>
      </div>
    );
  }

  const err = (key: keyof ContactPayload) =>
    errors[key] ? (
      <span id={`contact-${key}-error`} className="text-sm text-error">
        {errors[key]}
      </span>
    ) : null;
  const describedBy = (key: keyof ContactPayload) => (errors[key] ? `contact-${key}-error` : undefined);
  const border = (key: keyof ContactPayload) => (errors[key] ? "border-error" : "border-line");

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-8">
      {/* Progression */}
      <div className="flex flex-col gap-3">
        <div className="flex gap-2" aria-hidden="true">
          {stepTitles.map((_, i) => (
            <span key={i} className={`h-0.5 flex-1 ${i <= step ? "bg-cobalt" : "bg-line"}`} />
          ))}
        </div>
        <p className="label text-muted" aria-live="polite">
          Étape {step + 1} sur {stepTitles.length} — {stepTitles[step]}
        </p>
      </div>

      {step === 0 && (
        <>
          <fieldset className="flex flex-col gap-3">
            <legend id="contact-projectType-legend" className="mb-3 text-sm font-medium">
              Quel type de projet ?
            </legend>
            <div className="flex flex-wrap gap-2" aria-describedby={describedBy("projectType")}>
              {projectTypes.map((t, i) => (
                <label key={t} className="cursor-pointer">
                  <input
                    id={i === 0 ? "contact-projectType" : undefined}
                    type="radio"
                    name="projectType"
                    value={t}
                    checked={values.projectType === t}
                    onChange={() => set("projectType", t)}
                    className="peer sr-only"
                  />
                  <span className={pillClass}>{t}</span>
                </label>
              ))}
            </div>
            {err("projectType")}
          </fieldset>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-sm font-medium">
              Échéance souhaitée <span className="font-normal text-muted">(facultatif)</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {timelines.map((b) => (
                <label key={b} className="cursor-pointer">
                  <input
                    type="radio"
                    name="timeline"
                    value={b}
                    checked={values.timeline === b}
                    onChange={() => set("timeline", b)}
                    className="peer sr-only"
                  />
                  <span className={pillClass}>{b}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-message" className="text-sm font-medium">
              Décrivez votre projet
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder="Contexte, objectifs, échéances, outils existants…"
              aria-invalid={!!errors.message}
              aria-describedby={describedBy("message")}
              className={`${fieldClass} ${border("message")} h-auto py-3 leading-[1.55]`}
            />
            {err("message")}
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className="text-sm font-medium">
                Nom
              </label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={describedBy("name")}
                className={`${fieldClass} ${border("name")}`}
              />
              {err("name")}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className="text-sm font-medium">
                E-mail professionnel
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={describedBy("email")}
                className={`${fieldClass} ${border("email")}`}
              />
              {err("email")}
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="contact-company" className="text-sm font-medium">
                Entreprise <span className="font-normal text-muted">(facultatif)</span>
              </label>
              <input
                id="contact-company"
                name="company"
                autoComplete="organization"
                value={values.company}
                onChange={(e) => set("company", e.target.value)}
                aria-invalid={!!errors.company}
                aria-describedby={describedBy("company")}
                className={`${fieldClass} ${border("company")}`}
              />
              {err("company")}
            </div>
          </div>

          {/* Champ piège anti-spam, invisible pour les humains */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Site web</label>
            <input
              id="contact-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => set("website", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-consent" className="flex cursor-pointer items-start gap-3 text-sm leading-[1.55] text-muted">
              <input
                id="contact-consent"
                name="consent"
                type="checkbox"
                checked={values.consent}
                onChange={(e) => set("consent", e.target.checked)}
                aria-invalid={!!errors.consent}
                aria-describedby={describedBy("consent")}
                className="mt-0.5 size-5 shrink-0 accent-cobalt"
              />
              <span>
                J’accepte que mes données soient utilisées pour répondre à ma demande, conformément à la{" "}
                <Link href="/confidentialite" className="text-ink underline underline-offset-2">
                  politique de confidentialité
                </Link>
                .
              </span>
            </label>
            {err("consent")}
          </div>
        </>
      )}

      {status === "error" && serverError && (
        <p role="alert" className="text-sm text-error">
          {serverError}{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-2">
            {site.email}
          </a>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        {step === 1 && (
          <button
            type="button"
            onClick={() => {
              setErrors({});
              setStep(0);
            }}
            className={buttonClasses("outline", "lg")}
          >
            Retour
          </button>
        )}
        <button type="submit" disabled={status === "sending"} className={`${buttonClasses("primary", "lg")} disabled:opacity-60`}>
          {step === 0 ? "Continuer" : status === "sending" ? "Envoi…" : "Envoyer ma demande"}
          <ArrowRight />
        </button>
      </div>
    </form>
  );
}
