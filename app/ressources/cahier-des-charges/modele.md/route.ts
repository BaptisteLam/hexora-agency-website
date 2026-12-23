import { specTemplateMarkdown } from "@/lib/spec-template";

export const dynamic = "force-static";

export function GET() {
  return new Response(specTemplateMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": 'attachment; filename="cahier-des-charges-hexora.md"',
    },
  });
}
