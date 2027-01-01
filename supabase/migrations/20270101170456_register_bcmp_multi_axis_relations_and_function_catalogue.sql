-- Multi-axis institutional relationships and BCMP registry.
create table public.relations_structures (
  id uuid primary key default gen_random_uuid(),
  structure_source_id uuid not null references public.structures(id) on delete restrict,
  structure_cible_id uuid not null references public.structures(id) on delete restrict,
  type_relation text not null check (type_relation in (
    'autorite_hierarchique',
    'supervision_spirituelle',
    'coordination_operationnelle',
    'orientation_validation_contenu_spirituel_liturgique'
  )),
  description text not null,
  date_debut date not null default current_date,
  date_fin date,
  actif boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint relations_structures_distinctes check (structure_source_id <> structure_cible_id),
  constraint relations_structures_dates check (date_fin is null or date_fin >= date_debut)
);
create unique index relations_structures_active_unique
  on public.relations_structures(structure_source_id, structure_cible_id, type_relation)
  where actif = true;
create index relations_structures_source_idx on public.relations_structures(structure_source_id);
create index relations_structures_cible_idx on public.relations_structures(structure_cible_id);
alter table public.relations_structures enable row level security;
revoke all on public.relations_structures from anon, authenticated;
grant select, insert, update, delete on public.relations_structures to authenticated;
create policy tav_admins_read_structure_relations on public.relations_structures
  for select to authenticated
  using ((select auth.uid()) in (
    '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid,
    '54012610-365c-4693-9fc0-598c6f809e9e'::uuid
  ));
create policy tav_leadership_manage_structure_relations on public.relations_structures
  for all to authenticated
  using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid)
  with check ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

create or replace function public.tav_log_structure_relation_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_row jsonb;
  v_id uuid;
begin
  if TG_OP = 'DELETE' then
    v_row := to_jsonb(OLD);
    v_id := OLD.id;
  else
    v_row := to_jsonb(NEW);
    v_id := NEW.id;
  end if;
  insert into public.journal_autorite
    (acteur_user_id, action, cible_type, cible_id, details)
  values
    (auth.uid(), 'relation_structure_' || lower(TG_OP), 'relations_structures', v_id, v_row);
  if TG_OP = 'DELETE' then return OLD; end if;
  return NEW;
end;
$$;
revoke all on function public.tav_log_structure_relation_change() from public, anon, authenticated;
create trigger tav_relations_structures_audit
  after insert or update or delete on public.relations_structures
  for each row execute function public.tav_log_structure_relation_change();

-- Register BCMP without appointing any person.
insert into public.structures
  (type_structure_id, structure_parent_id, code, slug, nom, description, statut, visible_publiquement, created_by)
select t.id, '8a368f9b-6a74-41c5-b584-af3615f530f1'::uuid,
  'BCMP', 'bcmp', 'Bureau Communication, Médias et Presse',
  'Organe de communication, médias et presse. Il dispose d’une autonomie technique et opérationnelle. Le Leadership visionnaire conserve l’autorité ultime ; la Coordination générale assure la coordination quotidienne ; le Bureau sacerdotal oriente et valide les contenus spirituels et liturgiques.',
  'active', false, '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
from public.types_structures t
where t.code = 'organe'
and not exists (select 1 from public.structures s where s.slug = 'bcmp');

insert into public.relations_structures
  (structure_source_id, structure_cible_id, type_relation, description, created_by)
select v.source_id, v.target_id, v.kind, v.description, '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
from (values
  ('8a368f9b-6a74-41c5-b584-af3615f530f1'::uuid, '1d428538-45f4-43b8-8dea-23f9f8e6757d'::uuid, 'autorite_hierarchique', 'Le Leadership visionnaire exerce l’autorité suprême sur le Bureau sacerdotal.'),
  ('8a368f9b-6a74-41c5-b584-af3615f530f1'::uuid, 'ca1c2fe7-5870-458e-a9fc-45517751b9e2'::uuid, 'autorite_hierarchique', 'Le Leadership visionnaire exerce l’autorité suprême sur le Bureau administratif.'),
  ('8a368f9b-6a74-41c5-b584-af3615f530f1'::uuid, '1e260fd1-e300-4535-a314-0a83da57d353'::uuid, 'autorite_hierarchique', 'La Coordination générale relève du Leadership visionnaire.'),
  ('1d428538-45f4-43b8-8dea-23f9f8e6757d'::uuid, '1e260fd1-e300-4535-a314-0a83da57d353'::uuid, 'supervision_spirituelle', 'Le Bureau sacerdotal assure la supervision spirituelle de la Coordination générale.'),
  ('8a368f9b-6a74-41c5-b584-af3615f530f1'::uuid, (select id from public.structures where slug='bcmp'), 'autorite_hierarchique', 'Le Leadership visionnaire conserve l’autorité ultime sur le BCMP.'),
  ('1e260fd1-e300-4535-a314-0a83da57d353'::uuid, (select id from public.structures where slug='bcmp'), 'coordination_operationnelle', 'La Coordination générale assure la coordination opérationnelle quotidienne du BCMP.'),
  ('1d428538-45f4-43b8-8dea-23f9f8e6757d'::uuid, (select id from public.structures where slug='bcmp'), 'orientation_validation_contenu_spirituel_liturgique', 'Le Bureau sacerdotal oriente et valide les contenus spirituels et liturgiques du BCMP.')
) as v(source_id,target_id,kind,description)
where v.source_id <> v.target_id
and exists (select 1 from public.structures where id=v.source_id)
and exists (select 1 from public.structures where id=v.target_id)
and not exists (
  select 1 from public.relations_structures r
  where r.structure_source_id=v.source_id and r.structure_cible_id=v.target_id
    and r.type_relation=v.kind and r.actif
);

insert into public.fonctions (structure_id, code, intitule, nature, description)
select s.id, f.code, f.title, 'operationnelle', f.description
from public.structures s
cross join (values
  ('dg', 'Directeur général (D&G)', 'Direction générale du BCMP ; fonction de direction à pourvoir par décision formelle du Leadership visionnaire.'),
  ('realisation', 'Responsable de réalisation', 'Préparation et conduite de la réalisation des productions audiovisuelles.'),
  ('reportage', 'Reporter', 'Collecte, préparation et présentation des reportages.'),
  ('regie', 'Responsable de régie', 'Coordination technique de la régie et des moyens de production.'),
  ('sonorisation', 'Technicien de sonorisation', 'Captation, mixage et contrôle du son lors des productions et diffusions.'),
  ('camera', 'Cadreur / opérateur caméra', 'Captation vidéo des activités et productions.'),
  ('photographie', 'Photographe', 'Prise de vues photographiques et archivage visuel.'),
  ('montage_video', 'Monteur vidéo', 'Montage, postproduction et préparation des contenus vidéo.'),
  ('diffusion_streaming', 'Technicien diffusion et streaming', 'Préparation et contrôle des diffusions en direct et en différé.'),
  ('presentation', 'Présentateur / animateur', 'Présentation des émissions et contenus éditoriaux.')
) as f(code,title,description)
where s.slug='bcmp'
and not exists (select 1 from public.fonctions x where x.structure_id=s.id and x.code=f.code);
