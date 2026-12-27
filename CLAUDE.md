# CLAUDE.md — Kodesec website (v2)

Context for Claude and humans working in this repo. Read this first.

- **Plan:** `docs/V2_PLAN.md` (architecture, admin panel, admin security §6, SEO §8, CI/CD, phases)
- **Admin panel (Phase 4):** `docs/ADMIN_ARCHITECTURE.md` (agreed decisions; wins over V2_PLAN §5–6)
- **Design system (tokens, type scale, components, rules):** `docs/DESIGN_SYSTEM.md`
- **Writing content:** `docs/CONTENT_GUIDE.md`
- **Academy (business owners, OWASP Top 10, motion simulations):** `docs/ACADEMY_MOTION.md`
- **Old production site (v1, still live on Vercel from `master`):** `docs/ARCHITECTURE.md`, `docs/SEO_AUDIT.md`

## Status (2026-09-28)

v2 is being built on the **`v2` branch**. `master` still deploys the old v1 site to Vercel. Don't merge v2 into
`master` until the cutover checklist in `docs/V2_PLAN.md` §9 is done.

| Phase | State |
|---|---|
| 1 Foundation (content layer, design system, CI) | ✅ done |
| 2 Public site (home, services, pricing, booking, contact, blog, about, legal) | ✅ done: copy still needs the team (`TODO(team)` markers) |
| 3 Academy (tracks → modules → lessons, progress in browser) | ✅ done: 3 tracks (Web Security, DevOps → Git & GitHub, Development → Backend systems), 9 lessons |
| 4 Admin panel + Workers (admin-api, public-api) | ⏳ not started |
| 5 Launch (Cloudflare Pages, DNS cutover) | ⏳ |

## What the site is

kodesec.com is the site of **Kodesec Solutions**, a founder-led cybersecurity firm in Dhaka. It has:
4 security pillars with 32 sub-service pages (`/services`, `/services/<pillar>`, `/services/<pillar>/<sub>`, Aikido-style), pricing that always leads to booking (`/pricing` → `/book`), a Cal.com booking
page, a contact form (Web3Forms), a **blog** (`/blog`), and a free **PortSwigger-style Academy** (`/academy`),
which is lessons only, with no labs.

The four pillars mirror Aikido's Code / Cloud / Attack / Protect split, named for search demand:
**Offensive Security** (`offensive-security`), **Application Security** (`application-security`),
**Cloud & Infrastructure Security** (`cloud-security`) and **Defence & Response** (`defence-response`).
Everything the firm used to sell as non-security work (software development, cloud delivery, DevOps, QA) now
appears in a security framing inside those pillars — secure development, secure cloud architecture, DevSecOps,
security regression testing — and the retired URLs 301 to their successors.

**Solutions** (`/solutions`, `content/solutions/`) is the demand-side view of the same work, Aikido's Industries
and Use Cases split: 5 industries (fintech, health tech, SaaS, e-commerce, logistics) and 5 situations (launch,
security questionnaires, compliance, breach, AI features). Each page maps to service pages via its `services`
field, which `validate-content` checks resolves.

## Stack

- Next.js 16 App Router, **static export** (`output: "export"`, `out/`), React 19, TypeScript, Tailwind v4.
- Content: Markdown/YAML in `content/`, validated by zod (`lib/content/schemas.ts`), loaded at build time
  (`lib/content/loaders.ts`), rendered by one unified pipeline (`lib/content/markdown.ts`): GFM, GitHub alerts,
  Shiki highlighting, heading anchors and TOC, YouTube/Loom embeds from a bare URL on its own line. **Raw HTML in content
  is dropped by design.**
- SEO/AEO: every service and solution carries an `answer` — a 40-60 word reply to the one question that page
  exists for, rendered as an H2 question plus answer and emitted as `FAQPage` JSON-LD so assistants can quote it.
  `validate-content` fails outside 35-75 words. `app/llms.txt` lists every service, solution, lesson and post.
- SEO: `docs/seo/keyword-map.md` (one query per URL), `scripts/validate-seo.mjs`, `scripts/indexnow.mjs`, `lib/seo.ts` (`buildMetadata` + JSON-LD builders), `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt`,
  `app/blog/rss.xml`, `app/opengraph-image.tsx`.
- Fonts: Geist and Geist Mono. Icons: lucide-react (brand icons live in `components/ui/Icon.tsx` because lucide v1 dropped them).

## Design system (from the reference videos: Neon, Aikido, Atomik, PortSwigger)

- Black canvas `#030605`, brand greens from the logo: `--color-brand #2ECC71`, `--color-brand-2 #1F7A4D`, mint `#B8F5D2`.
  All tokens live in `app/styles/tokens.css` (`app/globals.css` only imports the six files in `app/styles/`).
- `<AuroraBars />` (`components/effects/AuroraBars.tsx`): green/white aurora with blurred light, vertical curtain rays and grain.
  It's frozen when the user prefers reduced motion. `<Horizon />` (`components/effects/Horizon.tsx`) is the glowing planet edge behind closing CTAs.
- The header is a floating capsule nav with mega-menus built from content (Aikido). The footer has a giant faded KODESEC wordmark (Atomik).
- `.eyebrow` (mono uppercase with a green square), `.btn-primary` (white pill), `.btn-ghost`, `.btn-brand`, `.card`,
  `.chip`, and `.kd-prose` for all rendered Markdown.
- Logo: `components/brand/Logo.tsx` holds the vector K mark (redrawn from `assets/…jpeg`) plus the KODE**SEC** wordmark.
- Academy lesson layout: left topic tree, center lesson, right progress ring, TOC and CTA
  (`app/academy/[track]/[module]/[lesson]/page.tsx`).

## Commands

```bash
npm run dev               # http://localhost:3000
npm run build             # static export → out/
npm run lint && npm run lint:design && npm run typecheck && npm test
npm run validate-content  # schemas, broken links, missing/oversized images, SEO warnings
npm run validate-seo      # after build: titles, descriptions, canonicals, OG, JSON-LD, links, sitemap (runs in CI)
```

Env: `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (contact form). The Cal.com link goes in `content/site.yml` → `booking.calLink`.

## Rules

- **No hex, arbitrary colours or arbitrary font sizes in components**; use tokens and the type scale (`npm run lint:design` fails CI otherwise).
  New token → `tokens.css` + `extendTailwindMerge` in `lib/utils.ts` + `docs/DESIGN_SYSTEM.md`.
- **Never change a public URL** without a 301 in **both** `vercel.json` and `public/_redirects`
  (and headers in both `vercel.json` and `public/_headers`).
- Content lives in `content/`, not in components. Pages read it via `lib/content/loaders.ts`.
- New content fields: update the zod schema first, then `validate-content`, then the admin panel.
- A new third-party script, iframe or API needs a CSP update in `vercel.json` and `public/_headers`.
- No fake social proof: no invented testimonials, client logos, certifications or metrics.
- Keep client components small. Pages are server components, and interactivity is isolated (`HeaderClient`, `Toc`,
  `Booking`, `ContactForm`, academy progress widgets).
