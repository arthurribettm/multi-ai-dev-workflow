---
name: handoff
description: Updates the project's HANDOFF.md with current state so any AI tool (Claude Code, Codex, Antigravity) or new session can pick up cleanly. Use at the end of a session, before hitting a quota limit, or when the user asks for "handoff" or /handoff.
---

# Handoff

1. Identify the current project (current working directory or the path the user named). Read its `AGENTS.md` and `CLAUDE.md`: if they direct status updates to a different file, write there following that project's rules and skip `HANDOFF.md`. Otherwise, use `HANDOFF.md` at the project root (create it if missing).
2. Gather facts from this session: `git status --short`, `git diff --stat`, `git log --oneline -5` (if it is a git repo), and what was completed or decided in this conversation.
3. Rewrite `HANDOFF.md` in this short format:

```markdown
# Handoff: <project-name>

Updated: YYYY-MM-DD

## Status

<1-3 lines: where the project stands right now>

## Done (last session)

- ...

## Next

- [ ] <task> (owner: antigravity / claude / codex / human)

## Decisions

- <decision> (reason: <why>)

## Risks and open items

- ...
```

4. Keep older decisions that still apply. Remove completed items from `Next`.
5. Never write secrets, passwords, API keys, tokens, or `.env` contents.
6. Do not commit unless the user explicitly asks.
