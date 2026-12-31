-- DigitalCrochet Admin Dashboard — run ONCE in Supabase Dashboard > SQL Editor.
-- Then seed your email (last section) and optionally run seed.sql (current catalog).
-- Security model: public may READ live/coming products and INSERT anonymous
-- visit/click events only. Only the allowlisted Gmail (magic-link sign-in
-- via Supabase Auth email) may write. Enable Authentication > Providers >
-- Email, and add the /admin/ URL to Authentication > URL Configuration >
-- Redirect URLs. No password exists anywhere.

create extension if not exists pgcrypto;

-- 1) Allowlist: exactly the owner's Gmail. No password exists anywhere.
create table if not exists public.admin_allowlist (
  email text primary key check (email = lower(email) and email like '%@%')
);
alter table public.admin_allowlist enable row level security;
-- No policies on purpose: only the SQL editor / service role can touch it.

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admin_allowlist
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 2) Products (mirrors src/content/products frontmatter)
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 90),
  title text not null check (char_length(title) between 1 and 160),
  description text not null default '' check (char_length(description) <= 600),
  price numeric(8,2) check (price is null or price > 0),
  category text not null default 'Crochet Patterns' check (char_length(category) <= 80),
  image text not null default '' check (char_length(image) <= 500),
  gallery text[] not null default '{}',
  gumroad text check (gumroad is null or gumroad like 'https://%gumroad.com/%'),
  status text not null default 'draft' check (status in ('live','coming','draft')),
  sort int not null default 99,
  level text not null default 'Beginner',
  pages text not null default '',
  materials text not null default '',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'live' or (price is not null and gumroad is not null))
);
alter table public.products enable row level security;

drop policy if exists "public read published" on public.products;
create policy "public read published" on public.products
  for select to anon, authenticated using (status in ('live','coming') or public.is_admin());
drop policy if exists "admin insert" on public.products;
create policy "admin insert" on public.products
  for insert to authenticated with check (public.is_admin());
drop policy if exists "admin update" on public.products;
create policy "admin update" on public.products
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin delete" on public.products;
create policy "admin delete" on public.products
  for delete to authenticated using (public.is_admin());

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products
  for each row execute function public.touch_updated_at();

-- 3) Anonymous stats: visits + Gumroad outbound clicks. No personal data,
--    no cookies, no IP stored by us (path + product slug + referrer host only).
create table if not exists public.events (
  id bigint generated always as identity primary key,
  type text not null check (type in ('visit','gumroad_click')),
  path text not null default '/' check (char_length(path) <= 300),
  product_slug text check (product_slug is null or char_length(product_slug) <= 90),
  referrer_host text check (referrer_host is null or char_length(referrer_host) <= 120),
  created_at timestamptz not null default now()
);
create index if not exists events_created_idx on public.events (created_at desc);
create index if not exists events_type_slug_idx on public.events (type, product_slug);
alter table public.events enable row level security;

drop policy if exists "public insert events" on public.events;
create policy "public insert events" on public.events
  for insert to anon, authenticated with check (true);
drop policy if exists "admin read events" on public.events;
create policy "admin read events" on public.events
  for select to authenticated using (public.is_admin());
-- No update/delete policies: stats cannot be edited from the browser.

-- 4) Image uploads from /admin/ (public read, admin-only write)
insert into storage.buckets (id, name, public)
values ('product-images','product-images', true)
on conflict (id) do nothing;
drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'product-images');
drop policy if exists "admin upload product images" on storage.objects;
create policy "admin upload product images" on storage.objects
  for insert to authenticated with check (bucket_id = 'product-images' and public.is_admin());
drop policy if exists "admin replace product images" on storage.objects;
create policy "admin replace product images" on storage.objects
  for update to authenticated using (bucket_id = 'product-images' and public.is_admin());
drop policy if exists "admin delete product images" on storage.objects;
create policy "admin delete product images" on storage.objects
  for delete to authenticated using (bucket_id = 'product-images' and public.is_admin());

-- 5) The ONE admin Gmail (magic link is sent only to this address in the UI;
--    this allowlist is the real enforcement).
insert into public.admin_allowlist (email) values ('mohamedelhajri00000@gmail.com')
on conflict (email) do nothing;
