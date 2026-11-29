# Spec: Failed commit/intent/ruling turns tell the player (TASK-0345)

Follows spec 114 FR-008..010 (failed talk turn → public `ai:dm` ooc notice).

- FR-001: A failed turn whose trigger is `talk`, `commit`, `intent` or `ruling` appends exactly one public `ai:dm` ooc notice (`READ_FAILURE_TEXT`), in addition to the existing `dm`-visibility operator notice.
- FR-002: The worker calls one helper (`readNotice`) once per failure on every failure exit (presence, seed, node failure), so no failure writes two public notices.
- FR-003: Other triggers (scene-start, manual, npc-turn, approval, reconcile, held) are unchanged.
- Cost/latency: no model call added; one extra gate submit per failed turn.
