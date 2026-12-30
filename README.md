[English](README.md) · [Português](README.pt-BR.md)

# One conversation, many AIs

I talk to one AI. It decides what matters, hands the work to the others and tells me what I need to know.

I use this every day, with Claude, Codex and Gemini, across several projects and two computers. This repository explains how it works and has the files to build your own.

```mermaid
flowchart TD
    Me([Me]) <--> A[Assistant<br/>talks, prioritizes, pushes back]
    A -->|queue| O[Operations<br/>runs and checks]
    A -->|requests| H[Hubs<br/>one owner per project]
    O --> W1[Worker]
    H --> W2[Worker]
    O -->|inbox| A
    H -->|inbox| A
    H -->|status| P[(Dashboard)]
    P <--> Me
```

## Who does what

| Role | Job | Talks to me? |
|---|---|---|
| **Assistant** | Keeps the big picture, disagrees when needed and writes the plan for the day | Always |
| **Operations** | Takes the next item in the queue, gives it to a worker and tests what comes back | No |
| **Hub** | Owns one project: knows its rules, its history and the next step | Only when I want detail |
| **Worker** | Does one closed task and leaves | No |
| **Infrastructure** | Looks after the bots, the scripts and both computers | No |

Any AI can take any role. I pick the cheapest one that does the task well: [how to choose](ROUTING.md).

## The path of a request

1. I ask in the chat, in my own words.
2. The Assistant defines what a good result looks like and writes it in the [queue](system/QUEUE.md).
3. Operations opens a worker with a [closed brief](system/worker-brief.md): what to do, where it can touch and how to prove it is done.
4. Operations opens the result and tests it. **An AI's report is not proof.**
5. One line lands in the [inbox](system/INBOX.md). The Assistant reads it and tells me only what matters.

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
| A decision stayed in the conversation and was lost in the next session | What matters goes to a file before the session ends |
| The list of things that needed me passed 30 items, and I stopped looking | Only what an AI can't solve gets in, and urgent items have a limit |
| A worker said "done" and it wasn't | Whoever checks is not whoever did it |

## Start small

You don't need all of this. I started with two files.

1. **One AI that forgets:** copy [`AGENTS.md`](templates/AGENTS.md) and [`HANDOFF.md`](templates/HANDOFF.md) into your project. The first keeps the rules; the second, where you stopped.
2. **Two or more AIs:** add the [routing guide](ROUTING.md) and the [worker brief](system/worker-brief.md).
3. **Several projects:** add [the roles](system/roles.md), the queue, the inbox and the [modes](system/modes.md).

## Limits

- This is how I work, not a product. The files work with any AI that can read a folder; opening chats and sending messages between them depends on the app you use.
- More AIs cost more. Each one has to read the project again, so small tasks stay in one session.
- It still makes mistakes. Checking reduces them and doesn't remove them.

[MIT](LICENSE)
