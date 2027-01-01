-- TAV: admission final authority and scoped affiliation review
-- Leadership visionnaire UUID: 5e911b42-94ae-4146-98dc-19e34a1fe6be

insert into public.catalogue_permissions
  (code, libelle, description, categorie, delegable, sensible, actif)
values
  ('affiliation.examiner',
   'Examiner les demandes d’affiliation',
   'Consulter et examiner les demandes dans la structure concernée, puis déposer un avis motivé. Ne permet jamais de décider l’admission.',
   'affiliation', true, true, true)
on conflict (code) do update set
  libelle = excluded.libelle,
  description = excluded.description,
  categorie = excluded.categorie,
  delegable = true,
  sensible = true,
  actif = true;

alter table public.regles_admission_structures
  alter column mode_autorite set default 'leadership';
alter table public.regles_admission_structures
  drop constraint if exists regles_admission_structures_mode_autorite_check;
alter table public.regles_admission_structures
  add constraint regles_admission_structures_mode_autorite_check
  check (mode_autorite in ('non_definie','leadership'));

insert into public.regles_admission_structures
  (structure_id, mode_autorite, configuree_par, configuree_le, reference_decision)
select s.id, 'leadership',
       '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid,
       now(),
       'Principe institutionnel confirmé le 2027-01-01 : décision finale réservée au Leadership visionnaire.'
from public.structures s
on conflict (structure_id) do update set
  mode_autorite = 'leadership',
  configuree_par = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid,
  configuree_le = now(),
  reference_decision = excluded.reference_decision,
  updated_at = now();

drop policy if exists demandes_affiliation_admin_read on public.demandes_affiliation;
create policy tav_leadership_read_affiliation_requests
on public.demandes_affiliation
for select to authenticated
using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

create policy tav_delegated_reviewer_read_affiliation_requests
on public.demandes_affiliation
for select to authenticated
using (
  exists (
    select 1
    from public.delegations_permissions dp
    join public.comptes_personnes cp
      on cp.user_id = dp.delegataire_user_id and cp.actif
    join public.nominations n
      on n.personne_id = cp.personne_id
     and n.structure_id = dp.structure_id
     and n.statut = 'active'
     and (n.date_debut is null or n.date_debut <= current_date)
     and (n.date_fin is null or n.date_fin >= current_date)
    where dp.delegataire_user_id = (select auth.uid())
      and dp.structure_id = demandes_affiliation.structure_id
      and dp.permission_code = 'affiliation.examiner'
      and dp.autorite_emettrice_user_id = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
      and dp.statut = 'active'
      and dp.debut_le <= current_date
      and (dp.fin_le is null or dp.fin_le >= current_date)
  )
);

grant select, insert on public.avis_affiliation to authenticated;
grant select, insert, update on public.delegations_permissions to authenticated;
grant select, insert, update on public.regles_admission_structures to authenticated;

drop policy if exists tav_leadership_manage_admission_rules on public.regles_admission_structures;
create policy tav_leadership_manage_admission_rules
on public.regles_admission_structures
for all to authenticated
using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid)
with check (
  (select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  and mode_autorite = 'leadership'
  and configuree_par = (select auth.uid())
  and configuree_le is not null
);

drop policy if exists tav_leadership_read_permission_catalogue on public.catalogue_permissions;
create policy tav_leadership_read_permission_catalogue
on public.catalogue_permissions
for select to authenticated
using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

drop policy if exists tav_leadership_manage_delegations on public.delegations_permissions;
create policy tav_leadership_manage_delegations
on public.delegations_permissions
for all to authenticated
using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid)
with check (
  (select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  and autorite_emettrice_user_id = (select auth.uid())
  and permission_code = 'affiliation.examiner'
  and exists (
    select 1
    from public.comptes_personnes cp
    join public.nominations n
      on n.personne_id = cp.personne_id
     and n.structure_id = delegations_permissions.structure_id
     and n.statut = 'active'
     and (n.date_debut is null or n.date_debut <= current_date)
     and (n.date_fin is null or n.date_fin >= current_date)
    where cp.user_id = delegations_permissions.delegataire_user_id
      and cp.actif
  )
);

create unique index if not exists avis_affiliation_demande_auteur_uidx
  on public.avis_affiliation (demande_id, auteur_user_id);

drop policy if exists tav_leadership_read_affiliation_opinions on public.avis_affiliation;
create policy tav_leadership_read_affiliation_opinions
on public.avis_affiliation
for select to authenticated
using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

drop policy if exists tav_reviewer_read_affiliation_opinions on public.avis_affiliation;
create policy tav_reviewer_read_affiliation_opinions
on public.avis_affiliation
for select to authenticated
using (
  auteur_user_id = (select auth.uid())
  or exists (
    select 1
    from public.demandes_affiliation d
    join public.delegations_permissions dp
      on dp.structure_id = d.structure_id
     and dp.delegataire_user_id = (select auth.uid())
     and dp.permission_code = 'affiliation.examiner'
     and dp.autorite_emettrice_user_id = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
     and dp.statut = 'active'
     and dp.debut_le <= current_date
     and (dp.fin_le is null or dp.fin_le >= current_date)
    join public.comptes_personnes cp
      on cp.user_id = dp.delegataire_user_id and cp.actif
    join public.nominations n
      on n.personne_id = cp.personne_id
     and n.structure_id = d.structure_id
     and n.statut = 'active'
     and (n.date_debut is null or n.date_debut <= current_date)
     and (n.date_fin is null or n.date_fin >= current_date)
    where d.id = avis_affiliation.demande_id
  )
);

drop policy if exists tav_reviewer_insert_affiliation_opinion on public.avis_affiliation;
create policy tav_reviewer_insert_affiliation_opinion
on public.avis_affiliation
for insert to authenticated
with check (
  auteur_user_id = (select auth.uid())
  and exists (
    select 1
    from public.demandes_affiliation d
    join public.delegations_permissions dp
      on dp.structure_id = d.structure_id
     and dp.delegataire_user_id = (select auth.uid())
     and dp.permission_code = 'affiliation.examiner'
     and dp.autorite_emettrice_user_id = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
     and dp.statut = 'active'
     and dp.debut_le <= current_date
     and (dp.fin_le is null or dp.fin_le >= current_date)
    join public.comptes_personnes cp
      on cp.user_id = dp.delegataire_user_id and cp.actif
    join public.nominations n
      on n.personne_id = cp.personne_id
     and n.structure_id = d.structure_id
     and n.statut = 'active'
     and (n.date_debut is null or n.date_debut <= current_date)
     and (n.date_fin is null or n.date_fin >= current_date)
    where d.id = avis_affiliation.demande_id
      and d.statut in ('soumise','en_examen')
  )
);

grant update (statut, examinee_par, examinee_le) on public.demandes_affiliation to authenticated;
drop policy if exists tav_reviewer_mark_affiliation_under_review on public.demandes_affiliation;
create policy tav_reviewer_mark_affiliation_under_review
on public.demandes_affiliation
for update to authenticated
using (
  statut in ('soumise','en_examen')
  and decidee_par is null
  and exists (
    select 1
    from public.delegations_permissions dp
    join public.comptes_personnes cp
      on cp.user_id = dp.delegataire_user_id and cp.actif
    join public.nominations n
      on n.personne_id = cp.personne_id
     and n.structure_id = dp.structure_id
     and n.statut = 'active'
     and (n.date_debut is null or n.date_debut <= current_date)
     and (n.date_fin is null or n.date_fin >= current_date)
    where dp.delegataire_user_id = (select auth.uid())
      and dp.structure_id = demandes_affiliation.structure_id
      and dp.permission_code = 'affiliation.examiner'
      and dp.autorite_emettrice_user_id = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
      and dp.statut = 'active'
      and dp.debut_le <= current_date
      and (dp.fin_le is null or dp.fin_le >= current_date)
  )
)
with check (
  statut = 'en_examen'
  and examinee_par = (select auth.uid())
  and examinee_le is not null
  and decidee_par is null
  and decidee_le is null
);

grant update (statut, decidee_par, decidee_le, note_decision, personne_id)
  on public.demandes_affiliation to authenticated;
drop policy if exists tav_leadership_decide_affiliation on public.demandes_affiliation;
create policy tav_leadership_decide_affiliation
on public.demandes_affiliation
for update to authenticated
using (
  (select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  and statut in ('soumise','en_examen')
)
with check (
  (select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  and (
    (statut in ('soumise','en_examen','annulee') and decidee_par is null and decidee_le is null)
    or
    (statut in ('acceptee','refusee') and decidee_par = (select auth.uid()) and decidee_le is not null)
  )
);
