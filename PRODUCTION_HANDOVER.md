# JAZMALSAMS (JZS) — Production Handover Document

**Brand:** JAZMALSAMS (JZS)  
**Parent Entity:** Gradorra Private Limited (`gradorra.com`)  
**Domain:** `jazmalsams.com`  
**Specification Source:** `JAZMALSAMS_JZS_Phase1_Master_Handover-v5.pdf` (7 pages)  
**Headquarters:** T3-1913, A Block, NX ONE, Techzone 4, Greater Noida West, Uttar Pradesh 201306, India  
**Jurisdiction:** Gautam Buddha Nagar (Greater Noida / NCR), Uttar Pradesh, India

---

## 1. Completed Features

- **Phase 1 — Foundation & Brand System:** Next.js `15.5.31` App Router, TypeScript (`strict: true`), Tailwind CSS v4, approved color/typography tokens (`#FAFAFA`, `#FFFFFF`, `#09090B`, `#1D4ED8`, `#10B981`, `#E4E4E7`; `Space Grotesk` + `Inter`), exact approved interlocking JZS SVG monogram (`src/components/brand/JzsLogo.tsx`), favicon (`src/app/icon.svg`), sticky Obsidian Navbar, 3-column 18-subpage Mega-Dropdown, Mobile Drawer, and Obsidian Footer.
- **Phase 2 — Complete 29-Route Website:** Full center-stage homepage, reusable Swiss-grid templates, Services hub + 7 capabilities, Industries hub + 6 sectors, Engagement Models hub + 5 models, Global Delivery Process, About page with Ten Pillars (`J-A-Z-M-A-L-S-A-M-S`) & parent governance, Start a Project workspace, and 4 Legal policy pages grounded on Page 7.
- **Phase 3 — Four Conversion Engines & Backend Core:**
  1. **Project Cost & Timeline Estimator** (`/contact#estimator`, `POST /api/enquiries`) — Indicative `$5K–$15K`, `$15K–$50K`, and `$50K+` planning bands + sprint timeline.
  2. **Mutual NDA Draft Workflow** (`/contact#nda`, `POST /api/nda`, `POST /api/nda/pdf`) — Zero-dependency `%PDF-1.4` binary draft generator with SHA-256 digest and unsigned pending signature tracker.
  3. **Multi-Timezone Architect Scheduler** (`/contact#scheduler`, `POST /api/bookings`) — `US EST`, `UK GMT`, `UAE GST`, `EU CET`, and `India IST` with browser detection and reference 15-minute slots.
  4. **AMC & Support SLA Configurator** (`/services/maintenance-amc#sla-configurator`, `POST /api/amc`) — Tier, coverage, P1 response target, maintenance modules, and monthly/annual (`−12%`) estimate.
- **Phase 4 — SEO, Security Hardening & Accessibility:** `sitemap.ts` (all 29 routes), `robots.ts` (blocks `/api/`), unique canonical/OG/Twitter metadata, verified `Organization` and `BreadcrumbList` JSON-LD, security HTTP response headers, global `MotionConfig reducedMotion="user"` + CSS reduced-motion rules, skip-navigation link, and unused file cleanup.

---

## 2. Architecture Overview

```text
src/
├── app/
│   ├── api/                 # 6 dynamic server API routes (status, enquiries, nda, nda/pdf, bookings, amc)
│   ├── services/            # Hub + 7 capability pages (AMC Configurator on maintenance-amc)
│   ├── industries/          # Hub + 6 sector blueprint pages
│   ├── models/              # Hub + 5 commercial model pages
│   ├── legal/               # 4 governance & policy pages
│   ├── about/               # Ten Pillars & Gradorra Private Limited governance
│   ├── process/             # 4-stage global delivery process & timezones
│   ├── contact/             # Engines 1, 2 & 3 tabbed hub + corporate sidebar
│   ├── sitemap.ts           # Dynamic XML sitemap (29 canonical public routes)
│   ├── robots.ts            # Crawl directives (disallows /api/)
│   ├── icon.svg             # Pure JZS monogram badge (FIG 5.0)
│   ├── globals.css          # Tailwind v4 theme tokens & reduced-motion rules
│   └── layout.tsx           # Fonts, Organization JSON-LD, MotionProvider, Navbar, Footer
├── components/
│   ├── brand/               # JzsLogo.tsx (approved vector SVG)
│   ├── engines/             # 4 conversion engine UIs + hub + status banner
│   ├── layout/              # Navbar, MegaDropdown, MobileDrawer, Footer
│   ├── shared/              # Breadcrumbs (+JSON-LD), PageHero, SectionHeader, CtaBanner, RevealSection, CategoryIcon
│   ├── templates/           # Service, Industry, Model, and Legal templates
│   └── ui/                  # Container, StatusPulse, MotionProvider
├── config/site.ts           # Single source of truth for 29 routes & 18 mega-dropdown entries
├── data/                    # Structured content modules (services, industries, models, company)
├── lib/
│   ├── engines/             # Pure estimator, timezone & AMC calculations
│   ├── pdf/                 # Zero-dependency %PDF-1.4 Mutual NDA draft generator
│   ├── server/              # Env readiness booleans, rate guard, JSON size guard, ref codes
│   ├── supabase/            # Server-only Supabase client factory
│   ├── validation/          # Shared Zod schemas & input sanitizers
│   ├── seo.ts               # Canonical + OG + Twitter metadata builder
│   └── utils.ts             # cn() helper
├── styles/tokens.ts         # Programmatic design tokens
└── types/database.ts        # Shared domain & API response types
supabase/migrations/         # RLS-enabled PostgreSQL schema migration
```

---

## 3. Complete Route Registry (29 Public Pages)

- **Core (7):** `/`, `/services`, `/industries`, `/models`, `/process`, `/about`, `/contact`
- **Services (7):** `/services/web-saas`, `/services/mobile-apps`, `/services/cloud-devops`, `/services/enterprise-ai`, `/services/cybersecurity`, `/services/modernization`, `/services/maintenance-amc`
- **Industries (6):** `/industries/fintech`, `/industries/healthcare`, `/industries/edtech`, `/industries/ecommerce`, `/industries/logistics`, `/industries/enterprise-saas`
- **Engagement Models (5):** `/models/fixed-price`, `/models/dedicated-teams`, `/models/amc-retainers`, `/models/startup-mvp`, `/models/agency-partner`
- **Legal (4):** `/legal/privacy`, `/legal/terms`, `/legal/nda-policy`, `/legal/corporate-notice`

---

## 4. API Endpoint Documentation

All write endpoints enforce:
- Request body size limit (`32 KB` max)
- Lightweight single-instance rate limit (`30 req / 60s` per client IP) — add Redis / edge WAF rate limiting for multi-instance production deployments
- Strict Zod validation & ASCII control-character sanitization
- Server-only environment variable isolation (no credentials returned or logged)
- Honest HTTP `202` (`status: "unconfigured"`, `persisted: false`) when external credentials are missing

| Endpoint | Method | Purpose | Success Status |
| :--- | :---: | :--- | :--- |
| `/api/status` | `GET` | Safe boolean integration readiness flags only | `200` |
| `/api/enquiries` | `POST` | Validate estimator enquiry & persist to `project_inquiries` | `201` (saved) / `202` (unconfigured) |
| `/api/nda` | `POST` | Validate Mutual NDA request, compute SHA-256 digest & persist as `draft_prepared` / `pending_authorized_signing` | `201` (saved) / `202` (unconfigured) |
| `/api/nda/pdf` | `POST` | Stream downloadable unsigned `%PDF-1.4` Mutual NDA draft (`application/pdf`) | `200` |
| `/api/bookings` | `POST` | Validate 15-min discovery request & persist as `pending_calendar_confirmation` | `201` (saved) / `202` (unconfigured) |
| `/api/amc` | `POST` | Validate AMC SLA config & persist to `amc_configurations` (`monitoring_active: false`) | `201` (saved) / `202` (unconfigured) |

---

## 5. Database Migration Steps (Supabase / PostgreSQL)

1. Create a Supabase project (or PostgreSQL 15+ database).
2. Run the SQL migration file [20261221_phase3_conversion_engines.sql](file:///c:/Users/khadi/OneDrive/Desktop/jzs/supabase/migrations/20261221_phase3_conversion_engines.sql) via the Supabase SQL Editor or CLI (`supabase db push`).
3. Verify that all four tables (`project_inquiries`, `nda_requests`, `discovery_bookings`, `amc_configurations`) exist with **Row Level Security (RLS) enabled**.
4. Do **not** grant anonymous (`anon`) insert/select policies; server API routes access these tables exclusively using `SUPABASE_SERVICE_ROLE_KEY`.

---

## 6. Required Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local` or real secrets):

| Variable | Scope | Required For |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical URLs (`https://jazmalsams.com`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Server/Public | Supabase project endpoint |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Reserved for future authenticated client features |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only** | API route writes to RLS-protected tables |
| `DATABASE_URL` | **Server-only** | Direct Postgres migrations / tooling |
| `RESEND_API_KEY` or `SMTP_*` | **Server-only** | Email delivery notifications |
| `EMAIL_FROM_ADDRESS`, `CONTACT_NOTIFICATION_EMAIL` | **Server-only** | Sender and internal recipient addresses |
| `NDA_SIGNING_PROVIDER`, `NDA_SIGNING_PROVIDER_API_KEY`, `NDA_SIGNING_WEBHOOK_SECRET` | **Server-only** | Authorized Mutual NDA e-signature execution |
| `CALENDAR_PROVIDER`, `CALENDAR_PROVIDER_API_KEY`, `CALENDAR_ORGANIZER_EMAIL` | **Server-only** | Live calendar slots & invite dispatch |
| `AMC_MONITORING_WEBHOOK_URL` | **Server-only** | Live monitoring / alerting onboarding webhook |

---

## 7. Local Startup Instructions

```powershell
# 1. Install dependencies (if not already installed)
npm.cmd install

# 2. Configure local environment variables (optional — app runs safely unconfigured)
Copy-Item .env.example .env.local

# 3. Verify types, lint, and production build
npx.cmd tsc --noEmit
npm.cmd run lint
npm.cmd run build

# 4. Run development server
npm.cmd run dev
```

*(Note: On Windows where PowerShell blocks `npm.ps1`, use `npm.cmd` and `npx.cmd`.)*

---

## 8. Production Deployment Instructions

1. Push the repository to a private Git remote after verifying `.env.local` and `node_modules/` are ignored by `.gitignore`.
2. Deploy to **Vercel** (or any Node 20/22+ host supporting Next.js App Router):
   - Build command: `npm run build`
   - Output: Next.js standard (`.next`)
   - Node runtime: `20.x` or `22.x` / `24.x`
3. Set all required server-side environment variables in the host's encrypted dashboard.
4. Enable HTTPS/HSTS at the edge proxy/CDN (`jazmalsams.com`) and verify security headers via HTTP response inspection.
5. After deployment, submit `https://jazmalsams.com/sitemap.xml` to Google Search Console and Bing Webmaster Tools.

---

## 9. Known Limitations & Pending Live Checks

- **External integrations unconfigured:** Database persistence, transactional email, authorized e-signature countersigning, live calendar booking, and live AMC monitoring are honestly gated behind unconfigured server credentials.
- **Single-instance rate guard:** `src/lib/server/http.ts` uses an in-memory map suitable for single-instance testing; pair with Redis (e.g., Upstash) or CDN/WAF rate limiting in multi-region production.
- **Interactive browser visual & Lighthouse QA:** Automated build, typecheck, lint, SEO HTML, PDF binary, and confidentiality audits all passed. Live Chrome rendering checks at `1440px`, `768px`, and `390px` plus Lighthouse measurements should be run against a locally accessible `npm.cmd run start` server outside the restricted sandbox before public launch.
- **NPM audit advisories:** `npm install` previously reported `3` advisories (`1 moderate, 2 high`) and `eslint@9.39.5` deprecation; review carefully with `npm.cmd audit` before release without blindly forcing breaking upgrades.
- **No fabricated claims:** Copy avoids invented certifications, certificate numbers, client names, testimonials, ratings, or unverified metrics.
- **Strict confidentiality:** Zero restricted internal R&D product names exist anywhere in code, routes, comments, metadata, sitemap, or docs.
