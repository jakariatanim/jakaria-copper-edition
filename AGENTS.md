# Portfolio project: agent instructions

Static English-only portfolio. React + Vite + TypeScript + Tailwind, Cloudflare Pages, Web3Forms.

## Read before any work
1. `docs/PROGRESS.md`: current phase and next task.
2. `docs/PHASES.md`: that phase's tasks and pass criteria.
3. `docs/BLUEPRINT.md`: only the sections the task needs.

## Rules
- Work on one task at a time, only in the current phase. Do not pull work from later phases.
- A task is `[x]` only after you have run or viewed the result. Write the evidence in the session log.
- Never set a phase to `PASSED`. Only the user can, through `/approve-phase`.
- Never invent projects, metrics, skills, testimonials or links. Unknown content is written as `[PLACEHOLDER: what is needed]`.
- No `.env` files or private keys in Git. The Web3Forms access key is public and read from `VITE_WEB3FORMS_KEY`.
- Ask before adding a dependency, changing a locked decision (`docs/DECISIONS.md`) or deleting files.
- Do not commit, push or deploy unless the user asks. After each verified task, suggest a commit so work can be rolled back.
- Do not edit `scripts/verify-phase.mjs` to make a check pass.
- If blocked, mark the task `[!]`, record the reason in `docs/PROGRESS.md` and stop.
- Reply to the user in the language they write in. Code and site text stay in English.

## Security audit (mandatory)
After every task and every fix, follow `docs/SECURITY.md` without being asked. A task with a failed audit is never `[x]`.

## Finish every task with
What changed, how it was checked, what is left, and the next command to type.
