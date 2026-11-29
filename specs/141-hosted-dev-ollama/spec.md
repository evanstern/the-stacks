# Spec 141 — Hosted-dev ollama in the deploy definition (TASK-0101)

## Problem

Hosted dev on vm-104 serves embeddings from `stacks-ollama`, a container started by hand with
`docker run` on 2026-10-26 (ollama 0.40.11, digest `sha256:dea72d1e22270fe095b68fdf756d2b489d615643c5a2eaebbc5f569181e322d8`,
`bge-m3` pulled into volume `stacks-ollama`). It is outside the repo's deploy definition, so a
redeploy or `down -v` does not manage it and the drift check cannot see it. dev's AI env (AC #4)
is already set; the chat gateway is the realm 9router on vm-103 over LAN HTTP. The runbook
(`docs/ops/dev-vm-104.md`) and wiki note do not describe the AI setup.

## Requirements

- **FR-001** `deploy/dev/compose.dev.yml` defines an `ollama` service: image pinned by digest,
  `container_name: stacks-ollama` (so dev's existing `http://stacks-ollama:11434/v1` provider URL is
  unchanged), `restart: unless-stopped`, on the project's default network, data in a named volume
  `stacks-ollama` (adopts the existing volume, keeping the pulled model), labelled `org.the-stacks.env: dev`.
- **FR-002** The base `docker-compose.yml` and self-hosters are untouched (vm-104-only file).
- **FR-003** `app` does not hard-depend on ollama (embedding failure must not block boot).
- **FR-004** Runbook gains an "AI and embeddings" section: topology (9router on vm-103 LAN HTTP,
  caveat: key crosses LAN unencrypted; CLIProxyAPI :8317 not used), the one-time adoption command,
  model pull, 1024-dim check, and every compose command already carries `--env-file /home/stacks/dev/.env`
  and runs from the runner checkout (AC #6).
- **FR-005** Wiki `hosted-dev` states where compose files live on vm-104 (runner checkout) and the AI setup (AC #7, #5).

## Hosted steps (each needs Evan's approval card naming the exact command)

1. Adopt: `docker rm -f stacks-ollama` (volume kept), then redeploy so compose recreates it.
2. Verify: `docker exec stacks-ollama ollama list` shows bge-m3; embed call from app returns 1024 dims.

## Out of scope
Changing models, 9router transport (tailnet/TLS), GPU.
