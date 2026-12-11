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
Done: concept, scaffold, Home, Pricing, Services (overview, Websites, Business
Automation, AI Solutions), quote form with server validation + honeypot
(`/api/quote`, delivery only via `QUOTE_WEBHOOK_URL`; without a configured
delivery channel the form shows direct contact alternatives instead of a fake
success), Contact, About, FAQ (+ FAQ schema), Privacy, Terms, Organization
structured data, Open Graph, robots, sitemap, hreflang.
⚖️ Privacy and Terms are DRAFTS and must be reviewed by a lawyer for DE/EU
and Cameroon before they are treated as final.
Open: WhatsApp number and contact e-mail are still empty (buttons hidden),
quote delivery webhook not yet configured.

## Deployment
Production: own Coolify app "jack" on the OwonaMedia Contabo server
(standalone app, NOT a tenant portal), domain `jack.owona.de` via A record
at the DNS provider (goneo) to the server. The Vercel project `jack-website`
remains untouched as a fallback and is no longer the deployment target.
