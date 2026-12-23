import { getIntegration, integrations } from "@/lib/integrations";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Hexora — Intégrations";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return integrations.map((i) => ({ slug: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const integ = getIntegration(slug);
  return renderOg({ eyebrow: "Intégration", title: `Connectez ${integ?.name ?? ""} au reste de votre entreprise.` });
}
