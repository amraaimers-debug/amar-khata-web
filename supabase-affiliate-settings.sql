-- Run this once in Supabase Dashboard -> SQL Editor.
-- It adds editable affiliate settings and a public image bucket.

create table if not exists public.site_settings (
  id integer primary key check (id = 1),
  avatar_url text,
  affiliate_url text not null default '',
  affiliate_image_url text not null default '',
  affiliate_label text not null default '১০ মিনিট স্কুলের কোর্স দেখুন'
);

alter table public.site_settings add column if not exists avatar_url text;
alter table public.site_settings add column if not exists affiliate_url text not null default '';
alter table public.site_settings add column if not exists affiliate_image_url text not null default '';
alter table public.site_settings add column if not exists affiliate_label text not null default '১০ মিনিট স্কুলের কোর্স দেখুন';

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

alter table public.site_settings enable row level security;
grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select to anon, authenticated using (true);

drop policy if exists "Authenticated users can update site settings" on public.site_settings;
create policy "Authenticated users can update site settings"
  on public.site_settings for update to authenticated using (id = 1) with check (id = 1);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-assets', 'site-assets', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Authenticated users can upload site assets" on storage.objects;
create policy "Authenticated users can upload site assets"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'site-assets');

drop policy if exists "Authenticated users can update site assets" on storage.objects;
create policy "Authenticated users can update site assets"
  on storage.objects for update to authenticated
  using (bucket_id = 'site-assets') with check (bucket_id = 'site-assets');

drop policy if exists "Authenticated users can delete site assets" on storage.objects;
create policy "Authenticated users can delete site assets"
  on storage.objects for delete to authenticated
  using (bucket_id = 'site-assets');
