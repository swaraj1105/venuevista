# VenueVista

Curated event and wedding venue discovery, side-by-side comparison, budget estimation, and enquiry platform across India.

* **Live Deployment:** https://venuevista-ochre.vercel.app
* **GitHub Repository:** https://github.com/swaraj1105/venuevista

## Notice

* **Fictional Sample Data:** All 15 venues, per-plate prices, rental fees, ratings, review counts, and guest testimonials in `src/data/venues.ts` are fictional sample records created for an engineering assessment.
* **Non-Commercial Hosting:** Deployed on the **Vercel Hobby** plan strictly for non-commercial portfolio and assessment evaluation.
* **Data Retention:** Enquiry submissions store only the fields required to demonstrate form validation, idempotency, and rate limiting. Demo rows are purged after assessment review.

## Features

* **Editorial Landing Sections:** Hero showcase, venue category explorer, featured venues spotlight, three-step booking workflow, and guest testimonials.
* **Interactive Venue Explorer:** Multi-criteria filtering by city, event type, venue type, guest capacity, and budget range, mirrored to URL query parameters via `history.replaceState` for shareable, reload-safe views without full page navigation.
* **Venue Detail Drawer & Gallery:** Accessible slide-over sheet (`Sheet`) displaying venue highlights, amenities, capacity, pricing breakdown, photographer credits, and multi-image gallery.
* **Side-by-Side Comparison:** Floating compare bar (`CompareBar`) and comparison table (`CompareTable`) for evaluating shortlisted venues across capacity, pricing, and amenities.
* **Curated Packages & Budget Estimator:** Interactive guest-count and package calculator computing estimated catering and venue rental totals in INR.
* **Validated Enquiry Flow:** Client- and server-validated enquiry form (`POST /api/enquiries`) with IST past-date protection, honeypot bot filtering, UUID idempotency keys, two-tier rate limiting, and explicit loading, validation, error, and confirmation states.

## Tech Stack & Frameworks

### Core Frameworks, Platform & Services

| Technology / Service | Version / Spec | Role & Rationale |
| :--- | :--- | :--- |
| **Next.js** | `16.4.6` | Full-stack React framework using the App Router, Server Components, Route Handlers (`POST /api/enquiries`), Turbopack bundler, `next/font`, and `next/image` optimization. |
| **React** | `19.3.0` | UI rendering and interactive client state for filtering, venue comparison, drawer navigation, and budget calculation. |
| **TypeScript** | `^5` | Strict static type safety across UI components, venue catalogue data, validation schemas, and database models. |
| **Tailwind CSS** | `4.3.3` | CSS-first utility styling framework (v4) with custom design tokens (`--paper`, `--ink`, `--forest`, `--shadow-float`) defined in `src/app/globals.css`. |
| **shadcn/ui & Radix UI** | `4.23.1` / `1.8.1` | Accessible, WAI-ARIA-compliant UI primitives (`Sheet`, `Select`, `Slider`, `ToggleGroup`, `Button`, `Input`, `Label`, `Textarea`, `Badge`, `Separator`, `Skeleton`, `Sonner`). |
| **Drizzle ORM & Drizzle Kit** | `0.45.4` / `0.31.11` | Type-safe SQL query builder, schema definition with SQL `CHECK` constraints/indexes, and CLI migration workflow (`generate` and `migrate`). |
| **Neon Serverless PostgreSQL** | Serverless (`dev` & `main` branches) | Cloud PostgreSQL with isolated branching (`dev` for local development, `main` for production) and a restricted `app_runtime` role in production. |
| **Vercel** | Region `sin1` (Singapore) | Serverless hosting with Edge Firewall (WAF) IP rate-limiting rules deployed close to Indian users. |
| **Google Fonts** | `Fraunces` & `Hanken Grotesk` | Editorial display serif paired with geometric UI sans-serif, self-hosted automatically via `next/font/google`. |
| **Unsplash** | Free Unsplash License | Curated venue photography served via `images.unsplash.com` allowlist and credited per image. |

### Every Package in `package.json`

| Package | Type | Version | Purpose |
| :--- | :--- | :--- | :--- |
| `next` | dependency | `16.4.6` | App Router framework, server rendering, API route handlers, image/font optimization. |
| `react` | dependency | `19.3.0` | Core React component and hook runtime. |
| `react-dom` | dependency | `19.3.0` | DOM renderer for React 19. |
| `drizzle-orm` | dependency | `0.45.4` | Typed PostgreSQL schema and parameterized query builder. |
| `@neondatabase/serverless` | dependency | `1.2.2` | Stateless HTTP database driver for Neon Postgres in serverless functions. |
| `zod` | dependency | `4.6.7` | Shared client/server schema validation (Zod 4) with custom refinements for capacity, IST dates, and phone numbers. |
| `react-hook-form` | dependency | `7.92.0` | Client-side form state, field registration, and submission lifecycle management. |
| `@hookform/resolvers` | dependency | `7.0.9` | Connects the shared Zod schema to React Hook Form. |
| `motion` | dependency | `14.14.0` | Hardware-accelerated UI animations (`motion/react`) with root `MotionConfig reducedMotion="user"`. |
| `lenis` | dependency | `1.3.29` | Smooth-scrolling controller mounted only on non-touch devices when OS reduced-motion is off. |
| `radix-ui` | dependency | `1.8.1` | Headless accessible primitives powering `src/components/ui/*`. |
| `shadcn` | dependency | `4.23.1` | CLI tooling used to scaffold `src/components/ui/*` components. |
| `class-variance-authority` | dependency | `0.7.1` | Variant-based component class definitions. |
| `cn` | dependency | `0.5.2` | Conditional class-name helper utility. |
| `tw-animate-css` | dependency | `1.4.0` | CSS keyframe utilities for Tailwind CSS v4 component transitions. |
| `lucide-react` | dependency | `1.84.0` | Tree-shakeable icon set used across filters, drawers, cards, and form feedback. |
| `sonner` | dependency | `2.0.8` | Accessible toast notifications. |
| `next-themes` | dependency | `0.4.6` | Theme context peer dependency used by `sonner` and UI primitives. |
| `server-only` | dependency | `0.0.1` | Build-time guard preventing server modules (`db`, `env`, `rate-limit`, `logger`) from entering client bundles. |
| `tailwindcss` | devDependency | `4.3.3` | Tailwind CSS v4 utility engine. |
| `@tailwindcss/turbopack` | devDependency | `4.3.3` | Turbopack CSS loader configured in `next.config.ts`. |
| `drizzle-kit` | devDependency | `0.31.11` | SQL migration generator and runner (`npx drizzle-kit generate` / `migrate`). |
| `dotenv` | devDependency | `18.0.10` | Loads `.env.local` for local Drizzle CLI commands. |
| `typescript` | devDependency | `^5` | TypeScript compiler and strict type-checking. |
| `eslint` | devDependency | `^9` | Code linter invoked via `npm run lint`. |
| `eslint-config-next` | devDependency | `16.4.6` | Next.js 16 ESLint ruleset. |
| `@types/node` | devDependency | `^20` | Node.js TypeScript type definitions. |
| `@types/react` | devDependency | `^19` | React 19 TypeScript type definitions. |
| `@types/react-dom` | devDependency | `^19` | React DOM TypeScript type definitions. |

## Architecture

VenueVista keeps its 15-venue catalogue in typed static TypeScript (`src/data/venues.ts`) so browsing, filtering, comparing, and budget estimation run instantaneously with zero database round-trips or cold-start delays. Submitting an enquiry sends a JSON payload with a client-generated UUID idempotency key to `POST /api/enquiries`, which enforces Origin, Content-Type, and body-size checks, validates fields with the shared Zod schema and IST calendar helper, checks per-IP submission frequency via an HMAC-SHA256 IP hash, and inserts into Neon PostgreSQL over HTTP via Drizzle ORM.

```mermaid
flowchart TD
    Browser["Browser (React 19 + Next.js Client)"]
    StaticData["src/data/venues.ts (15 Fictional Venues)"]
    WAF["Vercel Edge & Firewall (WAF Rate Limit, sin1)"]
    Page["Next.js App Router (SSR / Static HTML)"]
    API["POST /api/enquiries (Route Handler)"]
    Guards["Origin + Content-Type + Size + Zod + IST + Honeypot"]
    DB["Neon PostgreSQL (app_runtime role via Drizzle HTTP)"]

    Browser -->|"GET /"| WAF
    WAF --> Page
    Page -.->|"Reads catalogue"| StaticData
    Browser -.->|"Client filters, compare, estimator"| StaticData
    Browser -->|"POST /api/enquiries (JSON + Idempotency Key)"| WAF
    WAF --> API
    API --> Guards
    Guards --> DB
```

## Folder Structure

```text
venuevista/
├── drizzle/                        # Generated SQL migrations (do not hand-edit)
├── src/
│   ├── app/
│   │   ├── api/enquiries/route.ts  # POST /api/enquiries handler with security controls
│   │   ├── globals.css             # Tailwind CSS v4 @theme tokens & reduced-motion CSS
│   │   ├── layout.tsx              # Root layout, Fraunces & Hanken Grotesk fonts, skip link
│   │   └── page.tsx                # Main landing & explorer page composition
│   ├── components/
│   │   ├── layout/                 # site-header.tsx, site-footer.tsx
│   │   ├── providers/              # app-providers.tsx (MotionConfig), smooth-scroll.tsx (Lenis)
│   │   ├── sections/               # hero, categories, featured-venues, how-it-works, testimonials
│   │   │   ├── compare/            # compare-bar.tsx, compare-table.tsx
│   │   │   ├── enquiry/            # enquiry-section, enquiry-form, field-shell, success-panel
│   │   │   ├── explorer/           # explorer, filter-bar, venue-grid, venue-card, venue-sheet, venue-gallery
│   │   │   └── pricing/            # packages.tsx, budget-estimator.tsx
│   │   ├── shared/                 # arch-image.tsx, reveal.tsx, section-heading.tsx
│   │   └── ui/                     # shadcn/ui Radix primitives
│   ├── data/
│   │   └── venues.ts               # 15 fictional venues with Unsplash image IDs & credits
│   ├── db/
│   │   ├── index.ts                # Neon HTTP + Drizzle client instance
│   │   └── schema.ts               # enquiries table definition, CHECK constraints & indexes
│   ├── lib/
│   │   ├── api-response.ts         # Standardized JSON response & safe error helpers
│   │   ├── env.ts                  # Lazy server-only environment variable validation
│   │   ├── ist.ts                  # Asia/Kolkata calendar date helper
│   │   ├── logger.ts               # Structured server logger (zero PII)
│   │   ├── rate-limit.ts           # HMAC IP hashing & DB sliding-window rate check
│   │   └── validation/enquiry.ts   # Shared Zod 4 enquiry schema & phone/capacity rules
│   └── types/
│       └── venue.ts                # Venue, filter, and enquiry TypeScript interfaces
├── .env.example                    # Environment variable template (placeholders only)
├── drizzle.config.ts               # Drizzle Kit migration configuration
├── next.config.ts                  # CSP, security headers, Turbopack CSS, Unsplash allowlist
└── package.json                    # Scripts and pinned dependencies
```

## Getting Started (Fresh Clone)

### Prerequisites

* **Node.js** 20.9+ and **npm**
* A free **Neon** PostgreSQL project

### Setup Steps

1. **Clone the repository and install exact dependencies:**

   ```bash
   git clone https://github.com/swaraj1105/venuevista.git
   cd venuevista
   npm ci
   ```

2. **Create a Neon project and `dev` branch:**

   * Create a Neon project (`venuevista`) with a child branch named `dev` and copy its PostgreSQL connection string.

3. **Configure `.env.local` from `.env.example`:**

   ```bash
   cp .env.example .env.local
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

   Fill `.env.local` (never commit this file):

   ```env
   DATABASE_URL=YOUR_NEON_DEV_BRANCH_CONNECTION_STRING
   IP_HASH_SECRET=YOUR_64_CHAR_HEX_SECRET
   ```

4. **Generate and apply database migrations:**

   ```bash
   npx drizzle-kit generate
   npx drizzle-kit migrate
   ```

5. **Run lint and start the dev server:**

   ```bash
   npm run lint
   npm run dev
   ```

   Open `http://localhost:3000`.

## Environment Variables

Validated lazily on the server in `src/lib/env.ts` (zero `NEXT_PUBLIC_` secrets).

| Variable | Purpose | Where Used | Server-Only |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | Neon PostgreSQL connection string for Drizzle ORM and migrations | `src/lib/env.ts`, `src/db/index.ts`, `drizzle.config.ts` | Yes |
| `IP_HASH_SECRET` | 32+ byte random hex secret used as an HMAC key to hash client IP addresses for rate limiting | `src/lib/env.ts`, `src/lib/rate-limit.ts` | Yes |

## Database

* **Schema (`src/db/schema.ts`):** `enquiries` table storing `id`, `reference_code`, `venue_id`, server-derived `venue_name`, contact fields (`full_name`, `email`, `phone`), `event_type`, `event_date` (IST date string), `guest_count`, optional `message`, `idempotency_key`, `ip_hash`, and `created_at`.
* **Indexes & Constraints:** Unique index on `idempotency_key`, composite index on `(ip_hash, created_at)`, and SQL `CHECK` constraints on numeric and length bounds.
* **Least-Privilege Role:** In Neon production (`main`), the app connects via a restricted `app_runtime` role granted only `SELECT` and `INSERT` on `enquiries` (`UPDATE`, `DELETE`, `TRUNCATE`, and `DROP` are denied).

## API Contract (`POST /api/enquiries`)

Accepts `application/json` with a matching same-origin `Origin` header.

* **`201 Created`:** Valid enquiry stored; returns `{ referenceCode, venueName }`.
* **`200 OK`:** Duplicate `idempotencyKey`; returns the existing `{ referenceCode, venueName }` without inserting a duplicate row.
* **`400 Bad Request`:** Malformed JSON payload.
* **`403 Forbidden`:** Missing or mismatched `Origin` header.
* **`405 Method Not Allowed`:** Any non-`POST` HTTP method.
* **`413 Payload Too Large`:** Request body exceeds byte limit.
* **`415 Unsupported Media Type`:** `Content-Type` is not `application/json`.
* **`422 Unprocessable Entity`:** Shared Zod validation failed (invalid venue, guest count outside capacity, past IST date, invalid phone/email, or disallowed characters); returns a structured field error map.
* **`429 Too Many Requests`:** Exceeded 3 accepted enquiries per hashed IP per 10 minutes (or blocked by Vercel WAF); includes `Retry-After`.
* **`500` / `503`:** Generic safe error response if server config is missing or Neon is unreachable.

## Security Measures & Honest Trade-Offs

### Implemented Controls

* **Security Headers (`next.config.ts`):** `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`, `Strict-Transport-Security`, and `poweredByHeader: false`.
* **Image Allowlist:** `next/image` permits external images exclusively from `https://images.unsplash.com/**`.
* **API Hardening:** `POST`-only enforcement, same-origin check, JSON `Content-Type` enforcement, body size limit, shared Zod 4 validation, IST calendar date helper (`src/lib/ist.ts`), server-derived `venueName`, hidden `website` honeypot, UUID idempotency key, Vercel WAF rule, and DB-backed HMAC IP rate limiting.
* **Injection, XSS & PII Protection:** Parameterized Drizzle queries, strict input patterns, React default escaping, zero raw HTML injection, no raw IP/User-Agent storage, and PII-free server logs (`src/lib/logger.ts`).

### Honest Trade-Offs

* **CSP `script-src 'unsafe-inline'`:** Next.js App Router requires inline hydration scripts; nonce-based CSP would force every route into dynamic SSR. `unsafe-inline` is kept for scripts (`unsafe-eval` is enabled in development only) and mitigated via React escaping, zero raw HTML injection, and strict input validation.
* **IP Rate-Limit Limitations:** Edge WAF counters are regional (`sin1`), shared NAT/carrier IPs can cause false positives, and the DB limit counts only accepted rows rather than all requests. Production would pair a Redis sliding window with a CAPTCHA.
* **Honeypot Scope:** Filters basic automated form bots (`201` silent drop) but not targeted headless browsers.

## Accessibility & Performance

* **Accessibility:** Semantic landmarks, keyboard skip-to-content link, Radix UI focus management in `Sheet` and `Select`, explicit form labels and error announcements, and full `prefers-reduced-motion` support (`MotionConfig reducedMotion="user"`, CSS media query, and conditional Lenis mounting).
* **Performance:** Static in-memory catalogue, self-hosted `next/font` Google Fonts, `next/image` responsive sizing, and GPU-composited animations (`transform` and `opacity`).

## Deployment (Vercel + Neon)

1. **Neon Production (`main`):** Apply migrations (`npx drizzle-kit migrate`) and connect Vercel using the restricted `app_runtime` role (`SELECT, INSERT` on `enquiries` only).
2. **Vercel (`sin1`):** Deploy `swaraj1105/venuevista` with `DATABASE_URL` and `IP_HASH_SECRET` set in Production Environment Variables, and enable the Vercel Firewall WAF rate-limiting rule on `/api/enquiries`.
3. **Smoke Test:**

   ```bash
   curl -I https://venuevista-ochre.vercel.app
   curl -i https://venuevista-ochre.vercel.app/api/enquiries
   curl -i -X POST -d "a=1" https://venuevista-ochre.vercel.app/api/enquiries
   ```

## Design Decisions & Known Limitations

* **Design:** Editorial warm-paper palette (`--paper`, `--ink`, `--forest`), paired `Fraunces` and `Hanken Grotesk` typography, unboxed editorial layout without heavy drop shadows (only `--shadow-float`), and single-play composited animations.
* **Known Limitations:** Static venue catalogue in code (`src/data/venues.ts`), no email/webhook notifications, no real-time booking calendar availability, ephemeral in-memory compare state, and possible Neon free-tier cold starts after 5 minutes of inactivity (handled via 10s client timeout + safe idempotent retry).

## Credits

* **Venue Photography:** 30 photographs sourced from [Unsplash](https://unsplash.com) under the free Unsplash License and credited per venue in `src/data/venues.ts` and the accompanying AI & External Assets Disclosure.
* **Typography:** `Fraunces` and `Hanken Grotesk` via Google Fonts (`next/font/google`).
* **UI Primitives:** `shadcn/ui` (Radix UI base, MIT License).