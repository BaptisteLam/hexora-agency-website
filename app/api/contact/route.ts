import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";
import { deliverLead, sanitizeAttribution } from "@/lib/leads";

/** Réception du formulaire de contact. Canaux d'envoi : voir lib/leads.ts et .env.example. */
export async function POST(request: Request) {
  let body: Partial<ContactPayload> & { attribution?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  // Champ piège rempli : on fait comme si tout allait bien, sans rien envoyer.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const data = body as ContactPayload;
  const result = await deliverLead({
    source: "contact",
    name: data.name.trim(),
    email: data.email.trim(),
    company: data.company?.trim(),
    projectType: data.projectType,
    timeline: data.timeline,
    message: data.message.trim(),
    attribution: sanitizeAttribution(body.attribution),
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          result.reason === "not_configured"
            ? "Le formulaire est momentanément indisponible. Écrivez-nous directement par e-mail."
            : "L’envoi a échoué. Réessayez ou écrivez-nous directement par e-mail.",
      },
      { status: result.reason === "not_configured" ? 503 : 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
