import { getArticles } from "@/lib/content";
import { buildArticleMarkdown } from "@/lib/llms";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

/** Article en Markdown pour les assistants IA ; la page HTML reste l'URL canonique. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const md = buildArticleMarkdown(slug);
  if (!md) return new Response("Not found", { status: 404 });
  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${site.url}/journal/${slug}>; rel="canonical"`,
    },
  });
}
