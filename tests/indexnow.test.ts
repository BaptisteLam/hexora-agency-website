import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { INDEXNOW_KEY, changedUrls, indexNowPayload, parseSitemap } from "@/netlify/plugins/indexnow/lib.js";

const xml = `<?xml version="1.0"?><urlset>
<url><loc>https://www.hexora.agency</loc></url>
<url><loc>https://www.hexora.agency/journal/a</loc><lastmod>2026-10-13</lastmod></url>
<url><loc>https://www.hexora.agency/journal/b</loc><lastmod>2026-10-14</lastmod></url>
</urlset>`;

describe("IndexNow", () => {
  it("lit les URL et leurs dates du sitemap", () => {
    expect(parseSitemap(xml)).toEqual({
      "https://www.hexora.agency": "",
      "https://www.hexora.agency/journal/a": "2026-10-13",
      "https://www.hexora.agency/journal/b": "2026-10-14",
    });
  });

  it("n'envoie que les pages nouvelles ou modifiées", () => {
    const current = parseSitemap(xml);
    expect(changedUrls({}, current)).toHaveLength(3);
    const previous = { ...current, "https://www.hexora.agency/journal/b": "2026-10-01" };
    delete (previous as Record<string, string>)["https://www.hexora.agency/journal/a"];
    expect(changedUrls(previous, current)).toEqual([
      "https://www.hexora.agency/journal/a",
      "https://www.hexora.agency/journal/b",
    ]);
  });

  it("publie la clé à l'emplacement annoncé", () => {
    const payload = indexNowPayload("https://www.hexora.agency", ["https://www.hexora.agency/"]);
    expect(payload.host).toBe("www.hexora.agency");
    expect(payload.keyLocation).toBe(`https://www.hexora.agency/${INDEXNOW_KEY}.txt`);
    const file = readFileSync(path.join(__dirname, "..", "public", `${INDEXNOW_KEY}.txt`), "utf8");
    expect(file.trim()).toBe(INDEXNOW_KEY);
  });
});
