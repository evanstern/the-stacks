# Plan — spec 141

Constitution check: Principle XII holds — vm-104-only override file; base compose unchanged.

1. Add `ollama` service + `stacks-ollama` volume to `deploy/dev/compose.dev.yml` (digest-pinned).
2. Runbook: "AI and embeddings" section; confirm compose commands use `--env-file` from the checkout.
3. Wiki `hosted-dev`: compose file location + AI setup; re-pin.
4. `docker compose config` validation; `pnpm ci:check`.
5. Hosted steps via Evan approval cards (adopt, redeploy, verify); tick AC #1–#3, then sync.
