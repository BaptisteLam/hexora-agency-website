// Point d'entrée du Worker Cloudflare : enveloppe le Worker généré par OpenNext.
// - redirige hexora.agency vers www.hexora.agency (un seul domaine indexé) ;
// - met en cache les images optimisées, pour ne pas les recalculer à chaque visite ;
// - interdit l'indexation des adresses *.workers.dev (production de test et previews).
import openNext from "../.open-next/worker.js";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "../.open-next/worker.js";

const CANONICAL_HOST = "www.hexora.agency";
const IMAGE_TTL = 60 * 60 * 24 * 30;

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.hostname === "hexora.agency") {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === "/_next/image" && request.method === "GET") {
      return cachedImage(request, url, env, ctx);
    }

    const response = await openNext.fetch(request, env, ctx);
    if (url.hostname.endsWith(".workers.dev")) {
      const copy = new Response(response.body, response);
      copy.headers.set("X-Robots-Tag", "noindex");
      return copy;
    }
    return response;
  },
};

export default worker;

/** Le format servi (AVIF, WebP…) dépend de l'en-tête Accept : il fait partie de la clé de cache. */
async function cachedImage(request, url, env, ctx) {
  const accept = request.headers.get("Accept") ?? "";
  const format = accept.includes("image/avif") ? "avif" : accept.includes("image/webp") ? "webp" : "default";
  const key = new Request(`${url.origin}${url.pathname}${url.search}&__format=${format}`);
  const cache = caches.default;

  const hit = await cache.match(key);
  if (hit) return hit;

  const response = await openNext.fetch(request, env, ctx);
  if (response.ok) {
    const stored = new Response(response.body, response);
    stored.headers.set("Cache-Control", `public, max-age=${IMAGE_TTL}`);
    ctx.waitUntil(cache.put(key, stored.clone()));
    return stored;
  }
  return response;
}
