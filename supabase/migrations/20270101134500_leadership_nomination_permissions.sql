-- 20270101134500_leadership_nomination_permissions.sql
-- T.A.V. — autoriser uniquement le compte Auth confirmé du Leadership
-- à gérer le catalogue des fonctions et à enregistrer les nominations.
-- Les délégations et les admissions restent verrouillées.

begin;

grant select, insert, update on public.fonctions to authenticated;
grant select, insert on public.nominations to authenticated;

create policy tav_leadership_select_fonctions
on public.fonctions for select to authenticated
using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

create policy tav_leadership_insert_fonctions
on public.fonctions for insert to authenticated
with check ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

create policy tav_leadership_update_fonctions
on public.fonctions for update to authenticated
using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid)
with check ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

create policy tav_leadership_select_nominations
on public.nominations for select to authenticated
using ((select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid);

create policy tav_leadership_insert_nominations
on public.nominations for insert to authenticated
with check (
  (select auth.uid()) = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
  and autorite_decision_user_id = (select auth.uid())
  and cree_par = (select auth.uid())
  and date_decision is not null
  and statut in ('validee','active')
);

comment on policy tav_leadership_insert_nominations on public.nominations is
  'Seul le compte Auth du Leadership visionnaire peut enregistrer une nomination décidée par lui-même.';

commit;
