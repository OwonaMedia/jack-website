# JACK Digital Solutions – jack.owona.de

Bilingual (EN/FR) sales website for JACK Digital Solutions: websites and business automation for companies in Cameroon.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS v4. No other runtime dependencies. No Vercel-specific APIs, so it can move to Docker/Coolify.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Build check: `npm run typecheck && npm run build`.

## Structure
- `src/app/[locale]/` pages (`/en`, `/fr`)
- `src/content/en.ts`, `fr.ts` all texts (same structure, the compiler enforces both)
- `src/config/pricing.ts` packages and prices (FCFA)
- `src/config/site.ts` and `.env.example` contact data and site URL
- `docs/konzept.md` market analysis, pricing, architecture, plan, risks (German)
- `docs/operator-guide.md` how to change prices, texts and contact data

## Status
Done: concept, scaffold, Home, Pricing, robots, sitemap, hreflang.
Next: Services pages, quote/contact forms with storage, About, FAQ, legal pages, structured data, QA.

## Deployment
GitHub `OwonaMedia/jack-website` → Vercel project `jack-website`. Every push to `main` deploys. Domain `jack.owona.de` via CNAME at the DNS provider.
