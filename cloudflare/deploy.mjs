// Mise en ligne Cloudflare (commande de déploiement de Workers Builds), puis envoi à IndexNow
// des pages nouvelles ou modifiées : même rôle que netlify/plugins/indexnow.
// La comparaison se fait entre le sitemap en ligne avant la mise en ligne et celui du build.
// Un échec d'IndexNow n'interrompt jamais le déploiement.
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { changedUrls, indexNowPayload, parseSitemap } from "../netlify/plugins/indexnow/lib.js";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.hexora.agency").replace(/\/$/, "");
const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";

/** Sitemap actuellement en ligne, seulement s'il est déjà servi par Cloudflare (après la bascule DNS). */
async function liveSitemap() {
  try {
    const res = await fetch(`${siteUrl}/sitemap.xml`);
    if (!res.ok || !(res.headers.get("server") ?? "").toLowerCase().includes("cloudflare")) return null;
    return parseSitemap(await res.text());
  } catch {
    return null;
  }
}

const previous = indexable ? await liveSitemap() : null;

const { status } = spawnSync("npx", ["opennextjs-cloudflare", "deploy"], { stdio: "inherit" });
if (status !== 0) process.exit(status ?? 1);

if (!previous) {
  console.log("IndexNow : ignoré (site non indexable ou domaine pas encore servi par Cloudflare).");
  process.exit(0);
}

try {
  const current = parseSitemap(await readFile(".next/server/app/sitemap.xml.body", "utf8"));
  const urls = changedUrls(previous, current);
  if (urls.length === 0) {
    console.log("IndexNow : aucune page nouvelle ou modifiée.");
  } else {
    const submit = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(indexNowPayload(siteUrl, urls)),
    });
    console.log(`IndexNow : ${urls.length} URL envoyées, réponse HTTP ${submit.status}.`);
  }
} catch (error) {
  console.log(`IndexNow : envoi ignoré (${error instanceof Error ? error.message : error}).`);
}
