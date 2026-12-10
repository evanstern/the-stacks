---
id: TASK-0372
title: Polish intent pill wording and labels (T116 minor findings, spec 091 part 2)
status: To Do
assignee: []
created_date: '2026-11-29T10:26:40Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - web
  - ux
milestone: m-19
dependencies: []
ordinal: 354000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Follow-up from the T116 live Brave check (INF-78, specs/091-mud-stream-and-composer/evidence/live-check-part2.md). Non-blocking, from TASK-0329. (a) The refusal pill text runs together with no separator (words and detail spans, components/intent-pill.tsx), and the detail repeats the words. (b) Raw kind ids show as labels (say_to, ask_dm, ooc, party, whisper) in the pill and dropdown hints; use KIND_LABEL words. (c) A bare '/' shows a red 'Unknown command' pill while the verb dropdown is open; suppress it. (d) The /help pill ('That command needs more') gives no hint that /? is composer help.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Refusal pill words and detail are separated in the text and do not repeat, with a test
- [ ] #2 Pill and dropdown hints use KIND_LABEL words, not raw kind ids, with a test
- [ ] #3 A bare / with the dropdown open shows no refusal pill, with a test
- [ ] #4 The /help pill points to /? for composer help, with a test
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
