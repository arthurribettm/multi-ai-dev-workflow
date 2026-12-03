# Project Rules

## Overview

<One-sentence description of what this project does.>

## Stack

- Language / Runtime: `<e.g. TypeScript / Node.js 22>`
- Framework: `<e.g. Next.js / FastAPI>`
- Database / Storage: `<e.g. PostgreSQL / SQLite / none>`

## Commands

- Install: `<e.g. npm.cmd install>`
- Dev: `<e.g. npm.cmd run dev>`
- Build: `<e.g. npm.cmd run build>`
- Test: `<e.g. npm.cmd test>`
- Lint / Typecheck: `<e.g. npm.cmd run lint>`

Windows note: PowerShell with `Restricted` execution policy blocks `npm.ps1` and `npx.ps1`. Always run `npm.cmd` and `npx.cmd`.

## Key directories

- `<src/>`: `<main application code>`
- `<tests/>`: `<unit and integration tests>`

## Rules

1. Read `HANDOFF.md` at the start of every session if it exists.
2. Do only what the current task asks. Do not refactor unrelated code.
3. Never commit, push, merge, or deploy unless the user explicitly asks.
4. Stay in the assigned git worktree; do not switch branches or edit sibling worktrees.
5. Never print, copy, or commit secrets, tokens, or `.env` files. Reference `.env.example` for required variable names.
6. If a command is blocked by permissions or sandbox policy, report the block instead of trying workarounds.
7. Keep your final summary concise: files changed, what was done, commands run and their results, and anything left open.

## State

Project state is tracked in `HANDOFF.md` at the repository root. Update it with `/handoff` before ending a session with open work.
