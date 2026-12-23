// Après chaque déploiement de production, signale à IndexNow (Bing, Copilot, Yandex, Seznam…)
// les pages nouvelles ou modifiées du sitemap. L'index de Bing alimente aussi les réponses
// de plusieurs moteurs IA. Un échec n'interrompt jamais le déploiement.
import { readFile, writeFile } from "node:fs/promises";
import { changedUrls, indexNowPayload, parseSitemap } from "./lib.js";

const STATE = ".indexnow-state.json";

export const onSuccess = async function ({ utils }) {
  if (process.env.CONTEXT !== "production") return;
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "").replace(/\/$/, "");
  if (!siteUrl || process.env.NEXT_PUBLIC_SITE_INDEXABLE !== "true") return;

  try {
    const res = await fetch(`${siteUrl}/sitemap.xml`);
    if (!res.ok) throw new Error(`sitemap HTTP ${res.status}`);
    const current = parseSitemap(await res.text());

    let previous = {};
    if (await utils.cache.restore(STATE)) {
      previous = JSON.parse(await readFile(STATE, "utf8"));
    }
    const urls = changedUrls(previous, current);
    if (urls.length === 0) {
      console.log("IndexNow : aucune page nouvelle ou modifiée.");
      return;
    }

    const submit = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(indexNowPayload(siteUrl, urls)),
    });
    console.log(`IndexNow : ${urls.length} URL envoyées, réponse HTTP ${submit.status}.`);
    // On ne mémorise l'état que si l'envoi est accepté, pour réessayer au prochain déploiement.
    if (submit.ok) {
      await writeFile(STATE, JSON.stringify(current));
      await utils.cache.save(STATE);
    }
  } catch (error) {
    console.log(`IndexNow : envoi ignoré (${error instanceof Error ? error.message : error}).`);
  }
};
