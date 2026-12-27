---
name: check-phase
description: Verify the current phase against its pass criteria. Use when the user types /check-phase. It does not add features.
---
1. Read the current phase number from `docs/PROGRESS.md`.
2. Run `node scripts/verify-phase.mjs <number>` and read `docs/reports/phase-<number>.md`.
   Also run `node scripts/security-check.mjs` and the phase-check list in `docs/SECURITY.md`; record both in the report.
3. Go through every manual check of this phase in `docs/PHASES.md` in the browser. Record PASS, FAIL or NOT TESTED with evidence in the same report. Never mark PASS for something you did not test.
4. On any FAIL, reopen the related task as `[ ]` and list it.
5. Set the phase status to `REVIEW` only if the script passes and nothing is FAIL. List NOT TESTED items for the user to check.
6. Do not fix anything in this run. Tell the user to type `/fix-bug`, or `/approve-phase`.
