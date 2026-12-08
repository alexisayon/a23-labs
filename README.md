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
cp .env.local.example .env.local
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
