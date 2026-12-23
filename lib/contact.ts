export const projectTypes = [
  "Application web",
  "Produit SaaS",
  "Intranet / extranet",
  "CRM",
  "ERP / back-office",
  "Intégrations & API",
  "Autre",
] as const;

/** Échéance souhaitée : qualifie le lead sans parler de prix */
export const timelines = ["Dès que possible", "Dans les 3 mois", "Dans les 6 mois", "En réflexion"] as const;

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  timeline: string;
  message: string;
  consent: boolean;
  /** Champ piège anti-spam, doit rester vide */
  website?: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(input: Partial<ContactPayload>): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const message = input.message?.trim() ?? "";

  if (name.length < 2) errors.name = "Indiquez votre nom.";
  else if (name.length > 120) errors.name = "Nom trop long.";
  if (!EMAIL_RE.test(email) || email.length > 200) errors.email = "Indiquez une adresse e-mail valide.";
  if ((input.company?.length ?? 0) > 160) errors.company = "Nom d’entreprise trop long.";
  if (!projectTypes.includes(input.projectType as (typeof projectTypes)[number]))
    errors.projectType = "Choisissez un type de projet.";
  if (input.timeline && !timelines.includes(input.timeline as (typeof timelines)[number])) errors.timeline = "Échéance invalide.";
  if (message.length < 20) errors.message = "Décrivez votre projet en quelques phrases (20 caractères minimum).";
  else if (message.length > 5000) errors.message = "Message trop long (5 000 caractères maximum).";
  if (input.consent !== true) errors.consent = "Votre accord est nécessaire pour que nous puissions vous répondre.";

  return errors;
}

/** Type de projet pré-sélectionné depuis une page service (/contact?type=<slug>) */
export const projectTypeBySlug: Record<string, (typeof projectTypes)[number]> = {
  "applications-web": "Application web",
  saas: "Produit SaaS",
  "intranet-extranet": "Intranet / extranet",
  crm: "CRM",
  erp: "ERP / back-office",
  "integrations-api": "Intégrations & API",
};

/** Champs validés à chaque étape du formulaire */
export const contactSteps: (keyof ContactPayload)[][] = [
  ["projectType", "timeline", "message"],
  ["name", "email", "company", "consent"],
];

/** Projets urgents : on met la prise de rendez-vous en avant */
export const urgentTimelines: string[] = ["Dès que possible", "Dans les 3 mois"];
