// Logique pure du plugin IndexNow (testée dans tests/indexnow.test.ts).

/** Clé IndexNow ; le fichier public/<clé>.txt la publie pour prouver la propriété du domaine. */
export const INDEXNOW_KEY = "40e55ff5dd4fefc2ca7120fc9b1a4369";

/** Extrait du sitemap chaque URL et sa date de modification (chaîne vide si absente). */
export function parseSitemap(xml) {
  const entries = {};
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1];
    if (!loc) continue;
    entries[loc] = block.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? "";
  }
  return entries;
}

/** URL nouvelles ou dont la date de modification a changé depuis le dernier envoi. */
export function changedUrls(previous, current) {
  return Object.keys(current).filter((url) => !(url in previous) || previous[url] !== current[url]);
}

/** Corps de la requête IndexNow (10 000 URL au plus par envoi). */
export function indexNowPayload(siteUrl, urls) {
  const { host } = new URL(siteUrl);
  return {
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${siteUrl}/${INDEXNOW_KEY}.txt`,
    urlList: urls.slice(0, 10000),
  };
}
