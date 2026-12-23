"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { readAttribution } from "@/lib/attribution";
import { track } from "@/lib/track";
import { ArrowRight } from "./Icons";
import { buttonClasses } from "./ui";

const field =
  "h-12 w-full rounded-[var(--radius-field)] border border-line-dark bg-[#16161a] px-4 text-base text-paper placeholder:text-muted-dark focus:border-cobalt-light focus:outline-none";

/** Téléchargement d'une ressource en échange de coordonnées. */
export function ResourceGate({ resource, label }: { resource: string; label: string }) {
  const [v, setV] = useState({ name: "", email: "", company: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [file, setFile] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/resource", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, resource, attribution: readAttribution() }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        track("Lead ressource", { ressource: resource });
        setFile(json.file);
        setStatus("done");
        return;
      }
      setErrors(json.errors ?? {});
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="flex flex-col gap-4">
        <p className="text-xl font-medium tracking-[-0.02em]">C’est prêt. Bonne rédaction !</p>
        <a href={file} download className={buttonClasses("primary", "lg")}>
          Télécharger le modèle
          <ArrowRight />
        </a>
        <p className="text-sm text-muted-dark">
          Une fois rempli, envoyez-le-nous :{" "}
          <Link href="/contact" className="text-paper underline underline-offset-2">
            nous vous faisons un retour gratuit
          </Link>
          .
        </p>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <span id={`res-${k}-error`} className="text-sm text-[#ff8a80]">
        {errors[k]}
      </span>
    ) : null;

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <p className="text-base font-medium">{label}</p>
      <div className="flex flex-col gap-2">
        <label htmlFor="res-name" className="text-sm">
          Nom
        </label>
        <input id="res-name" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!errors.name} aria-describedby={errors.name ? "res-name-error" : undefined} className={field} />
        {err("name")}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="res-email" className="text-sm">
          E-mail professionnel
        </label>
        <input id="res-email" type="email" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!errors.email} aria-describedby={errors.email ? "res-email-error" : undefined} className={field} />
        {err("email")}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="res-company" className="text-sm">
          Entreprise <span className="text-muted-dark">(facultatif)</span>
        </label>
        <input id="res-company" autoComplete="organization" value={v.company} onChange={(e) => setV({ ...v, company: e.target.value })} className={field} />
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="res-website">Site web</label>
        <input id="res-website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => setV({ ...v, website: e.target.value })} />
      </div>
      <label htmlFor="res-consent" className="flex cursor-pointer items-start gap-3 text-sm leading-[1.55] text-muted-dark">
        <input id="res-consent" type="checkbox" checked={v.consent} onChange={(e) => setV({ ...v, consent: e.target.checked })} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "res-consent-error" : undefined} className="mt-0.5 size-5 shrink-0 accent-cobalt" />
        <span>
          J’accepte d’être recontacté au sujet de mon projet (
          <Link href="/confidentialite" className="text-paper underline underline-offset-2">
            confidentialité
          </Link>
          ).
        </span>
      </label>
      {err("consent")}
      {status === "error" && Object.keys(errors).length === 0 && (
        <p role="alert" className="text-sm text-[#ff8a80]">
          Une erreur est survenue. Réessayez dans un instant.
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className={`${buttonClasses("primary", "lg")} disabled:opacity-60`}>
        {status === "sending" ? "Envoi…" : "Recevoir le modèle"}
        <ArrowRight />
      </button>
    </form>
  );
}
