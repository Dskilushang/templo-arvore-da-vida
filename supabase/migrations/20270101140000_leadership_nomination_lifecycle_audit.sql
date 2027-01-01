-- 20270101140000_leadership_nomination_lifecycle_audit.sql
-- Autoriser le Leadership à faire évoluer les nominations et journaliser les actes.
-- Aucun droit de délégation ni d'admission n'est activé ici.

begin;

grant update (personne_id, structure_id, fonction_id, statut, date_decision,
              date_debut, date_fin, reference_acte, document_path, motif)
on public.nominations to authenticated;

create policy tav_leadership_update_nominations
on public.nominations
for update
to authenticated
using (
  (select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  and autorite_decision_user_id = (select auth.uid())
  and cree_par = (select auth.uid())
)
with check (
  (select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  and autorite_decision_user_id = (select auth.uid())
  and cree_par = (select auth.uid())
  and statut in ('validee','active','terminee','annulee')
);

create or replace function public.tav_log_institutional_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid;
  v_action text;
  v_target uuid;
  v_details jsonb;
begin
  v_actor := auth.uid();
  v_target := coalesce(NEW.id, OLD.id);

  if TG_OP = 'INSERT' then
    v_action := TG_ARGV[0] || '_cree';
    v_details := jsonb_build_object(
      'statut', to_jsonb(NEW)->'statut',
      'personne_id', to_jsonb(NEW)->'personne_id',
      'structure_id', to_jsonb(NEW)->'structure_id',
      'fonction_id', to_jsonb(NEW)->'fonction_id',
      'reference_acte', to_jsonb(NEW)->'reference_acte'
    );
  elsif TG_OP = 'UPDATE' then
    v_action := TG_ARGV[0] || '_modifie';
    v_details := jsonb_build_object(
      'ancien_statut', to_jsonb(OLD)->'statut',
      'nouveau_statut', to_jsonb(NEW)->'statut',
      'personne_id', to_jsonb(NEW)->'personne_id',
      'structure_id', to_jsonb(NEW)->'structure_id',
      'fonction_id', to_jsonb(NEW)->'fonction_id',
      'reference_acte', to_jsonb(NEW)->'reference_acte'
    );
  else
    return coalesce(NEW, OLD);
  end if;

  insert into public.journal_autorite
    (acteur_user_id, action, cible_type, cible_id, details)
  values
    (v_actor, v_action, TG_ARGV[0], v_target, v_details);

  if TG_OP = 'DELETE' then
    return OLD;
  end if;
  return NEW;
end;
$$;

revoke all on function public.tav_log_institutional_change() from public, anon, authenticated;

drop trigger if exists tav_nominations_audit on public.nominations;
create trigger tav_nominations_audit
after insert or update on public.nominations
for each row execute function public.tav_log_institutional_change('nomination');

drop trigger if exists tav_fonctions_audit on public.fonctions;
create trigger tav_fonctions_audit
after insert or update on public.fonctions
for each row execute function public.tav_log_institutional_change('fonction');

comment on policy tav_leadership_update_nominations on public.nominations is
  'Seul le Leadership ayant pris la décision peut modifier le cycle de vie de sa nomination; chaque changement est journalisé.';

commit;
