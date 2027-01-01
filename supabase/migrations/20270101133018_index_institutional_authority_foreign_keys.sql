-- 20270101133018_index_institutional_authority_foreign_keys.sql
-- T.A.V. — indexation des clés étrangères du modèle institutionnel.
-- Migration additive : aucun changement de données ou d'autorisation.

begin;
create index nominations_autorite_decision_idx on public.nominations(autorite_decision_user_id);
create index nominations_cree_par_idx on public.nominations(cree_par);
create index nominations_fonction_structure_idx on public.nominations(fonction_id, structure_id);
create index delegations_permission_code_idx on public.delegations_permissions(permission_code);
create index regles_admission_configuree_par_idx on public.regles_admission_structures(configuree_par);
commit;
