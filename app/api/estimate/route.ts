import { NextResponse } from "next/server";
import { EMAIL_RE } from "@/lib/contact";
import { computeEstimate, projectKinds, type EstimatorSelections } from "@/lib/estimator";
import { deliverLead, sanitizeAttribution } from "@/lib/leads";

type Body = {
  selections?: EstimatorSelections;
  name?: string;
  email?: string;
  company?: string;
  consent?: boolean;
  website?: string;
  attribution?: unknown;
};

/** Lead issu de l'estimateur : l'estimation est recalculée ici à partir des choix du visiteur. */
export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true });

  const errors: Record<string, string> = {};
  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  if (name.length < 2 || name.length > 120) errors.name = "Indiquez votre nom.";
  if (!EMAIL_RE.test(email) || email.length > 200) errors.email = "Indiquez une adresse e-mail valide.";
  if (company.length > 160) errors.company = "Nom d’entreprise trop long.";
  if (body.consent !== true) errors.consent = "Votre accord est nécessaire pour que nous puissions vous répondre.";

  const estimate = body.selections ? computeEstimate(body.selections) : null;
  if (!estimate) errors.selections = "Estimation incomplète.";
  if (Object.keys(errors).length > 0 || !estimate || !body.selections) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const result = await deliverLead({
    source: "estimateur",
    name,
    email,
    company,
    projectType: projectKinds.find((k) => k.id === body.selections!.kind)?.label,
    budget: `${estimate.low} – ${estimate.high} k€ HT (diagnostic en ligne)`,
    estimate: { summary: estimate.summary, low: estimate.low, high: estimate.high },
    attribution: sanitizeAttribution(body.attribution),
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: "L’envoi a échoué. Réessayez ou écrivez-nous directement par e-mail." },
      { status: result.reason === "not_configured" ? 503 : 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
