

create table if not exists public.about (
  id text primary key,
  image text not null default '',
  image_alt text not null default '',
  caption text not null default '',
  paragraphs text[] not null default '{}',
  themes jsonb not null default '[]'::jsonb,
  facts text[] not null default '{}',
  signoff text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.site_copy (
  id text primary key,
  travel_title text not null default '',
  travel_lead text not null default '',
  travel_body text not null default '',
  travel_signoff text not null default '',
  notes_title text not null default '',
  notes_intro text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.places (
  id uuid primary key default gen_random_uuid(),
  image text not null default '',
  image_alt text not null default '',
  title text not null default '',
  caption text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  category text not null default '',
  title text not null default '',
  description text not null default '',
  topic text not null default 'overview',
  image text not null default '',
  image_alt text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.messages add column if not exists is_read boolean not null default false;

alter table public.site_copy add column if not exists hero_image text not null default '/images/hero.jpg';
alter table public.site_copy add column if not exists contact_image text not null default '/images/contact.jpg';
alter table public.site_copy add column if not exists journey_image text not null default '/images/journey.jpg';
alter table public.site_copy add column if not exists logo_image text not null default '';

create table if not exists public.journey_topics (
  id text primary key,
  label text not null default '',
  title text not null default '',
  body text not null default '',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.journey_topics enable row level security;

alter table public.about enable row level security;
alter table public.site_copy enable row level security;
alter table public.places enable row level security;
alter table public.notes enable row level security;
