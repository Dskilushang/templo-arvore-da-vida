-- 20270101132322_create_affiliation_workflow.sql
-- T.A.V. — demandes d'admission et registre des affiliations.
-- Les demandes sont personnelles; aucune affiliation ni permission n'est créée automatiquement.
-- Les décisions restent bloquées jusqu'à la mise en place des autorités habilitées.

begin;

create table public.demandes_affiliation (
  id uuid primary key default gen_random_uuid(),
  demandeur_user_id uuid not null references auth.users(id) on delete restrict,
  personne_id uuid references public.personnes(id) on delete restrict,
  structure_id uuid not null references public.structures(id) on delete restrict,
  motif text,
  statut text not null default 'soumise'
    check (statut in ('soumise', 'en_examen', 'acceptee', 'refusee', 'annulee')),
  examinee_par uuid references auth.users(id) on delete set null,
  examinee_le timestamptz,
  decidee_par uuid references auth.users(id) on delete set null,
  decidee_le timestamptz,
  note_decision text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    (statut in ('acceptee', 'refusee') and decidee_par is not null and decidee_le is not null)
    or statut not in ('acceptee', 'refusee')
  )
);

create unique index demandes_affiliation_pending_unique
  on public.demandes_affiliation (demandeur_user_id, structure_id)
  where statut in ('soumise', 'en_examen');

create index demandes_affiliation_structure_idx
  on public.demandes_affiliation (structure_id, statut);

create table public.affiliations (
  id uuid primary key default gen_random_uuid(),
  personne_id uuid not null references public.personnes(id) on delete restrict,
  structure_id uuid not null references public.structures(id) on delete restrict,
  demande_id uuid unique references public.demandes_affiliation(id) on delete restrict,
  statut text not null default 'active'
    check (statut in ('active', 'suspendue', 'terminee')),
  validee_par uuid not null references auth.users(id) on delete restrict,
  validee_le timestamptz not null default now(),
  debut_le date not null default current_date,
  fin_le date,
  motif_fin text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (fin_le is null or fin_le >= debut_le)
);

create unique index affiliations_personne_structure_active_unique
  on public.affiliations (personne_id, structure_id)
  where statut = 'active';

create index affiliations_structure_idx
  on public.affiliations (structure_id, statut);
create index affiliations_personne_idx
  on public.affiliations (personne_id, statut);

alter table public.demandes_affiliation enable row level security;
alter table public.affiliations enable row level security;

revoke all on public.demandes_affiliation, public.affiliations from anon;
revoke all on public.demandes_affiliation, public.affiliations from authenticated;

grant select, insert on public.demandes_affiliation to authenticated;
grant select on public.affiliations to authenticated;

create policy demandes_affiliation_insert_own
  on public.demandes_affiliation
  for insert to authenticated
  with check (
    demandeur_user_id = (select auth.uid())
    and personne_id is null
    and statut = 'soumise'
    and examinee_par is null
    and examinee_le is null
    and decidee_par is null
    and decidee_le is null
    and note_decision is null
  );

create policy demandes_affiliation_select_own
  on public.demandes_affiliation
  for select to authenticated
  using (demandeur_user_id = (select auth.uid()));

create policy demandes_affiliation_admin_read
  on public.demandes_affiliation
  for select to authenticated
  using ((select auth.uid()) in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ));

-- Aucun droit de lecture ou d'écriture n'est ouvert sur le registre affiliations
-- avant la modélisation des autorités et permissions de validation.

commit;
