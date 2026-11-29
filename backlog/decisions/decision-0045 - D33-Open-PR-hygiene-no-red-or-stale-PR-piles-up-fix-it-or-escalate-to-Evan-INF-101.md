---
id: decision-0045
title: >-
  D33 Open-PR hygiene: no red or stale PR piles up; fix it or escalate to Evan
  (INF-101)
date: '2026-11-29T15:53:08Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
2026-11-29: six PRs open at once (#227, #233-#237); four red or unmergeable. Causes: (1) wiki-freshness on #227 inherited from main under praxisflux gates v1.0.2 (fixed by #236, gates v1.1.0 scope:pr, D29); (2) #234 is its own drift, 7 notes not re-pinned; (3) #235 has a biome format error in apps/server/src/dm/narration-words.ts; (4) #233 and #227 conflict with main in derived/shared wiki files (CAPSULES.md, play-route.md, dnd5e-engine-*.md) after siblings merged. Owners had handed off and gone idle (tasks Done or in_review) while their PRs stayed red.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
1. A PR is owned by its TASK owner until merged. Handing off to review does not end ownership: a red check or a merge conflict reopens the owner's Paperclip task (resume) and the owner fixes it in their next turn. No task is marked Done while its PR is open.
2. The Project Manager sweeps the open-PR list on every heartbeat (connector list-pull-requests + get_check_runs). Any PR red, conflicted, or open for more than 24 h gets one of three moves that turn: (a) merge it if all checks are green and mergeable; (b) comment on the owner's task with the failing check and log excerpt, resume: true; (c) if it needs a human or CEO-level decision (spend, vm-104/production, product direction the CTO cannot rule on), raise an approval/question card for Evan naming the exact decision. A blocker that only the CTO can clear goes to the CTO as a ruling task instead.
3. Cap: at most 4 open PRs team-wide. While the cap is hit, the PM dispatches no new implementation until the queue drains.
4. After each merge the PM runs update-pull-request-branch on every other open PR. Owners resolve conflicts in derived wiki files (CAPSULES.md, re-pins) by regenerating, not hand-merging.
5. Merge method is merge-commit (repo setting, D27/D29).
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Red PRs get fixed or escalated within one PM heartbeat instead of piling up. Evan sees only items that need a human. The PM heartbeat gains a fixed PR-queue step. Follow-up: reduce CAPSULES.md conflicts, since every wiki-touching PR regenerates it.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Let owners self-police (rejected: today shows idle owners). Auto-close stale PRs (rejected: loses work). Escalate every red PR to Evan (rejected: most are mechanical).
<!-- SECTION:ALTERNATIVES:END -->
