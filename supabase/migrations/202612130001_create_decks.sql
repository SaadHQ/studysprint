create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  title varchar(100) not null,
  created_at timestamptz not null default now(),
  constraint decks_title_not_blank check (length(trim(title)) > 0)
);

alter table public.decks enable row level security;

-- No anon policies are defined. Direct anonymous reads and writes are denied.
