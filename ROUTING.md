# Provider and Model Routing

There are no fixed roles in this workflow. Claude Code, Codex, and Antigravity (Gemini) can all plan, write code, review, debug, research, and draft docs. Before each task, pick the cheapest provider and model that will do the job well.

## Decision method (before each task)

1. **Task**: Classify the type (read/summarize, code, review, debug, research, writing), size, and risk (auth, data integrity, money, production).
2. **Remaining quota**: Check how much weekly quota each provider still has left (Orca usage panel on PC, `Ctrl+U` in T3 Code on phone). Prefer the provider with the most headroom.
3. **Token cost**: Start at the cheapest tier that fits the task:
   - Tier 1 (fast / low effort): reading, summarizing, search, simple lookups, mechanical edits.
   - Tier 2 (standard / medium effort): everyday coding, tests, and writing.
   - Tier 3 (top / high effort): hard bugs, architecture, and high-risk changes.
4. **Hard constraints**: Route tasks that only one tool can perform directly to that tool (see list below).
5. **Weak result**: If a model struggles, move up one tier or switch providers. Do not repeat the exact same prompt on the same model.

When proposing a plan, state the provider, model, and short reason for each task.

## Economy rules

- **Respect the context re-read cost**: A new session, worker, or fan-out forces the new agent to re-read project context. Only delegate when the work slice is large enough to justify that overhead.
- **Keep chained work together**: Follow-up tasks on the same topic stay in the same session and provider to reuse context and prompt cache.
- **Limit second-model reviews**: Only ask a second model to review large or risky changes. Use the cheapest model with quota headroom from a different provider than the author.
- **Never duplicate tasks**: Never run the same task simultaneously in Orca and T3 Code, or across two sessions.
- **Gate maximum effort**: Use top reasoning effort only after a lower tier failed or when risk demands it.

## Hard constraints

- **Claude Code only**: Skills that rely on Claude plugins, local MCP servers, or file-generation skills (spreadsheets, PDFs, slides, word docs).
- **Antigravity app only**: `/swarm`, `/goal`, Workflows, and Gemini-driven browser automation inside the Antigravity app.
- **Orca**: Cross-provider workers (`orca orchestration worker-start`), scheduled Automations (Claude or Codex), and Orca's embedded browser for any agent.
- **Platform and nesting limits**: Calling one CLI from inside another outside Orca can hit OS or sandbox limits (for instance, plugin-invoked Codex on Windows is read-only for review/diagnostics, and headless `agy -p` only runs allowlisted commands). Prefer Orca workers when delegating on PC.
- **Human only**: Visual brand assets, logins, passwords, API keys, payments, final merges, and production deploys.

## Fill in your own model catalog

Copy this table into your local copy of `ROUTING.md` and replace the blanks with the plans, model IDs, and reset windows for your own accounts:

| Provider | Plan and Reset | Fast Tier | Standard Tier | Reasoning Tier | Effort Default Note | Constraints |
| --- | --- | --- | --- | --- | --- | --- |
| Claude Code | `<your-plan / reset-day>` | `<fast-model-id>` | `<standard-model-id>` | `<top-model-id>` | Check `/effort` (prefer medium for daily work) | Required for Claude plugins/MCPs |
| Antigravity (Gemini) | `<your-plan / reset-day>` | `<fast-model-id>` | `<standard-model-id>` | `<top-model-id>` | Check reasoning level suffix or selector | App-only for `/swarm`, `/goal`, Workflows |
| Codex | `<your-plan / reset-day>` | `<fast-model-id>` | `<standard-model-id>` | `<top-model-id>` | Override high defaults to medium for daily work | Check write permissions if nested inside another CLI |

Keep your catalog honest: record only model IDs and behaviors you have actually tested in your environment, and update the table when plans or defaults change.

## When a quota gets tight

- **Above ~80% weekly usage**: Reserve that provider for tasks only it can do; route everything else to providers with headroom.
- **Quota exhausted**: Run `/handoff` to update `HANDOFF.md` and continue the task in another provider.
