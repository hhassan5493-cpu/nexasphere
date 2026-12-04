create table if not exists public.articles (
 id uuid primary key default gen_random_uuid(),
 slug text unique not null,
 category text not null default 'General',
 published boolean not null default false,
 featured boolean not null default false,
 title_en text not null, title_ha text not null default '', title_ar text not null default '',
 excerpt_en text not null default '', excerpt_ha text not null default '', excerpt_ar text not null default '',
 body_en text not null, body_ha text not null default '', body_ar text not null default '',
 created_at timestamptz not null default now()
);
alter table public.articles enable row level security;
create policy "Public can read published articles" on public.articles for select using (published = true);
create policy "Authenticated admins can read all articles" on public.articles for select to authenticated using (true);
create policy "Authenticated admins can insert articles" on public.articles for insert to authenticated with check (true);
create policy "Authenticated admins can update articles" on public.articles for update to authenticated using (true) with check (true);
create policy "Authenticated admins can delete articles" on public.articles for delete to authenticated using (true);
-- Create your admin user in Supabase Dashboard > Authentication > Users.
-- For stricter production security, restrict write policies to a dedicated admin role/user ID.
