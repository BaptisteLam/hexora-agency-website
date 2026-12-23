import { getArticle, getArticles } from "@/lib/content";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Hexora — Journal";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  return renderOg({ eyebrow: `Journal · ${article?.category ?? ""}`, title: article?.title ?? "Hexora" });
}
