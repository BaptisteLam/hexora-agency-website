/**
 * Attribution « premier contact » : d'où vient le visiteur (UTM, référent, page d'arrivée).
 * Enregistrée à la première visite dans le navigateur, puis jointe à chaque lead.
 */
export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  referrer?: string;
  landing_page?: string;
  first_seen?: string;
};

const KEY = "hexora_attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const hasUtm = UTM_KEYS.some((k) => params.has(k));
    // Une nouvelle campagne écrase l'ancienne ; sinon on garde le premier contact.
    if (!hasUtm && localStorage.getItem(KEY)) return;

    const data: Attribution = {
      landing_page: window.location.pathname,
      first_seen: new Date().toISOString(),
    };
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) data[k] = v.slice(0, 200);
    }
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) {
      data.referrer = document.referrer.slice(0, 300);
    }
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Stockage indisponible (navigation privée…) : l'attribution est simplement ignorée.
  }
}

export function readAttribution(): Attribution {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}
