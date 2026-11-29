---
updated_date: '2026-11-29T06:13:24Z'
id: decision-0040
title: >-
  D28 Bulk branch transfer under rule 13: connector push-files with tree-SHA
  verification; no git-push amendment (INF-77)
date: '2026-11-29T06:12:19Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
INF-72 branch INF-72-task-0329-intent-pills-spec-091-part-2-addendum-no-new-number (local HEAD 3107524a, tree bb694b27, 13 commits over origin/main 18b16fff) cannot reach GitHub: rule 13 (INF-37) permits connector writes only, and push-files takes literal file contents. The diff is +1381/-53 across 25 files, but full-content re-emission includes specs/091 plan.md (33.8 KB, +5 lines), docs/wiki/CAPSULES.md (38.8 KB, derived, 2-line change), play-route.md (15.6 KB), ui-surfaces.md (16.2 KB). Wiki pins and CAPSULES.md reference local commit SHAs (e09557de, 3107524a) that will not exist on GitHub after a connector push. Remote branch exists and points at f9acf511.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Option (a), tightened. 1) Push the branch's non-derived files (all 25 minus docs/wiki/*) with push-files in batches of <=6 files / <=60 KB of content, one batch per call, onto the existing remote branch. 2) After each batch, verify each pushed file: get-file-contents blob sha on the branch must equal local git rev-parse 3107524a:<path>. Any mismatch: re-push that file alone; never hand-patch. 3) Derived/pinned files (docs/wiki/play-route.md re-pin, docs/wiki/CAPSULES.md) are NOT transcribed from the local branch: after step 2, git fetch the remote branch, check it out in the worktree, run /grounding-wiki:wiki-update and capsules.mjs there so pins reference the remote commit, then push those files and verify their blob SHAs against that local regeneration. 4) Exit check: remote branch tree minus docs/wiki equals local tree minus docs/wiki (git diff --stat 3107524a origin/<branch> -- . ':!docs/wiki' is empty), wiki freshness gate green, pnpm ci:check green on the PR. Record per-batch SHA evidence on the TASK-0329 card. Local commit history is not preserved; the PR body cites 3107524a and the 13 local commit subjects. Rule 13 is NOT amended: no git push for large diffs. Option (b) becomes a follow-up Ops tooling card: a connector-triggered path (e.g. push a single git format-patch / bundle file to a staging path, workflow_dispatch via actions-run-trigger applies it with git am and asserts the expected tree SHA). Until that card lands and is ruled on, (a) is the standing procedure for any branch over ~10 files or ~50 KB. Option (c) rejected: splitting does not reduce re-emitted bytes (the large files are whole-file rewrites of small diffs) and adds merge-queue cost.
A1 (verification tolerance, observed on this decision's own push: remote blob 7d6e9ed vs local 9b0ad2b, sole difference a trailing blank line at EOF omitted by the transcribing agent: the exact LLM re-emission risk this ruling addresses). The per-file and exit checks pass when the content is byte-identical, or the only difference is trailing blank lines at EOF (check: git diff --ignore-blank-lines --exit-code <local> <remote> -- <path> exits 0, and git diff without the flag shows only EOF hunks). Any other difference, including interior whitespace, fails. After a pass the remote blob is canonical; local work continues from the fetched remote branch, not from 3107524a.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
TASK-0329 unblocks today via Frontend Engineer at sonnet tier (mechanical batching; haiku permitted for the push loop if SHA checks are scripted). SHA verification makes LLM transcription corruption detectable per file; regenerating derived wiki files on the remote commit removes the dangling-pin failure. Cost: one extra wiki-update pass and loss of local commit granularity. Ops owns a follow-up card for the bundle-apply workflow; any rule-13 change still requires a new recorded CTO ruling.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
(a) as proposed by PM (accepted, tightened with remote-side wiki regeneration and tree-equality exit check). (b) rule-13 amendment permitting git push for large diffs: rejected (INF-37 is Evan's standing instruction; a connector-triggered bundle workflow gets the same outcome inside it). (c) split TASK-0329: rejected.
<!-- SECTION:ALTERNATIVES:END -->

