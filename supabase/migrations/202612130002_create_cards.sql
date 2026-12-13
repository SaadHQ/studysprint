create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  front varchar(200) not null,
  back varchar(200) not null,
  box smallint not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cards_front_not_blank check (length(trim(front)) > 0),
  constraint cards_back_not_blank check (length(trim(back)) > 0),
  constraint cards_box_range check (box between 1 and 5)
);

create index if not exists cards_deck_box_created_id_idx
  on public.cards (deck_id, box, created_at, id);

create or replace function public.set_cards_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger cards_set_updated_at
before update on public.cards
for each row execute function public.set_cards_updated_at();

alter table public.cards enable row level security;

-- No policies are defined. Direct anonymous access remains denied.
