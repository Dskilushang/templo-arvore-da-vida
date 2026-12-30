-- 002_evenements_groupes.sql — agenda des événements, groupes de la communauté
-- et demandes d'inscription envoyées depuis le site (pages événements.html / groupes.html).

create table if not exists public.evenements (
  id uuid primary key default gen_random_uuid(),
  titre text not null,
  description text,
  date_event date,
  heure text,
  lieu text,
  publie boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.groupes (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  description text,
  horaire text,
  lieu text,
  responsable text,
  publie boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.inscriptions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('evenement', 'groupe', 'demande')),
  cible_id uuid,
  cible_nom text not null,
  nom text not null,
  email text,
  telephone text,
  message text,
  statut text not null default 'nouveau',
  created_at timestamptz not null default now()
);

alter table public.evenements enable row level security;
alter table public.groupes enable row level security;
alter table public.inscriptions enable row level security;

drop policy if exists "lecture_publique_evenements" on public.evenements;
drop policy if exists "lecture_publique_groupes" on public.groupes;
drop policy if exists "ecriture_admin_evenements" on public.evenements;
drop policy if exists "ecriture_admin_groupes" on public.groupes;
drop policy if exists "insertion_publique_inscriptions" on public.inscriptions;
drop policy if exists "lecture_admin_inscriptions" on public.inscriptions;
drop policy if exists "ecriture_admin_inscriptions" on public.inscriptions;

-- Vitrine : on lit seulement ce qui est publié.
create policy "lecture_publique_evenements" on public.evenements
  for select to anon, authenticated using (publie = true);

create policy "lecture_publique_groupes" on public.groupes
  for select to anon, authenticated using (publie = true);

-- Administrateurs connectés : gestion complète.
create policy "ecriture_admin_evenements" on public.evenements
  for all to authenticated using (true) with check (true);

create policy "ecriture_admin_groupes" on public.groupes
  for all to authenticated using (true) with check (true);

-- Le visiteur peut déposer une demande d'inscription (jamais la lire).
create policy "insertion_publique_inscriptions" on public.inscriptions
  for insert to anon, authenticated with check (statut = 'nouveau');

create policy "lecture_admin_inscriptions" on public.inscriptions
  for select to authenticated using (true);

create policy "ecriture_admin_inscriptions" on public.inscriptions
  for all to authenticated using (true) with check (true);

create index if not exists idx_evenements_date on public.evenements (date_event);
create index if not exists idx_inscriptions_created_at on public.inscriptions (created_at desc);
