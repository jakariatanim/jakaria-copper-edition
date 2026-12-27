---
name: approve-phase
description: Close the current phase after the user approves it. Only when the user types /approve-phase.
---
1. Refuse if the phase status is not `REVIEW`; say what is missing.
2. Run `node scripts/verify-phase.mjs <number>` again. Also run `node scripts/security-check.mjs`. Stop if either fails.
3. List NOT TESTED items and ask the user to confirm each was checked.
4. Set the phase to `PASSED` with today's date, set the next phase to `IN PROGRESS`, update "Current phase".
5. Suggest a commit message. Commit only if the user says yes.
