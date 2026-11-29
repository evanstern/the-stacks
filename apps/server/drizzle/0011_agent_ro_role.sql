-- TASK-0373: the read-only `agent_ro` role behind the ops-readonly MCP
-- (`stacks_sql`). Idempotent: hosted dev already has this role (created by
-- hand 2026-11-29). NO PASSWORD here — scripts/deploy-dev.mjs sets it from
-- AGENT_RO_PASSWORD at deploy time. Database and owner are resolved with
-- current_database()/current_user so local, CI and hosted stacks all work.
-- The role has no password until a deploy sets one; with a pg_hba `trust`
-- rule (local stacks) it is passwordless, same as every other local role.
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'agent_ro') THEN
    CREATE ROLE agent_ro LOGIN NOSUPERUSER;
  END IF;
END
$$;
--> statement-breakpoint
ALTER ROLE agent_ro LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT;
--> statement-breakpoint
ALTER ROLE agent_ro SET default_transaction_read_only = on;
--> statement-breakpoint
ALTER ROLE agent_ro SET statement_timeout = '10s';
--> statement-breakpoint
DO $$
BEGIN
  EXECUTE format('GRANT CONNECT ON DATABASE %I TO agent_ro', current_database());
  EXECUTE format(
    'ALTER DEFAULT PRIVILEGES FOR ROLE %I IN SCHEMA public GRANT SELECT ON TABLES TO agent_ro',
    current_user
  );
END
$$;
--> statement-breakpoint
GRANT USAGE ON SCHEMA public TO agent_ro;
--> statement-breakpoint
GRANT SELECT ON ALL TABLES IN SCHEMA public TO agent_ro;
