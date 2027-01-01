-- Create the actual affiliation atomically after a valid Leadership admission.
alter table public.demandes_affiliation
  add constraint demandes_affiliation_accepted_person_required
  check (statut <> 'acceptee' or personne_id is not null);

create or replace function public.tav_create_affiliation_after_admission()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.statut = 'acceptee' and old.statut is distinct from 'acceptee' then
    if auth.uid() is distinct from '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
       or new.decidee_par is distinct from auth.uid()
       or new.decidee_le is null
       or new.personne_id is null then
      raise exception 'Admission refusée : décision valide du Leadership et dossier personne requis.';
    end if;

    insert into public.affiliations
      (demande_id, personne_id, structure_id, statut, validee_par, validee_le)
    values
      (new.id, new.personne_id, new.structure_id, 'active', auth.uid(), now());
  end if;
  return new;
end;
$$;

revoke all on function public.tav_create_affiliation_after_admission()
  from public, anon, authenticated;

drop trigger if exists tav_create_affiliation_after_admission
  on public.demandes_affiliation;

create trigger tav_create_affiliation_after_admission
after update of statut on public.demandes_affiliation
for each row
execute function public.tav_create_affiliation_after_admission();

grant select on public.affiliations to authenticated;

drop policy if exists tav_leadership_read_all_affiliations on public.affiliations;
create policy tav_leadership_read_all_affiliations
on public.affiliations
for select to authenticated
using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

drop policy if exists tav_person_read_own_affiliations on public.affiliations;
create policy tav_person_read_own_affiliations
on public.affiliations
for select to authenticated
using (
  exists (
    select 1
    from public.comptes_personnes cp
    where cp.user_id = (select auth.uid())
      and cp.personne_id = affiliations.personne_id
      and cp.actif
  )
);
