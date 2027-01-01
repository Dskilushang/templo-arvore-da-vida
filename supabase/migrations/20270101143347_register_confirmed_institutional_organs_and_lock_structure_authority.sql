-- TAV official institutional organs: controlled seed and governance boundary.
-- The technical administrator retains read access, not authority to create,
-- rename, activate, suspend, or delete institutional structures.

insert into public.types_structures (code, libelle, description, actif)
values
 ('organe','Organe institutionnel','Organe officiel de gouvernance, de coordination ou de service de TEMPLO ÁRVORE DA VIDA.',true),
 ('ministere','Ministère','Structure ministérielle officielle. Chaque création et activation relève du Leadership visionnaire.',true),
 ('groupe','Groupe','Groupe officiel de TEMPLO ÁRVORE DA VIDA. Chaque création et activation relève du Leadership visionnaire.',true)
on conflict (code) do nothing;

drop policy if exists tav_admin_all_structures on public.structures;
drop policy if exists tav_admin_all_types_structures on public.types_structures;

create policy tav_leadership_manage_structures
on public.structures for all to authenticated
using ((select auth.uid())='5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid)
with check ((select auth.uid())='5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

create policy tav_admins_read_structures
on public.structures for select to authenticated
using ((select auth.uid()) in (
 '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid,
 '54012610-365c-4693-9fc0-598c6f809e9e'::uuid
));

create policy tav_leadership_manage_structure_types
on public.types_structures for all to authenticated
using ((select auth.uid())='5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid)
with check ((select auth.uid())='5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

create policy tav_admins_read_structure_types
on public.types_structures for select to authenticated
using ((select auth.uid()) in (
 '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid,
 '54012610-365c-4693-9fc0-598c6f809e9e'::uuid
));

with t as (select id from public.types_structures where code='organe')
insert into public.structures
 (type_structure_id, structure_parent_id, code, slug, nom, description, statut, visible_publiquement, created_by)
select t.id, null, 'LEADERSHIP_VISIONNAIRE', 'leadership-visionnaire',
 'Leadership visionnaire',
 'Autorité spirituelle suprême de TEMPLO ÁRVORE DA VIDA. Les nominations et les décisions finales d’admission relèvent exclusivement de cette autorité.',
 'active', false, '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
from t
on conflict (slug) do nothing;

with t as (select id from public.types_structures where code='organe'),
root as (select id from public.structures where slug='leadership-visionnaire')
insert into public.structures
 (type_structure_id, structure_parent_id, code, slug, nom, description, statut, visible_publiquement, created_by)
select t.id, root.id, v.code, v.slug, v.nom, v.description, 'active', false,
 '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
from t cross join root
cross join (values
 ('BUREAU_SACERDOTAL','bureau-sacerdotal','Bureau sacerdotal',
  'Organe de supervision spirituelle des ministères et départements, d’accompagnement et de formation, de préparation liturgique et de transmission de recommandations au Leadership visionnaire.'),
 ('BUREAU_ADMINISTRATIF','bureau-administratif','Bureau administratif',
  'Organe de liaison et de gestion administrative : dossiers, registre officiel, formalisation des décisions du Leadership, trésorerie et inscriptions. Ne détient pas d’autorité spirituelle ni de pouvoir autonome de nomination.'),
 ('COORDINATION_GENERALE','coordination-generale','Coordination générale',
  'Organe de coordination opérationnelle sous l’autorité du Leadership visionnaire. Organise le suivi et les remontées, formule des propositions et ne dispose d’aucun pouvoir autonome de nomination ou de sanction.')
) as v(code,slug,nom,description)
on conflict (slug) do nothing;

drop trigger if exists tav_structures_audit on public.structures;
create trigger tav_structures_audit
after insert or update or delete on public.structures
for each row execute function public.tav_log_institutional_change('structure');

drop trigger if exists tav_structure_types_audit on public.types_structures;
create trigger tav_structure_types_audit
after insert or update or delete on public.types_structures
for each row execute function public.tav_log_institutional_change('type_structure');
