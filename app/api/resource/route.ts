import { NextResponse } from "next/server";
import { EMAIL_RE } from "@/lib/contact";
import { deliverLead, sanitizeAttribution } from "@/lib/leads";

const RESOURCES: Record<string, { label: string; file: string }> = {
  "cahier-des-charges": { label: "Modèle de cahier des charges", file: "/ressources/cahier-des-charges/modele.md" },
};

/** Lead issu d'un téléchargement de ressource : renvoie le lien du fichier une fois le lead transmis. */
export async function POST(request: Request) {
  let body: { resource?: string; name?: string; email?: string; company?: string; consent?: boolean; website?: string; attribution?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }
  const resource = RESOURCES[body.resource ?? ""];
  if (!resource) return NextResponse.json({ ok: false, error: "Ressource inconnue." }, { status: 404 });
  if (body.website) return NextResponse.json({ ok: true, file: resource.file });

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 120) errors.name = "Indiquez votre nom.";
  if (!EMAIL_RE.test(email) || email.length > 200) errors.email = "Indiquez une adresse e-mail valide.";
  if (body.consent !== true) errors.consent = "Votre accord est nécessaire.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const result = await deliverLead({
    source: "ressource",
    name,
    email,
    company: body.company?.trim().slice(0, 160),
    message: `Téléchargement : ${resource.label}`,
    attribution: sanitizeAttribution(body.attribution),
  });
  // Le fichier reste accessible même si l'envoi du lead échoue : on ne pénalise pas le visiteur.
  if (!result.ok) console.error("[ressource] Lead non transmis :", result.reason);
  return NextResponse.json({ ok: true, file: resource.file });
}
