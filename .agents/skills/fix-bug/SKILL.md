---
name: fix-bug
description: Diagnose and fix one bug or one failed check. Use when the user types /fix-bug or reports something broken.
---
1. Use the user's description; if none, take the first FAIL in the latest report.
2. Reproduce it first. State the root cause.
3. Make the smallest fix. No unrelated changes.
4. Re-run the failed check, the build and the security audit in `docs/SECURITY.md`. Log the result in `docs/PROGRESS.md`.
5. If two attempts fail, stop, mark `[!]` and explain the options.
