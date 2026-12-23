# Hexora

**Website for an agency building custom business applications: web apps, SaaS, intranets, CRMs and ERPs.**

[![Hexora home page](docs/screenshot.png)](https://hexora.baptiste-trinitystudio.workers.dev)

**[View the live site](https://hexora.baptiste-trinitystudio.workers.dev)**

## Features

- Pages for services, industries, integrations and comparisons, generated from typed data in `lib/`
- Project assessment at `/estimation`: six questions, then a complexity level, an indicative timeline and a recommended approach
- Journal written in Markdown (`content/journal`)
- Contact and assessment forms, with leads sent by email or webhook
- SEO: sitemap, structured data, share images, `/llms.txt` and `/llms-full.txt`
- Accessibility: all content stays visible without JavaScript, and animations respect the "reduce motion" setting

The site is in French.

## Stack

Next.js 16 (App Router, static pages) · TypeScript · Tailwind CSS 4 · Cloudflare Workers ([OpenNext](https://opennext.js.org/cloudflare))

## Run locally

```bash
git clone https://github.com/BaptisteLam/hexora-agency-website.git
cd hexora-agency-website
npm install
npm run dev        # http://localhost:3000
```

Environment variables are described in `.env.example`.

## Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Structure

```
app/                 pages and API routes (contact, assessment)
components/          header, footer, UI components and sections
lib/                 data (services, industries, integrations), lead delivery, Markdown content
content/             articles (.md + front matter)
cloudflare/          Worker entry point
```

## Cloudflare

```bash
npm run cf:build     # Next.js build + Cloudflare adapter
npm run cf:preview   # run the Worker locally at http://localhost:8787
```

Security headers (CSP, HSTS, X-Frame-Options…) are set in `next.config.ts`.
