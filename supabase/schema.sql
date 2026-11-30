create table if not exists public.site_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.works (
  id bigint generated always as identity primary key,
  display_order integer,
  title text not null,
  type text,
  role text not null,
  result text not null,
  description text,
  cover_url text,
  video_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.accounts (
  id bigint generated always as identity primary key,
  display_order integer,
  platform text not null,
  name text not null,
  followers text not null,
  note text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.skills (
  id bigint generated always as identity primary key,
  display_order integer,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.photos (
  id bigint generated always as identity primary key,
  display_order integer,
  category text not null,
  description text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.games (
  id bigint generated always as identity primary key,
  display_order integer,
  name text not null,
  rank text not null,
  focus text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.experiences (
  id bigint generated always as identity primary key,
  display_order integer,
  type text default 'normal',
  time text not null,
  title text not null,
  meta text,
  "text" text[] not null,
  result text,
  created_at timestamptz not null default now()
);

create table if not exists public.ability_tags (
  id bigint generated always as identity primary key,
  display_order integer,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.contacts (
  id bigint generated always as identity primary key,
  display_order integer,
  label text not null,
  value text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.profile_items (
  id bigint generated always as identity primary key,
  display_order integer,
  section text not null check (section in ('basic', 'interest', 'culture')),
  label text not null,
  value text not null,
  icon text not null default 'icon-variant',
  created_at timestamptz not null default now()
);

create table if not exists public.profile_games (
  id bigint generated always as identity primary key,
  display_order integer,
  key text not null unique,
  label text not null,
  rank text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.profile_media (
  id bigint generated always as identity primary key,
  display_order integer,
  slot text not null unique check (slot in ('avatar', 'life', 'decor')),
  title text not null,
  caption text not null,
  image_url text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.profile_text_blocks (
  id bigint generated always as identity primary key,
  display_order integer,
  key text not null unique check (key in ('intro', 'outro')),
  kicker text not null,
  title text not null,
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.works add column if not exists display_order integer;
alter table public.works add column if not exists type text;
alter table public.works add column if not exists description text;
alter table public.works add column if not exists cover_url text;
alter table public.works add column if not exists video_url text;
alter table public.accounts add column if not exists display_order integer;
alter table public.skills add column if not exists display_order integer;
alter table public.skills add column if not exists description text;
alter table public.photos add column if not exists display_order integer;
alter table public.games add column if not exists display_order integer;
alter table public.profile_items add column if not exists display_order integer;
alter table public.profile_items add column if not exists section text;
alter table public.profile_items add column if not exists label text;
alter table public.profile_items add column if not exists value text;
alter table public.profile_items add column if not exists icon text;
alter table public.profile_games add column if not exists display_order integer;
alter table public.profile_games add column if not exists key text;
alter table public.profile_games add column if not exists label text;
alter table public.profile_games add column if not exists rank text;
alter table public.profile_media add column if not exists display_order integer;
alter table public.profile_media add column if not exists slot text;
alter table public.profile_media add column if not exists title text;
alter table public.profile_media add column if not exists caption text;
alter table public.profile_media add column if not exists image_url text;
alter table public.profile_text_blocks add column if not exists display_order integer;
alter table public.profile_text_blocks add column if not exists key text;
alter table public.profile_text_blocks add column if not exists kicker text;
alter table public.profile_text_blocks add column if not exists title text;
alter table public.profile_text_blocks add column if not exists body text;

alter table public.site_settings enable row level security;
alter table public.works enable row level security;
alter table public.accounts enable row level security;
alter table public.skills enable row level security;
alter table public.photos enable row level security;
alter table public.games enable row level security;
alter table public.experiences enable row level security;
alter table public.ability_tags enable row level security;
alter table public.contacts enable row level security;
alter table public.profile_items enable row level security;
alter table public.profile_games enable row level security;
alter table public.profile_media enable row level security;
alter table public.profile_text_blocks enable row level security;

drop policy if exists "public can read site_settings" on public.site_settings;
drop policy if exists "public can read works" on public.works;
drop policy if exists "public can read accounts" on public.accounts;
drop policy if exists "public can read skills" on public.skills;
drop policy if exists "public can read photos" on public.photos;
drop policy if exists "public can read games" on public.games;
drop policy if exists "public can read experiences" on public.experiences;
drop policy if exists "public can read ability_tags" on public.ability_tags;
drop policy if exists "public can read contacts" on public.contacts;
drop policy if exists "public can read profile_items" on public.profile_items;
drop policy if exists "public can read profile_games" on public.profile_games;
drop policy if exists "public can read profile_media" on public.profile_media;
drop policy if exists "public can read profile_text_blocks" on public.profile_text_blocks;

create policy "public can read site_settings" on public.site_settings for select to anon, authenticated using (true);
create policy "public can read works" on public.works for select to anon, authenticated using (true);
create policy "public can read accounts" on public.accounts for select to anon, authenticated using (true);
create policy "public can read skills" on public.skills for select to anon, authenticated using (true);
create policy "public can read photos" on public.photos for select to anon, authenticated using (true);
create policy "public can read games" on public.games for select to anon, authenticated using (true);
create policy "public can read experiences" on public.experiences for select to anon, authenticated using (true);
create policy "public can read ability_tags" on public.ability_tags for select to anon, authenticated using (true);
create policy "public can read contacts" on public.contacts for select to anon, authenticated using (true);
create policy "public can read profile_items" on public.profile_items for select to anon, authenticated using (true);
create policy "public can read profile_games" on public.profile_games for select to anon, authenticated using (true);
create policy "public can read profile_media" on public.profile_media for select to anon, authenticated using (true);
create policy "public can read profile_text_blocks" on public.profile_text_blocks for select to anon, authenticated using (true);
