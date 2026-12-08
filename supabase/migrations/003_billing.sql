-- A23 Labs Fase 5: Billing / memberships / payments (Stripe)

create type public.membership_plan as enum ('free', 'starter', 'growth', 'scale');
create type public.membership_status as enum (
  'inactive',
  'trialing',
  'active',
  'past_due',
  'canceled',
  'unpaid'
);
create type public.payment_status as enum ('pending', 'succeeded', 'failed', 'refunded');

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  plan public.membership_plan not null default 'free',
  status public.membership_status not null default 'inactive',
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  stripe_price_id text,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index memberships_status_idx on public.memberships (status);
create index memberships_stripe_customer_id_idx on public.memberships (stripe_customer_id);

alter table public.memberships enable row level security;

create policy "memberships_select_own_or_admin"
  on public.memberships
  for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- Writes only via service role / webhooks (no insert/update policies for authenticated)

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  membership_id uuid references public.memberships (id) on delete set null,
  quote_id uuid references public.quotes (id) on delete set null,
  amount numeric(12, 2) not null,
  currency text not null default 'mxn',
  status public.payment_status not null default 'pending',
  stripe_checkout_session_id text unique,
  stripe_payment_intent_id text,
  stripe_invoice_id text,
  description text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index payments_user_id_idx on public.payments (user_id);
create index payments_created_at_idx on public.payments (created_at desc);

alter table public.payments enable row level security;

create policy "payments_select_own_or_admin"
  on public.payments
  for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- Ensure every new profile gets a free membership row
create or replace function public.handle_new_membership()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.memberships (user_id, plan, status)
  values (new.id, 'free', 'inactive')
  on conflict (user_id) do nothing;
  return new;
end;
$$;

create trigger on_profile_created_membership
  after insert on public.profiles
  for each row
  execute function public.handle_new_membership();

-- Backfill memberships for existing profiles
insert into public.memberships (user_id, plan, status)
select id, 'free', 'inactive'
from public.profiles
on conflict (user_id) do nothing;
