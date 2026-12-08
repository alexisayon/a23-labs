# A23 Labs

Plataforma de soluciones digitales (WhatsApp, citas, cotizadores, billing) sobre Next.js + Supabase.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui + next-themes
- Supabase (Auth, PostgreSQL, RLS)
- React Hook Form + Zod
- Recharts + Stripe

## Setup

```bash
npm install
cp .env.example .env.local
```

1. Ejecuta en Supabase SQL Editor:
   - [`supabase/migrations/001_profiles.sql`](supabase/migrations/001_profiles.sql)
   - [`supabase/migrations/002_phase4_modules.sql`](supabase/migrations/002_phase4_modules.sql)
   - [`supabase/migrations/003_billing.sql`](supabase/migrations/003_billing.sql)
2. Completa `.env.local` (Supabase, Stripe, webhooks).
3. En Stripe Dashboard crea Products/Prices y pega los `price_…` en `STRIPE_PRICE_*`.
4. Apunta el webhook de Stripe a `/api/webhooks/stripe` (eventos de checkout, subscription e invoice).
5. `npm run dev`

## Módulos

| Ruta | Descripción |
|------|-------------|
| `/dashboard` | Widgets y gráficos |
| `/dashboard/whatsapp` | Logs + webhook `/api/webhooks/whatsapp` |
| `/dashboard/appointments` | Calendario + sync Google Calendar |
| `/dashboard/quotes` | Wizard + pago Stripe de cotización |
| `/dashboard/billing` | Planes, membresía e historial Stripe |
| `/dashboard/admin` | Solo rol admin |

## Marketing & i18n

- Locales: `/es` (default) and `/en`. `/` redirects once by cookie or `Accept-Language` (bots get a rewrite).
- Niche pages: `/es/rescate-de-software`, `/en/unsupported-software-rescue`, `/es/rediseno-web`, `/en/website-app-redesign`.
- Case studies: `/es/trabajo/[slug]`, `/en/work/[slug]`.
- Privacy: `/es/privacidad`, `/en/privacy`.

### Analytics events (`track`)

| Event | Props |
|-------|--------|
| `cta_click` | `location` (header, hero_*, diagnosis, footer…) |
| `form_start` | `location` |
| `form_submit_success` | `interest` |
| `form_submit_error` | `reason` |
| `project_link_click` | `project`, `target` |
| `contact_channel_click` | `channel`, `location?` |
| `language_change` | `from`, `to` |
| `scroll_depth` | `percent` (25/50/75/100) |

Configure via `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, `NEXT_PUBLIC_POSTHOG_KEY`, or `NEXT_PUBLIC_GA4_ID`. No provider → no scripts / no-op.

### Optional marketing env

See `.env.example` (mirrored in `.env.local.example`) for `NEXT_PUBLIC_BOOKING_URL`, Turnstile, `CONTACT_NOTIFY_WEBHOOK_URL`, analytics, and public contact channels.

### Perf notes (Phase 7)

- Marketing fonts: Space Grotesk (500/600), Inter (400/500), IBM Plex Mono (400/500, not preloaded). All `display: swap`.
- Root layout still loads Geist for auth/dashboard shells.
- Measure LCP/CLS/INP locally: Chrome DevTools → Lighthouse (mobile) on `/es`, or `npx lighthouse http://localhost:3000/es --only-categories=performance --view`.
