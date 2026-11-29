# Plan — spec 140

1. Migration `0010`: `dm_model_calls.reply_excerpt text` (nullable).
2. `dm/pipeline/redact.ts` `redactSecrets`; `call.ts` `settle` takes the reply and stores `excerptOf(redactSecrets(reply))` for non-ok outcomes.
3. `RecordedCall.replyExcerpt`; `insertModelCall` writes it; `listFailedCalls`.
4. Debug calls route returns it; `exportSession` returns `failedCalls`; `writeRunDir` writes `failed-calls.json`.
5. Tests: unit in `test/dm/call.test.ts`; worker integration for the ledger row; export test.
