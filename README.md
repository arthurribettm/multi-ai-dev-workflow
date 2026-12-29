[English](README.md) · [Português](README.pt-BR.md)

![Switch AIs without starting over: any AI reads the same project files](docs/banner.svg)

# Multi-AI dev workflow

You're halfway through a feature and your AI hits its limit. You open another one, and it knows nothing.

This is a small set of files that fixes that. Use it with two AIs, five, or just one that forgets.

## Try it on one project

1. Copy [`AGENTS.md`](templates/AGENTS.md) and [`HANDOFF.md`](templates/HANDOFF.md) into your project and fill in the blanks.
2. Before you stop, tell your AI:

   > Update HANDOFF.md with where we are, what's next and what we decided.

3. Open any other AI in the same folder and say:

   > Read AGENTS.md and HANDOFF.md, then continue.

That's the whole idea. Everything below is optional.

## What's in the box

| File | What it's for |
|---|---|
| [`templates/AGENTS.md`](templates/AGENTS.md) | The rules of the project, written once |
| [`templates/HANDOFF.md`](templates/HANDOFF.md) | Where the work stopped, what's next and why |
| [`ROUTING.md`](ROUTING.md) | How to choose an AI for each task without burning your limits |
| [`skills/handoff`](skills/handoff/SKILL.md) | Writes the handoff for you |
| [`skills/new-project`](skills/new-project/SKILL.md) | Sets up the files in a project |
| [`skills/daily-plan`](skills/daily-plan/SKILL.md) | Turns today's list into separate AI sessions, with prompts ready to paste |

Your tool doesn't read `AGENTS.md`? Give it a one-line file that points there. [`templates/CLAUDE.md`](templates/CLAUDE.md) does this for Claude Code.

## Habits that help

- **One task, one session, one branch.** Two AIs in the same files make a mess. [Git worktrees](https://git-scm.com/docs/git-worktree) keep them apart.
- **Start with the cheap model.** Move up when it struggles, not before.
- **Don't split small jobs.** Each new session has to read the project again.
- **Get a second opinion when it matters.** Login, data, money, production: let a different AI review those.
- **Keep secrets out of all of it.** These files get read by every tool you use.

## Share skills between tools

Skills are folders with instructions an AI can load. Keep one copy and link it wherever your tools look:

```bash
# macOS and Linux
./scripts/link-skills.sh ~/.claude/skills ~/.agents/skills
```

```powershell
# Windows
.\scripts\link-skills.ps1 -All -SourceRoot "$HOME\.claude\skills" -TargetRoots "$HOME\.agents\skills"
```

To see what would happen first, use `./scripts/link-skills.sh --dry-run ...`, or add `-DryRun` at the end on Windows. Folders that already exist are left alone.

## Make it yours

Rename things, delete what you don't need, swap in your own tools. If you find a better habit, [open an issue](https://github.com/arthurribettm/multi-ai-dev-workflow/issues).

[MIT](LICENSE)
