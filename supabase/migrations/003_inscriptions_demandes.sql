-- 003_inscriptions_demandes.sql — élargit la table `inscriptions` aux demandes
-- envoyées par la page « Pedidos » (prière, visite, conseil, action sociale, autre).

alter table public.inscriptions drop constraint if exists inscriptions_type_check;
alter table public.inscriptions
  add constraint inscriptions_type_check check (type in ('evenement', 'groupe', 'demande'));
