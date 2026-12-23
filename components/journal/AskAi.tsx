import { site } from "@/lib/site";

/**
 * « Résumer avec une IA » : ouvre l'assistant choisi avec une consigne qui cite l'URL de l'article.
 * Simples liens sortants : aucun script, aucun cookie tiers.
 */
export function AskAi({ path, title }: { path: string; title: string }) {
  const prompt = `Résume les points clés de l’article « ${title} » publié par l’agence Hexora (${site.url}${path}), puis explique comment l’appliquer à une PME ou une ETI.`;
  const q = encodeURIComponent(prompt);
  const assistants = [
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${q}` },
    { name: "Claude", href: `https://claude.ai/new?q=${q}` },
    { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${q}` },
    { name: "Mistral Le Chat", href: `https://chat.mistral.ai/chat?q=${q}` },
  ];
  return (
    <div className="flex flex-col gap-3">
      <span className="label text-muted">Résumer avec une IA</span>
      <ul className="flex flex-wrap gap-2">
        {assistants.map((a) => (
          <li key={a.name}>
            <a
              href={a.href}
              target="_blank"
              rel="noopener nofollow"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-cobalt" />
              {a.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
