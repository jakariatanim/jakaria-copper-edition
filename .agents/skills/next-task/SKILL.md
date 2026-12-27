---
name: next-task
description: Do the next unfinished task of the current phase. Use when the user types /next-task or asks to continue.
---
1. Read `docs/PROGRESS.md`. If a task is `[!]`, report it and ask how to proceed.
2. Take the first `[ ]` task of the current phase. If none is left, tell the user to run `/check-phase` and stop.
3. Read its pass criteria in `docs/PHASES.md`. State a short plan in 3 lines or fewer.
4. Implement only that task.
5. Verify: run the build if a project exists; view UI changes in the browser at 375px and 1280px.
6. Run the security audit in `docs/SECURITY.md`. Mark `[x]` only if verified and the audit has no FAIL. Add one session-log line: date, task ID, result, evidence.
7. Report and name the next command.
