# Tasks — spec 141

## Phase 1 — Deploy definition (FR-001..FR-003)

- [x] T001 Add digest-pinned `ollama` service and `stacks-ollama` volume to deploy/dev/compose.dev.yml
- [x] T002 `docker compose config` validates with base + dev override

## Phase 2 — Docs (FR-004, FR-005)

- [x] T003 Runbook "AI and embeddings" section; verify all compose commands use --env-file from checkout
- [x] T004 Wiki hosted-dev: compose file location and AI setup; re-pin; pnpm ci:check green

## Phase 3 — Hosted steps (Evan approval per command)

- [ ] T005 Adopt existing container (remove hand-run, redeploy), verify bge-m3 present and 1024-dim embed
