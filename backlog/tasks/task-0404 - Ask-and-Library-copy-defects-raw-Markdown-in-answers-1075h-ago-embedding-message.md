---
id: TASK-0404
title: >-
  Ask and Library copy defects: raw Markdown in answers, '1075h ago', embedding
  message
status: To Do
assignee: []
created_date: '2026-12-10T06:24:00Z'
labels:
  - web
  - ws:web
  - ux
  - defect
milestone: m-19
dependencies: []
ordinal: 384000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Two copy defects from the 2026-12 UX review (D11, D14).
D11: Ask answers show raw Markdown (finding F35; shot 29).
D14: Library copy reads '1075h ago' and 'no embedding purpose configured' (finding F37).
Related: TASK-0392 (structured table and stat-block rendering of passage text).
Source: docs/design/ux-review-2026-12/findings.md section 5, Bucket 1 (branch task-0397-ux-design-round until its PR merges). Seen on the vm-104 dev deploy, build 77b121d6, 2026-12-09 and 2026-12-10.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 An Ask answer renders its Markdown: emphasis, lists and headings
- [ ] #2 A Library age older than 48 hours shows in days, or as a date
- [ ] #3 The Library shows no configuration message to a non-operator, and the operator's message says what to do
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
