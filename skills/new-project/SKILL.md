---
name: new-project
description: Prepares a new or existing project for the multi-AI workflow by setting up AGENTS.md, CLAUDE.md, and HANDOFF.md, and optionally registering it in your local project index. Use when the user asks to "prepare", "configure", or "add" a project, or /new-project.
---

# Prepare Project for the Multi-AI Workflow

Never overwrite an existing file blindly. Read before changing anything.

1. Identify the target project folder (the path provided by the user or the current working directory).
2. Read what already exists: `CLAUDE.md`, `README.md`, `package.json` (or language equivalent), `AGENTS.md`, and `HANDOFF.md`. Never read `.env`.
3. Configure project rules:
   - `AGENTS.md` is the shared source of truth (many tools read it directly; the others get a short file that points to it, such as `CLAUDE.md` with `@AGENTS.md`).
   - If `CLAUDE.md` exists without `AGENTS.md`: create `AGENTS.md` with the general project rules copied from `CLAUDE.md` (overview, stack, commands, general rules) and show it to the user. Only after confirmation, add `@AGENTS.md` at the top of `CLAUDE.md` without deleting existing content. Keep Claude-only rules in `CLAUDE.md`.
   - If both exist: check that `CLAUDE.md` imports `@AGENTS.md` and that key commands (dev, build, test, lint) are documented; add anything missing.
   - If neither exists: create a short `AGENTS.md` (overview, stack, install/dev/build/test commands, key directories, rules: do not commit/push/deploy without request, never print secrets, name of `.env.example`) and a `CLAUDE.md` containing `@AGENTS.md`.
4. Configure state tracking: if `CLAUDE.md` or `AGENTS.md` points status to another file, follow that convention. Otherwise, initialize `HANDOFF.md` using the `handoff` skill.
5. If you keep a local project index (for example `~/projects/ai-workflow/PROJECTS.md`), register the project there (name, path, one-line description, stack) if not already listed.
6. Report the files created or updated. Do not commit.
