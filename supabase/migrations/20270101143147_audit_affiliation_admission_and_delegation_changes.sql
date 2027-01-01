-- Audit sensitive affiliation workflow changes in the institutional authority journal.
drop trigger if exists tav_demandes_affiliation_audit on public.demandes_affiliation;
create trigger tav_demandes_affiliation_audit after insert or update on public.demandes_affiliation
for each row execute function public.tav_log_institutional_change('demande_affiliation');

drop trigger if exists tav_avis_affiliation_audit on public.avis_affiliation;
create trigger tav_avis_affiliation_audit after insert or update on public.avis_affiliation
for each row execute function public.tav_log_institutional_change('avis_affiliation');

drop trigger if exists tav_delegations_affiliation_audit on public.delegations_permissions;
create trigger tav_delegations_affiliation_audit after insert or update on public.delegations_permissions
for each row execute function public.tav_log_institutional_change('delegation_permission');

drop trigger if exists tav_affiliations_audit on public.affiliations;
create trigger tav_affiliations_audit after insert or update on public.affiliations
for each row execute function public.tav_log_institutional_change('affiliation');
