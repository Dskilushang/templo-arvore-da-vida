-- 004_contenu_site.sql — « contenu du site » modifiable depuis l'administration.
-- Un enregistrement par texte (clé + langue), plus une table de réglages
-- (coordonnées, identité, listes). Lecture publique, écriture réservée aux
-- utilisateurs connectés (administration).

create table if not exists public.contenu_site (
  id uuid primary key default gen_random_uuid(),
  cle text not null,
  langue text not null default 'pt',
  valeur text not null default '',
  updated_at timestamptz not null default now(),
  unique (cle, langue)
);

create table if not exists public.reglages (
  id uuid primary key default gen_random_uuid(),
  cle text not null unique,
  valeur jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.contenu_site enable row level security;
alter table public.reglages enable row level security;

drop policy if exists "lecture_publique_contenu_site" on public.contenu_site;
drop policy if exists "ecriture_admin_contenu_site" on public.contenu_site;
drop policy if exists "lecture_publique_reglages" on public.reglages;
drop policy if exists "ecriture_admin_reglages" on public.reglages;

-- Lecture publique (le site vitrine affiche ces textes)
create policy "lecture_publique_contenu_site" on public.contenu_site
  for select to anon, authenticated using (true);

-- Écriture : uniquement un utilisateur connecté (compte d'administration)
create policy "ecriture_admin_contenu_site" on public.contenu_site
  for all to authenticated using (true) with check (true);

create policy "lecture_publique_reglages" on public.reglages
  for select to anon, authenticated using (true);

create policy "ecriture_admin_reglages" on public.reglages
  for all to authenticated using (true) with check (true);

-- Accès en lecture/écriture pour le rôle authenticated (utile si la table
-- est interrogée avec la clé publishable + session)
grant select on public.contenu_site to anon, authenticated;
grant insert, update, delete on public.contenu_site to authenticated;
grant select on public.reglages to anon, authenticated;
grant insert, update, delete on public.reglages to authenticated;
