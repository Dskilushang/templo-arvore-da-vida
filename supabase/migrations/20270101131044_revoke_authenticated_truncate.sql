-- Prevent authenticated users from truncating existing public tables.
-- RLS does not apply to TRUNCATE, so this privilege must be revoked separately.
REVOKE TRUNCATE ON ALL TABLES IN SCHEMA public FROM authenticated;

-- Prevent future public tables created by postgres (the migration execution role)
-- from granting TRUNCATE to authenticated by default.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE TRUNCATE ON TABLES FROM authenticated;
