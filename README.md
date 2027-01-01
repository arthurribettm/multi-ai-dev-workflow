[English](README.md) · [Português](README.pt-BR.md)

# One conversation, many AIs

I talk to one AI. It decides what matters, hands the work to the others and tells me what I need to know.

I use this every day, with Claude, Codex and Gemini, across several projects and two computers. This repository explains how it works and has a [kit ready to copy](#copy-the-kit).

![How it works: I talk only to the Assistant. It hands work to the Hubs, one per project, and to Operations, which opens workers and tests what they return. Results come back through an inbox. Each project keeps its memory in files: panel, context, decisions, my notes and AI notes.](docs/team-en.png)

## Who does what

| Role | Job | Talks to me? |
|---|---|---|
| **Assistant** | Keeps the big picture, disagrees when needed and writes the plan for the day | Always |
| **Operations** | Takes the next item in the queue, gives it to a worker and tests what comes back | No |
| **Hub** | Owns one project: knows its rules, its history and the next step | Only when I want detail |
| **Worker** | Does one closed task and leaves | No |
| **Infrastructure** | Looks after the bots, the scripts and both computers | No |

Any AI can take any role. I pick the cheapest one that does the task well: [how to choose](ROUTING.md).

![Three steps, fast, standard and strongest, with Claude, Gemini and ChatGPT on every one. Start low and go up when the AI struggles.](docs/levels-en.png)

## The path of a request

1. I ask in the chat, in my own words.
2. The Assistant defines what a good result looks like and writes it in the [queue](kit/operations/QUEUE.md).
3. Operations opens a worker with a [closed brief](kit/briefs/worker.md): what to do, where it can touch and how to prove it is done.
4. Operations opens the result and tests it. **An AI's report is not proof.**
5. One line lands in the [inbox](kit/assistant/INBOX.md). The Assistant reads it and tells me only what matters.

## The memory: Obsidian

A chat forgets. So each project has a folder of text files, which I open in [Obsidian](https://obsidian.md) and the AIs read directly. Any new AI joins the project by reading the same files.

| File | Answers | Who writes |
|---|---|---|
| `PANEL` | Where is the project today? | The AI, at the end of each session |
| `CONTEXT` | What is it, what for and with which rules? | Changes little |
| `DECISIONS` | What did we decide, and why? | The AI records it, with a fixed number |
| `MY-NOTES` | What do I think about it? | **Only me.** The AI reads it and never deletes |
| `AI-NOTES` | What was tried and didn't work? | The AI |

The reason behind each decision matters most. Without it, the next AI suggests again what was already ruled out.

## The dashboard

![Example dashboard: what needs me on the left and the projects on the right](docs/dashboard.png)

It answers two questions: **what needs me** and **how each project is doing**. The AIs don't edit it. Each Hub updates only the status of its own project, and the dashboard is built from that.

Mine lives in Notion, so I can open it on my phone: a script takes the status there and brings my answers back. The kit has a simpler version that opens in the browser and needs no account. The projects in the picture are made up.

## Two modes

| I'm around | I'm out or asleep |
|---|---|
| **Partner:** the AI brings options, recommends one and waits for my yes on big things | **Pilot:** it asks nothing, follows what was already decided and writes down every action |

When I come back from pilot, the first message has at most eight lines: what was done, what got stuck and what depends on me.

## What no AI does

Pay, use a password, solve a captcha or write to someone else in my name. A written rule helps, but it can be forgotten. So for the most serious cases, a script blocks the action before it happens.

## What went wrong and became a rule

| What happened | What changed |
|---|---|
| Reports landed in the middle of my conversation | They go to a file, and only urgent things interrupt |
| The app closed idle chats, and their alarms went with them | The alarm clock lives outside the chat, in the system scheduler |
| What lived only in the conversation was gone when the chat closed or filled up | What matters goes to a file before the session ends |
| The list of things that needed me reached 39 items and got tiring | Only what an AI can't solve gets in, and urgent items have a limit |
| An AI's report sounds right even when it isn't | Whoever checks opens the result, and is not whoever did it |

## Copy the kit

You need [Node](https://nodejs.org) 20 or newer and an AI that can read and write files in a folder.

1. Download this repository and copy the [`kit`](kit) folder anywhere you like. In Obsidian, use "Open folder as vault".
2. Create your first project:

   ```bash
   node hq.mjs project "My project"
   ```

3. Open your AI in that folder and paste:

   > You are the Assistant. Read AGENTS.md and assistant/ROLE.md. Ask me questions, one at a time, until you can fill in my project's CONTEXT.md and the priorities in NOW.md. Do not invent anything.

4. Open another chat, call it "My project · Hub" and paste:

   > You are the Hub of this project. Read AGENTS.md and its folder in brain. Tell me in three lines where it stands and what comes next.

5. Save the next step the Hub gave you. The name of the project turns into `my-project`:

   ```bash
   node hq.mjs set my-project --next "Fill in CONTEXT.md with the Assistant"
   ```

6. See the dashboard and look for problems:

   ```bash
   node hq.mjs dashboard
   node hq.mjs check
   ```

`check` tells you when a project has gone quiet or has no next step, a deadline passed, a link broke, too much is urgent or a file looks like it has a secret. It knows some common key formats, not all of them.

## How I recommend using it

- **First week:** only the Assistant, one project and the memory. If that doesn't help, the rest won't either.
- **Then:** one Hub for each project you touch every week. A stopped project doesn't need an open chat.
- **Operations and pilot come last,** when the queue has work that doesn't depend on you.
- **In the morning:** ask for the summary and pick up to three things. **At night:** ask it to write down what changed.
- **Small task:** do it in the same conversation. Opening another AI costs more than solving it.
- **Once a week:** run `check` and close what no longer matters.

Pilot mode needs something to wake the chat, such as the system scheduler, and an app that accepts messages from outside. The kit has the rules, not that program. I use Orca to open the chats and send messages between them.

**Only one AI and one project?** Two files are enough: [`AGENTS.md`](templates/AGENTS.md) with the rules, and [`HANDOFF.md`](templates/HANDOFF.md) with where you stopped.

**Extras:** three ready-made [skills](skills), to plan the day, hand work over and prepare a project, and two [scripts](scripts) that link a skills folder to more than one AI.

## Limits

- This is how I work, not a product. The files work with any AI that can read a folder; opening chats and sending messages between them depends on the app you use.
- More AIs cost more. Each one has to read the project again, so small tasks stay in one session.
- It still makes mistakes. Checking reduces them and doesn't remove them.

[MIT](LICENSE)
