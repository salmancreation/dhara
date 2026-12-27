create extension if not exists vector;
create extension if not exists pg_trgm;

create table acts (
  id bigint generated always as identity primary key,
  bdlaws_id int unique,
  title_original text not null,
  title_bn text not null,
  short_names text[] not null default '{}',
  act_number text,
  year int not null,
  original_language text not null check (original_language in ('bn','en','mixed')),
  status text not null check (status in ('in_force','repealed','unknown')),
  repealed_by_act_id bigint references acts(id),
  schedule_missing boolean not null default false,
  source_url text not null,
  last_checked_at timestamptz not null
);

create table source_snapshots (
  id bigint generated always as identity primary key,
  act_id bigint references acts(id),
  url text not null,
  storage_path text not null,
  sha256 text not null,
  fetched_at timestamptz not null default now()
);

create table sections (
  id bigint generated always as identity primary key,
  act_id bigint not null references acts(id),
  bdlaws_section_id int,
  number text not null,
  number_normalized text not null,
  part_title text,
  chapter_title text,
  sort_order int not null,
  unique (act_id, number_normalized)
);

create table section_versions (
  id bigint generated always as identity primary key,
  section_id bigint not null references sections(id),
  snapshot_id bigint not null references source_snapshots(id),
  heading_original text,
  text_original text not null,
  footnotes jsonb not null default '[]',
  status text not null check (status in ('in_force','omitted','repealed')),
  effective_from date,
  is_current boolean not null default true,
  sha256 text not null,
  created_at timestamptz not null default now()
);
create unique index one_current_version on section_versions(section_id) where is_current;

create table translations (
  id bigint generated always as identity primary key,
  section_version_id bigint not null references section_versions(id),
  kind text not null check (kind in ('full','plain')),
  heading_bn text,
  text_bn text not null,
  review_status text not null default 'qa_failed'
    check (review_status in ('qa_failed','machine','lawyer_verified','needs_review')),
  reviewer_name text,
  reviewed_at timestamptz,
  unique (section_version_id, kind)
);

create table search_chunks (
  id bigint generated always as identity primary key,
  section_version_id bigint not null references section_versions(id) on delete cascade,
  content text not null,
  tsv tsvector generated always as (to_tsvector('simple', content)) stored,
  embedding vector(1024)
);
create index on search_chunks using gin (tsv);
create index on search_chunks using gin (content gin_trgm_ops);
create index on search_chunks using hnsw (embedding vector_cosine_ops);

create table topics (
  id bigint generated always as identity primary key,
  parent_id bigint references topics(id),
  slug text unique not null,
  title_bn text not null,
  sort_order int not null default 0
);

create table articles (
  id bigint generated always as identity primary key,
  topic_id bigint not null references topics(id),
  kind text not null check (kind in ('guide','faq')),
  slug text unique not null,
  title_bn text not null,
  body jsonb not null,
  review_status text not null default 'draft'
    check (review_status in ('draft','published','needs_review')),
  reviewer_name text,
  reviewed_at timestamptz
);

create table article_sections (
  article_id bigint references articles(id) on delete cascade,
  section_id bigint references sections(id),
  primary key (article_id, section_id)
);

create table glossary (
  id bigint generated always as identity primary key,
  term_en text not null,
  term_bn text not null,
  explanation_bn text not null,
  synonyms text[] not null default '{}',
  approved boolean not null default false
);

create table help_contacts (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('hotline','legal_aid_office')),
  name_bn text not null,
  phone text,
  address_bn text,
  division text,
  district text,
  source_url text,
  verified_at timestamptz not null
);

create table limitation_rules (
  id bigint generated always as identity primary key,
  article_number text not null,
  description_bn text not null,
  period_value int not null,
  period_unit text not null check (period_unit in ('day','month','year')),
  starts_from_bn text not null,
  source_snapshot_id bigint not null references source_snapshots(id),
  verified_by text,
  enabled boolean not null default false,
  check (not enabled or verified_by is not null)
);

create table feedback (
  id bigint generated always as identity primary key,
  section_version_ids bigint[] not null default '{}',
  verdict text not null check (verdict in ('helpful','wrong')),
  note text,
  shared_question text,
  created_at timestamptz not null default now()
);

-- সব table-এ RLS
alter table acts enable row level security;
alter table source_snapshots enable row level security;
alter table sections enable row level security;
alter table section_versions enable row level security;
alter table translations enable row level security;
alter table search_chunks enable row level security;
alter table topics enable row level security;
alter table articles enable row level security;
alter table article_sections enable row level security;
alter table glossary enable row level security;
alter table help_contacts enable row level security;
alter table limitation_rules enable row level security;
alter table feedback enable row level security;

create policy public_read on acts for select using (true);
create policy public_read on sections for select using (true);
create policy public_read on section_versions for select using (true);
create policy public_read on search_chunks for select using (true);
create policy public_read on topics for select using (true);
create policy public_read on glossary for select using (approved);
create policy public_read on help_contacts for select using (true);
create policy public_read on translations for select using (review_status in ('machine','lawyer_verified'));
create policy public_read on articles for select using (review_status = 'published');
create policy public_read on article_sections for select using (
  exists (select 1 from articles a where a.id = article_id and a.review_status = 'published'));
