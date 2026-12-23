import { ogSize, renderOg } from "@/lib/og";
import { getService, services } from "@/lib/services";

export const alt = "Hexora — Services";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  return renderOg({ eyebrow: service?.title ?? "Services", title: service?.headline ?? "Hexora" });
}
