-- 20270101132940_institutional_authority_access_model.sql
-- T.A.V. — fonctions, nominations, délégations, avis et règles d'admission.
-- Tables verrouillées côté client jusqu'à la mise en place d'un canal vérifiant
-- l'autorité du Leadership visionnaire et les délégations formellement accordées.

begin;

create table public.fonctions (
  id uuid primary key default gen_random_uuid(),
  structure_id uuid not null references public.structures(id) on delete restrict,
  code text not null check (code = lower(code) and code ~ '^[a-z][a-z0-9_]*$'),
  intitule text not null check (length(trim(intitule)) > 0),
  nature text not null check (nature in ('spirituelle','administrative','operationnelle','autre')),
  description text,
  actif boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint fonctions_structure_code_unique unique (structure_id, code),
  constraint fonctions_id_structure_unique unique (id, structure_id)
);

create table public.nominations (
  id uuid primary key default gen_random_uuid(),
  personne_id uuid not null references public.personnes(id) on delete restrict,
  structure_id uuid not null references public.structures(id) on delete restrict,
  fonction_id uuid not null,
  statut text not null default 'proposee'
    check (statut in ('proposee','validee','active','terminee','annulee')),
  autorite_decision_user_id uuid references auth.users(id) on delete restrict,
  date_decision timestamptz,
  date_debut date,
  date_fin date,
  reference_acte text,
  document_path text,
  motif text,
  cree_par uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint nominations_fonction_structure_fk
    foreign key (fonction_id, structure_id)
    references public.fonctions(id, structure_id) on delete restrict,
  constraint nominations_dates_valides
    check (date_fin is null or date_debut is null or date_fin >= date_debut),
  constraint nominations_decision_requise
    check (
      (statut in ('validee','active','terminee')
       and autorite_decision_user_id is not null and date_decision is not null)
      or statut in ('proposee','annulee')
    )
);

create unique index nominations_actives_personne_fonction_unique
  on public.nominations(personne_id, fonction_id, structure_id)
  where statut = 'active';
create index nominations_structure_statut_idx on public.nominations(structure_id, statut);
create index nominations_personne_idx on public.nominations(personne_id);

create table public.catalogue_permissions (
  code text primary key check (code = lower(code) and code ~ '^[a-z][a-z0-9_.]*$'),
  libelle text not null check (length(trim(libelle)) > 0),
  description text,
  categorie text not null,
  delegable boolean not null default false,
  sensible boolean not null default true,
  actif boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.delegations_permissions (
  id uuid primary key default gen_random_uuid(),
  autorite_emettrice_user_id uuid not null references auth.users(id) on delete restrict,
  delegataire_user_id uuid not null references auth.users(id) on delete restrict,
  structure_id uuid not null references public.structures(id) on delete restrict,
  permission_code text not null references public.catalogue_permissions(code) on delete restrict,
  statut text not null default 'active'
    check (statut in ('active','revoquee','expiree')),
  debut_le date not null default current_date,
  fin_le date,
  reference_decision text,
  motif text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint delegations_acteurs_distincts check (autorite_emettrice_user_id <> delegataire_user_id),
  constraint delegations_dates_valides check (fin_le is null or fin_le >= debut_le)
);

create unique index delegations_permissions_actives_unique
  on public.delegations_permissions(delegataire_user_id, structure_id, permission_code)
  where statut = 'active';
create index delegations_autorite_idx on public.delegations_permissions(autorite_emettrice_user_id);
create index delegations_structure_idx on public.delegations_permissions(structure_id, statut);

create table public.avis_affiliation (
  id uuid primary key default gen_random_uuid(),
  demande_id uuid not null references public.demandes_affiliation(id) on delete restrict,
  auteur_user_id uuid not null references auth.users(id) on delete restrict,
  avis text not null check (avis in ('favorable','defavorable','reserve')),
  commentaire text,
  created_at timestamptz not null default now()
);
create index avis_affiliation_demande_idx on public.avis_affiliation(demande_id, created_at);
create index avis_affiliation_auteur_idx on public.avis_affiliation(auteur_user_id);

create table public.regles_admission_structures (
  structure_id uuid primary key references public.structures(id) on delete restrict,
  mode_autorite text not null default 'non_definie'
    check (mode_autorite in ('non_definie','leadership','delegation_formelle','autre_decision_formalisee')),
  configuree_par uuid references auth.users(id) on delete restrict,
  configuree_le timestamptz,
  reference_decision text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint regle_admission_configuration_coherente check (
    (mode_autorite = 'non_definie' and configuree_par is null and configuree_le is null)
    or
    (mode_autorite <> 'non_definie' and configuree_par is not null and configuree_le is not null)
  )
);

create table public.journal_autorite (
  id bigint generated always as identity primary key,
  acteur_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  cible_type text not null,
  cible_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index journal_autorite_cible_idx on public.journal_autorite(cible_type, cible_id, created_at);
create index journal_autorite_acteur_idx on public.journal_autorite(acteur_user_id, created_at);

alter table public.fonctions enable row level security;
alter table public.nominations enable row level security;
alter table public.catalogue_permissions enable row level security;
alter table public.delegations_permissions enable row level security;
alter table public.avis_affiliation enable row level security;
alter table public.regles_admission_structures enable row level security;
alter table public.journal_autorite enable row level security;

revoke all on public.fonctions, public.nominations, public.catalogue_permissions,
  public.delegations_permissions, public.avis_affiliation,
  public.regles_admission_structures, public.journal_autorite
from anon, authenticated;

comment on table public.fonctions is
  'Catalogue des fonctions par structure; aucune fonction officielle n''est préchargée.';
comment on table public.nominations is
  'Historique des nominations; les écritures attendent un canal vérifiant l''autorité du Leadership visionnaire.';
comment on table public.delegations_permissions is
  'Délégations explicites et limitées par structure; aucune délégation n''est créée automatiquement.';
comment on table public.avis_affiliation is
  'Avis consultatifs sur une demande; un avis ne vaut jamais décision d''admission.';
comment on table public.regles_admission_structures is
  'Configuration d''autorité d''admission; aucune règle n''est présumée avant décision formelle.';
comment on table public.journal_autorite is
  'Journal institutionnel sensible; accès client fermé et journal append-only à implémenter côté serveur.';

drop policy tav_admin_all_personnes on public.personnes;
create policy tav_admin_all_personnes on public.personnes
  for all to authenticated
  using ((select auth.uid()) in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ))
  with check ((select auth.uid()) in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ));

drop policy tav_admin_all_comptes_personnes on public.comptes_personnes;
create policy tav_admin_all_comptes_personnes on public.comptes_personnes
  for all to authenticated
  using ((select auth.uid()) in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ))
  with check ((select auth.uid()) in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ));

drop policy tav_admin_all_types_structures on public.types_structures;
create policy tav_admin_all_types_structures on public.types_structures
  for all to authenticated
  using ((select auth.uid()) in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ))
  with check ((select auth.uid()) in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ));

drop policy tav_admin_all_structures on public.structures;
create policy tav_admin_all_structures on public.structures
  for all to authenticated
  using ((select auth.uid()) in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ))
  with check ((select auth.uid()) in (
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  ));

create index if not exists affiliations_validee_par_idx on public.affiliations(validee_par);
create index if not exists comptes_personnes_lie_par_idx on public.comptes_personnes(lie_par);
create index if not exists demandes_affiliation_decidee_par_idx on public.demandes_affiliation(decidee_par);
create index if not exists demandes_affiliation_examinee_par_idx on public.demandes_affiliation(examinee_par);
create index if not exists demandes_affiliation_personne_id_idx on public.demandes_affiliation(personne_id);
create index if not exists structures_created_by_idx on public.structures(created_by);

commit;
