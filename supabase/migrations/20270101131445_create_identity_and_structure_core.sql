-- 20270101131445_create_identity_and_structure_core.sql
-- T.A.V. — noyau initial : personnes, comptes liés et structures.
-- Migration additive : aucune table existante ni donnée existante n'est modifiée.

begin;

create table public.personnes (
  id uuid primary key default gen_random_uuid(),
  nom_complet text not null check (length(trim(nom_complet)) > 0),
  nom_affichage text,
  email_contact text,
  telephone text,
  statut_dossier text not null default 'actif'
    check (statut_dossier in ('actif', 'inactif', 'archive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index personnes_email_contact_unique
  on public.personnes (lower(email_contact))
  where email_contact is not null and length(trim(email_contact)) > 0;

create table public.comptes_personnes (
  user_id uuid primary key references auth.users(id) on delete restrict,
  personne_id uuid not null unique references public.personnes(id) on delete restrict,
  lie_par uuid references auth.users(id) on delete set null,
  lie_le timestamptz not null default now(),
  actif boolean not null default true
);

create table public.types_structures (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code = lower(code) and code ~ '^[a-z][a-z0-9_]*$'),
  libelle text not null check (length(trim(libelle)) > 0),
  description text,
  actif boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.structures (
  id uuid primary key default gen_random_uuid(),
  type_structure_id uuid not null references public.types_structures(id) on delete restrict,
  structure_parent_id uuid references public.structures(id) on delete restrict,
  code text unique,
  slug text not null unique check (slug = lower(slug) and slug ~ '^[a-z0-9]+([_-][a-z0-9]+)*$'),
  nom text not null check (length(trim(nom)) > 0),
  description text,
  statut text not null default 'en_preparation'
    check (statut in ('en_preparation', 'active', 'suspendue', 'fermee')),
  visible_publiquement boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (structure_parent_id is null or structure_parent_id <> id)
);

create index structures_parent_idx on public.structures(structure_parent_id);
create index structures_type_idx on public.structures(type_structure_id);
create index comptes_personnes_personne_idx on public.comptes_personnes(personne_id);

alter table public.personnes enable row level security;
alter table public.comptes_personnes enable row level security;
alter table public.types_structures enable row level security;
alter table public.structures enable row level security;

revoke all on public.personnes, public.comptes_personnes, public.types_structures, public.structures from anon;
revoke all on public.personnes, public.comptes_personnes, public.types_structures, public.structures from authenticated;
grant select, insert, update, delete on public.personnes, public.comptes_personnes, public.types_structures, public.structures to authenticated;

create policy tav_admin_all_personnes on public.personnes
  for all to authenticated
  using (auth.uid() in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ))
  with check (auth.uid() in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ));

create policy tav_admin_all_comptes_personnes on public.comptes_personnes
  for all to authenticated
  using (auth.uid() in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ))
  with check (auth.uid() in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ));

create policy tav_admin_all_types_structures on public.types_structures
  for all to authenticated
  using (auth.uid() in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ))
  with check (auth.uid() in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ));

create policy tav_admin_all_structures on public.structures
  for all to authenticated
  using (auth.uid() in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ))
  with check (auth.uid() in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ));

commit;
