export const INDEXNOW_KEY: string;
export function parseSitemap(xml: string): Record<string, string>;
export function changedUrls(previous: Record<string, string>, current: Record<string, string>): string[];
export function indexNowPayload(
  siteUrl: string,
  urls: string[],
): { host: string; key: string; keyLocation: string; urlList: string[] };
