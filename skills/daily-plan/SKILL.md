---
name: daily-plan
description: Plans the user's workday as a list of independent sessions (Orca on PC, T3 Code on phone), each assigned a provider and model using the routing method, plus human-only items. Use when the user shares what they need to get done today, asks for a "daily plan", "what should I work on today", or /daily-plan.
---

# Daily Plan (Multi-AI: Orca on PC, T3 Code on Phone)

1. Read only what is needed:
   - Your local project index (for example `~/projects/ai-workflow/PROJECTS.md`) if you maintain one, for project paths.
   - `HANDOFF.md` for each project the user mentioned (or the status file specified in that project's `AGENTS.md`/`CLAUDE.md`).
   - Any optional context note the user explicitly points to. Never expose items marked private or confidential.
2. Break the request into independent tasks. Assign each task a session with a provider and model chosen using `ROUTING.md` (no fixed roles):
   - Task type, size, and risk.
   - Remaining weekly quota per provider (if the user did not share it, ask or assume equal headroom and state that assumption).
   - Token cost: pick the lowest tier that does the job well.
   - Hard constraints (skills or features tied to one tool).
   - **Human-only tasks**: visual assets, logins, secrets, billing, final merges, production deploys, and business decisions.
3. Output a short list, one entry per session:
   - Project folder, provider, model and effort level, short reason, and whether it runs in parallel or after another session.
   - A ready-to-paste prompt containing: goal, target files, done criteria, and "do not commit, push, or deploy".
4. If the user asks you to dispatch work directly from the current session, only delegate slices large enough to justify the context re-read cost (use `orca orchestration worker-start` inside Orca, or CLI fallbacks outside Orca). Run independent tasks in parallel and dependent ones in sequence. On completion, check `git diff --stat` and the returned summary.
5. At the end of the day, update the state of every modified project with the `handoff` skill.
