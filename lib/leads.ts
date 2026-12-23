import "server-only";
import type { Attribution } from "./attribution";
import { site } from "./site";

export type Lead = {
  source: "contact" | "estimateur" | "ressource";
  name: string;
  email: string;
  company?: string;
  projectType?: string;
  /** Estimation interne (estimateur), jamais affichée sur le site */
  budget?: string;
  timeline?: string;
  message?: string;
  /** Résumé lisible de l'estimation (estimateur uniquement) */
  estimate?: { summary: string[]; low: number; high: number };
  attribution: Attribution;
};

const ATTRIBUTION_KEYS: (keyof Attribution)[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "referrer",
  "landing_page",
  "first_seen",
];

/** Ne garde que les clés connues, en chaînes courtes : la donnée vient du navigateur. */
export function sanitizeAttribution(input: unknown): Attribution {
  const out: Attribution = {};
  if (!input || typeof input !== "object") return out;
  for (const k of ATTRIBUTION_KEYS) {
    const v = (input as Record<string, unknown>)[k];
    if (typeof v === "string" && v.trim()) out[k] = v.trim().slice(0, 300);
  }
  return out;
}

const SOURCE_LABELS: Record<Lead["source"], string> = {
  contact: "Formulaire de contact",
  estimateur: "Diagnostic de projet",
  ressource: "Téléchargement de ressource",
};

/**
 * Formspree par défaut en production ; FORMSPREE_ENDPOINT le remplace (y compris en développement),
 * « off » le désactive.
 */
export const DEFAULT_FORMSPREE_ENDPOINT = "https://formspree.io/f/xzedayln";

function leadToText(lead: Lead) {
  const lines = [
    `Source : ${SOURCE_LABELS[lead.source]}`,
    `Nom : ${lead.name}`,
    `E-mail : ${lead.email}`,
    `Entreprise : ${lead.company || "—"}`,
    `Type de projet : ${lead.projectType || "—"}`,
    `Échéance : ${lead.timeline || "—"}`,
    ...(lead.budget ? [`Estimation interne : ${lead.budget}`] : []),
  ];
  if (lead.estimate) {
    lines.push("", "Estimation :", ...lead.estimate.summary.map((s) => `  · ${s}`));
  }
  if (lead.message) lines.push("", lead.message);
  const attr = Object.entries(lead.attribution);
  if (attr.length) lines.push("", "Provenance :", ...attr.map(([k, v]) => `  ${k} : ${v}`));
  return lines.join("\n");
}

async function sendEmail(lead: Lead, apiKey: string, to: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "site@hexora.agency",
      to: [to],
      reply_to: lead.email,
      subject: leadSubject(lead),
      text: leadToText(lead),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

async function sendWebhook(lead: Lead, url: string) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, text: leadToText(lead), received_at: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
}

/** Objet de l'e-mail selon le formulaire d'origine. */
export function leadSubject(lead: Lead) {
  const who = lead.company ? `${lead.name} (${lead.company})` : lead.name;
  switch (lead.source) {
    case "contact":
      return `Nouvelle demande de projet — ${lead.projectType || "Projet"} — ${who}`;
    case "estimateur":
      return `Diagnostic de projet — ${lead.projectType || "Projet"} — ${who}`;
    case "ressource":
      return `Téléchargement du cahier des charges — ${who}`;
  }
}

/** Champs envoyés à Formspree : libellés lisibles, uniquement ceux remplis pour ce formulaire. */
export function formspreePayload(lead: Lead): Record<string, string> {
  const fields: [string, string | undefined][] = [
    ["Formulaire", SOURCE_LABELS[lead.source]],
    ["Nom", lead.name],
    ["Entreprise", lead.company],
    ["Type de projet", lead.projectType],
    ["Échéance", lead.timeline],
    ["Message", lead.message],
    ["Estimation interne", lead.budget],
    ["Détail du diagnostic", lead.estimate?.summary.join("\n")],
    ["Provenance", Object.entries(lead.attribution).map(([k, v]) => `${k} : ${v}`).join("\n") || undefined],
  ];
  const out: Record<string, string> = {
    _subject: leadSubject(lead),
    // « email » est utilisé par Formspree comme adresse de réponse
    email: lead.email,
  };
  for (const [k, v] of fields) if (v && v.trim()) out[k] = v;
  return out;
}

async function sendFormspree(lead: Lead, endpoint: string) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json", Referer: site.url },
    body: JSON.stringify(formspreePayload(lead)),
  });
  if (!res.ok) throw new Error(`Formspree ${res.status}: ${await res.text()}`);
}

export type DeliveryResult = { ok: true } | { ok: false; reason: "not_configured" | "failed" };

/**
 * Transmet un lead à tous les canaux configurés (Formspree, e-mail Resend, webhook CRM).
 * Réussite dès qu'un canal a reçu le lead. Sans aucun canal : journalisé en développement,
 * refusé en production pour ne jamais perdre une demande en silence.
 */
export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const webhook = process.env.LEAD_WEBHOOK_URL;
  const formspree =
    process.env.FORMSPREE_ENDPOINT ?? (process.env.NODE_ENV === "production" ? DEFAULT_FORMSPREE_ENDPOINT : "");

  const channels: Promise<void>[] = [];
  if (formspree && formspree !== "off") channels.push(sendFormspree(lead, formspree));
  if (apiKey && to) channels.push(sendEmail(lead, apiKey, to));
  if (webhook) channels.push(sendWebhook(lead, webhook));

  if (channels.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[lead] Aucun canal configuré — lead reçu :\n" + leadToText(lead));
      return { ok: true };
    }
    console.error("[lead] Aucun canal configuré (FORMSPREE_ENDPOINT, RESEND_API_KEY + CONTACT_TO_EMAIL ou LEAD_WEBHOOK_URL).");
    return { ok: false, reason: "not_configured" };
  }

  const results = await Promise.allSettled(channels);
  for (const r of results) {
    if (r.status === "rejected") console.error("[lead] Échec d'un canal :", r.reason);
  }
  return results.some((r) => r.status === "fulfilled") ? { ok: true } : { ok: false, reason: "failed" };
}
