---
id: TASK-0373
title: >-
  Create the agent_ro read-only database role in a migration, so a rebuilt dev
  database keeps agent log access
status: To Do
assignee: []
created_date: '2026-11-29T12:41:00Z'
labels:
  - database
  - hosted-dev
  - agents
dependencies: []
priority: high
ordinal: 355000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: infinitynode.media TASK-103 deployed ops-readonly, a read-only MCP on vm-104 that lets Paperclip agents query hosted dev. Its stacks_sql tool logs in as the role agent_ro. That role was created by hand on stacks-dev-db-1 on 2026-11-29. A database rebuilt from an empty volume, or a restore, loses it, and stacks_sql then fails with an authentication error.

Live role definition (the target state):
- CREATE ROLE agent_ro LOGIN, not superuser.
- ALTER ROLE agent_ro SET default_transaction_read_only = on.
- ALTER ROLE agent_ro SET statement_timeout = '10s'.
- GRANT CONNECT ON DATABASE stacks; GRANT USAGE ON SCHEMA public; GRANT SELECT ON ALL TABLES IN SCHEMA public.
- ALTER DEFAULT PRIVILEGES FOR ROLE stacks IN SCHEMA public GRANT SELECT ON TABLES TO agent_ro.

Constraint: the password is a secret. Its source of truth is Vaultwarden item ops-readonly, field agent_ro_password (infinitynode.media). Never put it in a migration or in git. The migration creates the role and grants without a password. The deploy sets the password from an env var, for example AGENT_RO_PASSWORD in /home/stacks/dev/.env, applied by scripts/deploy-dev.mjs with ALTER ROLE.

Reference: infinitynode.media docs/wiki/ops-readonly.md (the SQL), PR evanstern/infinitynode.media#61.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A Drizzle migration under apps/server/drizzle creates agent_ro with the grants and settings above, and is idempotent (runs cleanly where the role already exists, as on hosted dev today)
- [ ] #2 No password appears in the migration or anywhere in git
- [ ] #3 The hosted-dev deploy sets the agent_ro password from an env var, and init-secrets documents that variable in .env.example
- [ ] #4 Proof on a fresh database: agent_ro can SELECT from events, and an INSERT fails with permission denied
- [ ] #5 Proof on hosted dev after deploy: the ops-readonly stacks_sql tool still returns rows
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
