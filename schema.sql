-- Run this SQL in Supabase SQL Editor.
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  role text not null check (role in ('employer','candidate','artist','guest')),
  full_name text not null,
  email text not null,
  phone text not null,
  organization text,
  details text,
  created_at timestamptz not null default now()
);

alter table public.registrations enable row level security;

-- Public visitors may submit registrations, but cannot read registration records.
create policy "Public can submit registrations"
on public.registrations for insert
to anon, authenticated
with check (
  role in ('employer','candidate','artist','guest')
  and length(trim(full_name)) between 2 and 120
  and length(trim(email)) between 5 and 254
  and length(trim(phone)) between 7 and 25
);

-- No public SELECT policy is intentionally created.
