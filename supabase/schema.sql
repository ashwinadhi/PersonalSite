-- Run this once in the Supabase SQL editor.
-- The app talks to these tables with the service role key, so public access stays closed.

create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  years text not null default '',
  role text not null default '',
  context text not null default '',
  summary text not null default '',
  points text[] not null default '{}',
  tools text[] not null default '{}',
  topics text[] not null default '{overview}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  description text not null default '',
  problem text not null default '',
  technologies text[] not null default '{}',
  href text not null default '',
  image text not null default '',
  image_alt text not null default '',
  tone text not null default 'dark' check (tone in ('dark', 'light')),
  topics text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_meta (
  id text primary key,
  seeded boolean not null default false,
  seeded_at timestamptz
);

alter table public.experience enable row level security;
alter table public.projects enable row level security;
alter table public.messages enable row level security;
alter table public.portfolio_meta enable row level security;

insert into public.experience (years, role, context, summary, points, tools, topics, sort_order)
select years, role, context, summary, points, tools, topics, sort_order
from (
  values
    (
      'Dec 2024 - Present',
      'Associate QA Engineer',
      'Dish Media Network',
      '',
      array[
        'Developed and maintained automated test scripts using Selenium and Cypress',
        'Performed API testing using Postman and Python requests library',
        'Collaborated with developers to identify and resolve issues early in the development cycle'
      ]::text[],
      array['Selenium', 'Cypress', 'Postman', 'Python']::text[],
      array['overview', 'api', 'automation', 'agile']::text[],
      0
    ),
    (
      'March 2023 - Dec 2023',
      'Software QA',
      'Cerotid Inc.',
      '',
      array[
        'Executed manual test cases for web applications',
        'Documented and reported bugs using JIRA',
        'Assisted in creating test documentation including test plans and test cases'
      ]::text[],
      array['JIRA']::text[],
      array['overview', 'manual', 'agile']::text[],
      1
    ),
    (
      'Jan 2022 - Feb 2024',
      'Senior Consultant Team Manager',
      'Cerotid Inc.',
      '',
      array[
        'Led a team of 20+ consultants, driving strategic initiatives and enhancing team performance through mentorship, training, and process optimization.',
        'Successfully managed consulting projects, ensuring on-time delivery, client satisfaction, and measurable business impact across industries such as Health Sector and IT Consulting Firm.',
        'Implemented data-driven strategies that improved efficiency by 75%, optimized workflows, and enhanced client ROI through analytics and performance tracking.'
      ]::text[],
      array[]::text[],
      array['overview']::text[],
      2
    )
) as starter(years, role, context, summary, points, tools, topics, sort_order)
where not exists (select 1 from public.experience);

insert into public.projects (name, description, problem, technologies, href, image, image_alt, tone, topics, sort_order)
select name, description, problem, technologies, href, image, image_alt, tone, topics, sort_order
from (
  values
    (
      'E-commerce Test Automation Framework',
      'Developed a comprehensive test automation framework for an e-commerce platform using Selenium and JavaScript.',
      '',
      array['Selenium', 'JavaScript', 'Jenkins']::text[],
      'https://github.com/ashwinadhi',
      '/images/project-auto.jpg',
      'A laptop on a wooden desk with code on the screen',
      'dark',
      array['automation']::text[],
      0
    ),
    (
      'API Testing Suite',
      'Created an automated API testing suite using Postman and Newman for a financial services application.',
      '',
      array['Postman', 'Newman', 'GitHub Actions']::text[],
      'https://github.com/ashwinadhi',
      '/images/project-api.jpg',
      'A laptop and notebook arranged on a work desk',
      'light',
      array['api']::text[],
      1
    )
) as starter(name, description, problem, technologies, href, image, image_alt, tone, topics, sort_order)
where not exists (select 1 from public.projects);

insert into public.portfolio_meta (id, seeded, seeded_at)
values ('portfolio', true, now())
on conflict (id) do update set seeded = true, seeded_at = excluded.seeded_at;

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
