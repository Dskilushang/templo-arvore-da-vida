-- 20270101124556_harden_admin_rls_and_anon_grants.sql
-- Synchronise dans GitHub la migration de securite deja appliquee en production.
-- Les deux comptes sont verifies par UUID ET par adresse e-mail.
-- Cette migration ne cree pas encore le futur modele d'acces par ministere/groupe.

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM auth.users
    WHERE id = '54012610-365c-4693-9fc0-598c6f809e9e'::uuid
      AND lower(email) = 'danielkilusisa@gmail.com'
  ) OR NOT EXISTS (
    SELECT 1 FROM auth.users
    WHERE id = '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
      AND lower(email) = 'temploarvoredavida@gmail.com'
  ) THEN
    RAISE EXCEPTION 'Les comptes administrateurs T.A.V. ne correspondent pas aux UUID attendus.';
  END IF;
END
$$;

-- Ecriture administrative : uniquement les deux comptes autorises.
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'activites', 'annonces', 'contenu_site', 'departements',
    'evenements', 'groupes', 'inscriptions', 'membres',
    'rapports', 'reglages'
  ]
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',
                   'ecriture_admin_' || t, t);
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR ALL TO authenticated
       USING (auth.uid() IN (
         %L::uuid, %L::uuid
       ))
       WITH CHECK (auth.uid() IN (
         %L::uuid, %L::uuid
       ))',
      'ecriture_admin_' || t, t,
      '54012610-365c-4693-9fc0-598c6f809e9e',
      '5e911b42-94ae-4146-98dc-19e34a1fe6be',
      '54012610-365c-4693-9fc0-598c6f809e9e',
      '5e911b42-94ae-4146-98dc-19e34a1fe6be'
    );
  END LOOP;
END
$$;

-- Lecture des donnees administratives reservee aux deux administrateurs.
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['annonces', 'inscriptions', 'membres', 'rapports']
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',
                   'lecture_admin_' || t, t);
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR SELECT TO authenticated
       USING (auth.uid() IN (%L::uuid, %L::uuid))',
      'lecture_admin_' || t, t,
      '54012610-365c-4693-9fc0-598c6f809e9e',
      '5e911b42-94ae-4146-98dc-19e34a1fe6be'
    );
  END LOOP;
END
$$;

-- Les reglages ne sont plus lisibles publiquement.
DROP POLICY IF EXISTS lecture_publique_reglages ON public.reglages;
DROP POLICY IF EXISTS lecture_admin_reglages ON public.reglages;
CREATE POLICY lecture_admin_reglages ON public.reglages
  FOR SELECT TO authenticated
  USING (
    auth.uid() IN (
      '54012610-365c-4693-9fc0-598c6f809e9e'::uuid,
      '5e911b42-94ae-4146-98dc-19e34a1fe6be'::uuid
    )
  );

-- Retrait des droits anon sur toutes les tables, puis liste blanche minimale.
REVOKE ALL PRIVILEGES ON ALL TABLES IN SCHEMA public FROM anon;

GRANT SELECT ON TABLE
  public.departements,
  public.activites,
  public.annonces,
  public.evenements,
  public.groupes,
  public.contenu_site
TO anon;

GRANT INSERT ON TABLE public.inscriptions TO anon;
