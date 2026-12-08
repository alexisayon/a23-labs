-- A23 Labs Fase 4: WhatsApp, appointments, quotes

-- Helpers reused from 001_profiles.sql (is_admin)

create type public.message_direction as enum ('inbound', 'outbound');
create type public.appointment_status as enum ('scheduled', 'confirmed', 'cancelled', 'completed');
create type public.quote_status as enum ('draft', 'sent', 'accepted', 'rejected');

-- WhatsApp message logs
create table public.whatsapp_messages (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users (id) on delete set null,
  direction public.message_direction not null,
  phone text not null,
  contact_name text,
  body text not null,
  external_id text,
  provider text not null default 'evolution',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index whatsapp_messages_created_at_idx on public.whatsapp_messages (created_at desc);
create index whatsapp_messages_owner_id_idx on public.whatsapp_messages (owner_id);
create index whatsapp_messages_phone_idx on public.whatsapp_messages (phone);

alter table public.whatsapp_messages enable row level security;

create policy "whatsapp_select_own_or_admin"
  on public.whatsapp_messages
  for select
  to authenticated
  using (owner_id = auth.uid() or public.is_admin());

create policy "whatsapp_insert_own_or_admin"
  on public.whatsapp_messages
  for insert
  to authenticated
  with check (owner_id = auth.uid() or public.is_admin());

-- Appointments
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  description text,
  client_name text not null,
  client_email text,
  client_phone text,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status public.appointment_status not null default 'scheduled',
  google_event_id text,
  created_at timestamptz not null default now(),
  constraint appointments_ends_after_starts check (ends_at > starts_at)
);

create index appointments_owner_id_idx on public.appointments (owner_id);
create index appointments_starts_at_idx on public.appointments (starts_at);

alter table public.appointments enable row level security;

create policy "appointments_select_own_or_admin"
  on public.appointments
  for select
  to authenticated
  using (owner_id = auth.uid() or public.is_admin());

create policy "appointments_insert_own"
  on public.appointments
  for insert
  to authenticated
  with check (owner_id = auth.uid() or public.is_admin());

create policy "appointments_update_own_or_admin"
  on public.appointments
  for update
  to authenticated
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

create policy "appointments_delete_own_or_admin"
  on public.appointments
  for delete
  to authenticated
  using (owner_id = auth.uid() or public.is_admin());

-- Quotes
create table public.quotes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  client_name text not null,
  client_email text,
  service_type text not null,
  package_tier text not null,
  hours numeric(10, 2) not null default 0,
  hourly_rate numeric(12, 2) not null default 0,
  addons jsonb not null default '[]'::jsonb,
  subtotal numeric(12, 2) not null default 0,
  tax_rate numeric(5, 2) not null default 16,
  tax_amount numeric(12, 2) not null default 0,
  total numeric(12, 2) not null default 0,
  notes text,
  status public.quote_status not null default 'draft',
  created_at timestamptz not null default now()
);

create index quotes_owner_id_idx on public.quotes (owner_id);
create index quotes_created_at_idx on public.quotes (created_at desc);

alter table public.quotes enable row level security;

create policy "quotes_select_own_or_admin"
  on public.quotes
  for select
  to authenticated
  using (owner_id = auth.uid() or public.is_admin());

create policy "quotes_insert_own"
  on public.quotes
  for insert
  to authenticated
  with check (owner_id = auth.uid() or public.is_admin());

create policy "quotes_update_own_or_admin"
  on public.quotes
  for update
  to authenticated
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

create policy "quotes_delete_own_or_admin"
  on public.quotes
  for delete
  to authenticated
  using (owner_id = auth.uid() or public.is_admin());
