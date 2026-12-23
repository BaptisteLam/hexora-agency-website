# Hexora

Site web d'Hexora, agence de développement de solutions digitales sur mesure pour les ETI (applications web, SaaS, intranets, CRM, ERP).

[![Page d'accueil d'Hexora](docs/screenshot.png)](https://hexora.baptiste-trinitystudio.workers.dev)

**[Voir le site en ligne](https://hexora.baptiste-trinitystudio.workers.dev)**

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, pages statiques)
- Tailwind CSS 4 : les design tokens sont dans `app/globals.css` (`@theme`)
- Polices Geist et Geist Mono (paquet `geist`, auto-hébergées)
- Contenu en Markdown : `content/realisations` et `content/journal`

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test           # tests unitaires (plafond de l'estimateur, validations, cohérence des données)
npm run build
```

## Structure

```
app/                 pages (accueil, services, réalisations, méthode, agence, journal, contact, légales)
app/api/contact      réception du formulaire de contact
app/api/estimate     réception des leads de l'estimateur
components/          Header, Footer, Logo, composants UI et sections
lib/                 données (services, secteurs, intégrations, estimateur…), envoi des leads, contenu Markdown
content/             études de cas et articles (.md + front matter)
```

## Ajouter du contenu

**Étude de cas** : créer `content/realisations/<slug>.md`

```md
---
title: "Nom du projet"
client: "Client"
sector: "Secteur"
service: crm          # slug d'un service de lib/services.ts
year: "2026"
summary: "Une phrase de résumé."
tone: light           # light | dark (teinte du visuel)
order: 1
---
Contenu Markdown…
```

**Article** : créer `content/journal/<slug>.md` avec `title`, `date` (AAAA-MM-JJ), `category` et `excerpt`.

## Leads, mesure et indexation

Toutes les variables sont décrites dans `.env.example` (à copier en `.env.local`, ou à saisir dans Netlify > Project configuration > Environment variables).
Les variables `NEXT_PUBLIC_*` sont lues **au build** : redéployez après les avoir modifiées.

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_INDEXABLE` | `true` **uniquement** sur le domaine définitif. Sinon : `robots.txt` bloque tout et chaque page porte un `noindex`. |
| `NEXT_PUBLIC_SITE_URL` | URL publique (canoniques, sitemap, Open Graph) : `https://www.hexora.agency`. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Jeton Google Search Console (méthode « Balise HTML »). Inutile avec la validation DNS. |
| `NEXT_PUBLIC_BOOKING_URL` | Lien Cal.com / Calendly : affiche les boutons « Réserver un appel ». |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Active la mesure d’audience Plausible (sans cookie) et les événements de conversion. |
| `FORMSPREE_ENDPOINT` | Endpoint Formspree (par défaut `https://formspree.io/f/xzedayln` en production ; `off` pour le couper). Objet de l'e-mail et champs adaptés à chaque formulaire. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Envoi des leads par e-mail. |
| `LEAD_WEBHOOK_URL` | Envoi des leads en JSON vers un CRM ou un outil d’automatisation (Make, Zapier, n8n…). |

Chaque lead (formulaire de contact ou estimateur) est envoyé à tous les canaux configurés, avec sa provenance
(UTM, référent, page d’arrivée). Sans aucun canal : affiché dans la console en développement, refusé (503) en production.

Événements Plausible suivis : `Lead contact`, `Lead estimateur`, `Lead ressource`, `Estimation calculée`, `Clic rendez-vous`, `Clic CTA`.

## Domaine et Google Search Console

- Domaine définitif : **https://www.hexora.agency** (domaine principal dans Netlify ; `hexora.agency` et
  `hexora-agence-web.netlify.app` redirigent vers lui).
- Sur Netlify, `NEXT_PUBLIC_SITE_INDEXABLE=true` est réglé pour le seul contexte *Production* : les deploy previews
  restent en `noindex`.
- `robots.txt` et `sitemap.xml` sont générés par `app/robots.ts` et `app/sitemap.ts` à partir de `NEXT_PUBLIC_SITE_URL`.
- Favicons : `app/favicon.ico` (16/32/48), `app/icon.svg` (s'adapte au thème sombre), `app/apple-icon.png` (180),
  `public/icon-192.png` et `public/icon-512.png` (manifeste `app/manifest.ts`, logo des données structurées).

## Diagnostic de projet

`/estimation` : six questions, le visiteur obtient un niveau de complexité, une durée indicative et l'approche
recommandée. **Aucun prix n'est affiché sur le site.** La grille interne (`lib/estimator.ts`, plafond `MAX_BUDGET`)
sert uniquement à joindre une estimation au lead envoyé à l'équipe (« Estimation interne »).

## Images

Captures d'interfaces de démonstration (`assets/images/*.webp`), créées pour Hexora aux couleurs de la DA,
libres de droits, données fictives. Source : `design/screens.html` (rendu avec Playwright, puis converti en WebP).
Elles sont servies optimisées par `next/image` (formats modernes, tailles adaptées ; image portrait dédiée au mobile
pour le hero). Remplacez-les par de vraies captures de projets clients dès que possible.

## Avis clients

`lib/testimonials.ts`. Ne publiez que des avis réels, validés par écrit par le client. Les entrées `placeholder: true`
sont visibles en préproduction mais la section est masquée en production tant qu'il ne reste que des emplacements.

## Animations

Apparitions au défilement (`components/Reveal.tsx`), illustrations SVG animées par service (`components/Illustration.tsx`),
bandeau des intégrations, compteurs. Sans JavaScript (robots, crawlers IA) tout le contenu reste visible, et les
animations sont coupées si l'utilisateur a activé « réduire les animations ».

## Indexation par les IA

- `/llms.txt` (résumé et plan du site) et `/llms-full.txt` (contenu intégral), générés depuis les données du site.
- Robots IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…) autorisés explicitement quand le site est indexable.
- Données structurées : Organization, WebSite, Service, FAQPage, BlogPosting, HowTo, BreadcrumbList.
- Pages rendues en HTML statique : le contenu est lisible sans exécuter de JavaScript.

## Pages secteurs et intégrations (SEO programmatique)

- Secteurs : `lib/sectors.ts` → `/secteurs/<slug>`
- Intégrations : `lib/integrations.ts` → `/integrations/<slug>`

Ajouter une entrée au tableau suffit à générer la page, son image de partage, ses données structurées et son entrée
dans le sitemap. Chaque page doit rester réellement spécifique (enjeux, flux, FAQ propres) : publiez par petites vagues.

## Comparatifs et ressources

- Comparatifs « solution du marché vs sur mesure » : `lib/comparisons.ts` → `/comparatifs/<slug>`
- Modèle de cahier des charges : `lib/spec-template.ts` → page `/ressources/cahier-des-charges` (lisible et imprimable)
  et fichier téléchargeable après saisie des coordonnées (lead `ressource`).

## Performance

- Polices Geist réduites aux caractères latins (`assets/fonts/`). Pour les régénérer après ajout de caractères :
  `pyftsubset <police>.woff2 --unicodes="U+0020-007E,U+00A0-00FF,U+0152-0153,U+0178,U+02C6,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2194,U+2212,U+2264-2265" --layout-features='*' --flavor=woff2`
- Police mono non préchargée, animations en pause hors écran (`components/InView.tsx`).
- Le contenu au-dessus de la ligne de flottaison n'est jamais animé en opacité (ne retarde pas le LCP).

## Hébergement Cloudflare

Le site peut être servi par Cloudflare Workers grâce à l'adaptateur [OpenNext](https://opennext.js.org/cloudflare) ;
`netlify.toml` reste en place tant que la bascule n'est pas faite.

- Les pages, toutes pré-rendues, sont lues directement dans les fichiers statiques (`open-next.config.ts`) : seules les routes `/api/*` démarrent Next.js.
- `cloudflare/worker.js` redirige `hexora.agency` vers `www`, garde en cache les images optimisées et met les adresses `*.workers.dev` en `noindex`.
- `public/_headers` garde un an en cache les fichiers de `/_next/static`.
- Next.js est figé en 16.3.8 : la 16.4 ajoute un fichier (`preview-props.json`) que l'adaptateur ne sait pas encore embarquer, ce qui fait planter les routes `/api/*`.

```bash
npm run cf:build     # next build + adaptation Cloudflare (les branches autres que main restent en noindex)
npm run cf:preview   # le Worker en local sur http://localhost:8787
```

Réglages Workers Builds (Cloudflare > Workers & Pages > hexora > Settings > Build) : les commandes par défaut
suffisent. `npm run build` détecte Cloudflare (`WORKERS_CI=1`) et lance OpenNext, puis `npx wrangler deploy` met en ligne.
Pour envoyer aussi les pages modifiées à IndexNow, remplacer la commande de déploiement par `npm run cf:deploy`.
`main` est indexable par défaut ; les autres branches restent en `noindex`.

## Qualité et sécurité

- Vérifications : `npm run lint`, `npm run typecheck`, `npm test` et `npm run build`.
- En-têtes de sécurité (CSP, HSTS, X-Frame-Options…) dans `next.config.ts`.
