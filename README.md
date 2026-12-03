# multi-ai-dev-workflow

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Tools: Claude Code | Codex | Antigravity](https://img.shields.io/badge/Tools-Claude%20Code%20%7C%20Codex%20%7C%20Antigravity-black.svg)

My daily workflow for building across Claude Code, Codex, and Antigravity (Gemini) without burning through weekly quotas or losing context between sessions.

## The problem

I use three AI coding tools every day: Claude Code, Codex, and Antigravity (Gemini). Each one has its own weekly quota, its own rules file conventions, and its own local state. Without structure, three things break quickly:

1. One account hits its weekly limit mid-week while the other two sit idle.
2. Switching tools or moving between my PC and my phone means re-explaining the project state from scratch.
3. Editing the same repo from parallel sessions creates messy diffs and conflicting changes.

## How this workflow solves it

- **Two consoles, shared quotas**: I run Orca on my PC (which launches the real `claude`, `codex`, and `agy` CLIs so hooks, skills, and project rules still apply) and T3 Code on my phone. Both draw from the same provider quotas, so I never run the same task in both.
- **One git worktree per task**: Independent tasks get their own worktree, keeping parallel diffs isolated and easy to review.
- **One shared rules file**: Every project keeps its rules in `AGENTS.md`, which Antigravity and Codex read directly. `CLAUDE.md` imports it with `@AGENTS.md`.
- **One shared state file**: `HANDOFF.md` tracks status, recent work, next steps, and decisions. Running `/handoff` at the end of a session lets any tool pick up cleanly next time.
- **Shared skills via junctions**: Skills live once in `~/.claude/skills/` and are linked into `~/.gemini/config/skills/` and `~/.agents/skills/` using NTFS junctions (`scripts/link-skills.ps1`).
- **Dynamic routing (`ROUTING.md`)**: No provider has a fixed role. Before each task, I pick the provider and model by task type, size, risk, remaining quota, and token cost.
- **Optional token saver**: Condensing noisy CLI output (for example with `rtk`, keeping `rtk proxy <cmd>` as a fallback when output looks incomplete) stretches session budgets further.

## Workflow overview

```mermaid
flowchart TD
    Consoles["Consoles: Orca (PC) / T3 Code (Phone)"] --> Routing["Routing Method (ROUTING.md)"]
    Routing --> Claude["Claude Code"]
    Routing --> Codex["Codex"]
    Routing --> Antigravity["Antigravity (Gemini)"]
    Claude --> Workspace["Shared Workspace Layer"]
    Codex --> Workspace
    Antigravity --> Workspace
    Workspace --> W1["Git worktree per task"]
    Workspace --> W2["AGENTS.md + CLAUDE.md"]
    Workspace --> W3["HANDOFF.md"]
    Workspace --> W4["Shared skills via junctions"]
```

## Repository contents

- [`ROUTING.md`](ROUTING.md): Generalized decision method, economy rules, tool constraints, and a blank model catalog table to fill with your own accounts.
- [`templates/AGENTS.md`](templates/AGENTS.md): Project rules template read by all three tools.
- [`templates/CLAUDE.md`](templates/CLAUDE.md): One-line `@AGENTS.md` import for Claude Code.
- [`templates/HANDOFF.md`](templates/HANDOFF.md): Session handoff template.
- [`skills/handoff/SKILL.md`](skills/handoff/SKILL.md): Updates `HANDOFF.md` at the end of a session or before switching tools.
- [`skills/new-project/SKILL.md`](skills/new-project/SKILL.md): Sets up `AGENTS.md`, `CLAUDE.md`, `HANDOFF.md`, and an optional project index entry.
- [`skills/daily-plan/SKILL.md`](skills/daily-plan/SKILL.md): Splits the day's work into independent sessions with provider, model, and ready-to-paste prompts.
- [`scripts/link-skills.ps1`](scripts/link-skills.ps1): Creates NTFS junctions from `~/.claude/skills/` to Antigravity and Codex skill folders, with `-DryRun`.

## How to adopt it

1. Copy `templates/AGENTS.md`, `templates/CLAUDE.md`, and `templates/HANDOFF.md` into your project (or run `/new-project` after installing the skills).
2. Copy the three folders in `skills/` into `~/.claude/skills/` and run `scripts/link-skills.ps1 -All -DryRun` first, then without `-DryRun` on Windows (on macOS or Linux, create symlinks with `ln -s`).
3. Copy `ROUTING.md` into your local workflow folder (for example `~/projects/ai-workflow/`) and fill in your own providers, model tiers, and quota reset schedule.
4. On PC with Orca: open each agent (`claude`, `codex`, `antigravity`) manually once in a tab to clear first-run setup prompts (theme, trust dialogs) before dispatching workers, and disable anonymous usage sharing if desired.
5. On phone with T3 Code: sign in to your providers and change new thread permissions from `Full access` to `Auto-accept edits`.
6. Start the day with `/daily-plan` to plan parallel sessions, and end every session with `/handoff`.

## Lessons learned

- **PowerShell execution policy breaks `npm` and `npx`**: Windows PowerShell with `Restricted` policy blocks `npm.ps1` and `npx.ps1`. Tell every agent in `AGENTS.md` to use `npm.cmd` and `npx.cmd`.
- **Non-interactive Git Bash and `fnm`**: When `fnm` wraps `cd`, non-interactive shells can fail on directory changes. Using `builtin cd` avoids it.
- **Delegation has a context tax**: Every new session or worker re-reads the project context. Only delegate or fan out when the slice is large enough to pay back that cost, and keep chained tasks on the same topic inside the same session to reuse prompt cache.
- **Save second-model review for real risk**: Having another provider review code only pays off on large or high-risk changes (auth, data, production). Pick the cheapest model with quota headroom from a different provider than the author.
- **Check default reasoning effort**: Some CLIs default to their highest reasoning setting and burn weekly quota quickly. Drop daily coding to medium effort and save high effort for hard bugs or risky changes.
- **Clear first-run prompts before automating**: If you dispatch an agent as an Orca worker before finishing its interactive first-run setup in a normal tab, the worker stalls waiting for input.
- **Never duplicate a task across consoles**: Orca and T3 Code share the same provider quotas and can fight over the same branch or handoff state.

## Limitations

- `scripts/link-skills.ps1` uses Windows NTFS junctions; macOS and Linux users need standard symlinks instead.
- Quota checking is still manual (Orca usage panel on PC, `Ctrl+U` in T3 Code on phone).
- Some capabilities remain tied to one tool (Claude Code plugins and MCP servers; Antigravity app features such as `/swarm`, `/goal`, and Workflows).
- Calling one agent CLI from inside another outside Orca has platform quirks on Windows (for example, plugin-invoked Codex cannot write files, and headless `agy -p` only runs allowlisted commands).
- `HANDOFF.md` only works if you remember to run `/handoff` before closing a session or hitting a quota limit.

## License

[MIT](LICENSE)
