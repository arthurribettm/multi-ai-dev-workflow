#!/usr/bin/env node
// Projects, items, dashboard and checks for a team of AIs. Plain files, no dependencies.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const HELP = `node hq.mjs project "Name"                         create a project
node hq.mjs set <project> [--state active|paused|done] [--summary ".."] [--next ".."]
node hq.mjs item <project> --text ".." --why ".." [--priority now|today|later] [--due YYYY-MM-DD]
node hq.mjs done <project> <number>                 close an item
node hq.mjs dashboard                               write dashboard.html
node hq.mjs check                                   look for problems`;

const PRIORITIES = ["now", "today", "later"];
const STATES = ["active", "paused", "done"];
const DAY = 86_400_000;
const SECRETS = /\b(sk-[\w-]{20,}|gh[pousr]_\w{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|xox[baprs]-[\w-]{10,})\b|-----BEGIN [A-Z ]*PRIVATE KEY-----/;

export const slug = (name) => name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const day = (date) => new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
const oneOf = (value, list, what) => { if (!list.includes(value)) throw new Error(`${what} must be one of: ${list.join(", ")}`); return value; };

export function open(root, now = () => new Date()) {
  const file = (id) => join(root, "status", `${id}.json`);
  const load = (id) => {
    if (!id || id !== slug(id) || !existsSync(file(id))) throw new Error(`Unknown project: ${id ?? "(none)"}`);
    return JSON.parse(readFileSync(file(id), "utf8"));
  };
  const save = (p) => writeFileSync(file(p.id), JSON.stringify({ ...p, updated: now().toISOString() }, null, 2) + "\n");
  const all = () => (existsSync(join(root, "status")) ? readdirSync(join(root, "status")) : [])
    .filter((f) => f.endsWith(".json")).sort().map((f) => load(f.slice(0, -5)));

  return {
    all,
    project(name) {
      const id = slug(name ?? "");
      if (!id) throw new Error("Give the project a name");
      const folder = join(root, "brain", id);
      if (existsSync(folder) || existsSync(file(id))) throw new Error(`Project already exists: ${id}`);
      cpSync(join(root, "brain", "_template"), folder, { recursive: true });
      for (const f of readdirSync(folder).filter((f) => f.endsWith(".md"))) {
        const text = readFileSync(join(folder, f), "utf8");
        writeFileSync(join(folder, f), text.replaceAll("{{name}}", () => name).replaceAll("{{date}}", day(now())));
      }
      mkdirSync(join(root, "status"), { recursive: true });
      save({ id, name, state: "active", summary: "", next: "", items: [] });
      return id;
    },
    set(id, { state, summary, next }) {
      const p = load(id);
      if (state !== undefined) p.state = oneOf(state, STATES, "--state");
      if (summary !== undefined) p.summary = summary;
      if (next !== undefined) p.next = next;
      save(p);
    },
    item(id, { text, why, priority = "today", due }) {
      if (!text || !why) throw new Error("An item needs --text and --why. If you can't say why it matters, it is not for the user.");
      if (due !== undefined && (!/^\d{4}-\d{2}-\d{2}$/.test(due) || Number.isNaN(Date.parse(due)) || new Date(due).toISOString().slice(0, 10) !== due)) throw new Error("--due must be a real date, YYYY-MM-DD");
      const p = load(id), number = Math.max(0, ...p.items.map((i) => i.number)) + 1;
      p.items.push({ number, text, why, priority: oneOf(priority, PRIORITIES, "--priority"), ...(due && { due }), created: day(now()) });
      save(p);
      return number;
    },
    done(id, number) {
      const p = load(id), item = p.items.find((i) => i.number === Number(number) && !i.done);
      if (!item) throw new Error(`No open item ${number} in ${id}`);
      item.done = day(now());
      save(p);
    },
    check() {
      const problems = [], today = day(now());
      for (const p of all()) {
        const items = p.items.filter((i) => !i.done);
        const idle = Math.floor((now() - new Date(p.updated)) / DAY);
        if (p.state === "active" && idle >= 7) problems.push(`${p.id}: no news for ${idle} days`);
        if (p.state === "active" && !p.next) problems.push(`${p.id}: no next step`);
        if (items.filter((i) => i.priority === "now").length > 2) problems.push(`${p.id}: more than 2 items marked "now"`);
        for (const i of items) if (i.due && i.due < today) problems.push(`${p.id}: item ${i.number} is overdue since ${i.due}`);
        if (!existsSync(join(root, "brain", p.id, "PANEL.md"))) problems.push(`${p.id}: PANEL.md is missing`);
      }
      for (const path of files(root)) {
        const name = relative(root, path).replaceAll("\\", "/"), text = readFileSync(path, "utf8");
        if (SECRETS.test(text)) problems.push(`${name}: looks like it has a secret`);
        if (!path.endsWith(".md")) continue;
        for (const [, link] of text.replace(/```[\s\S]*?```|`[^`]*`/g, "").matchAll(/\]\(<?([^)>#]+)[^)]*\)/g)) {
          if (!/^[a-z][a-z+.-]*:/i.test(link) && !existsSync(join(dirname(path), decodeURI(link.trim())))) problems.push(`${name}: broken link to ${link.trim()}`);
        }
      }
      return problems;
    },
    dashboard: () => page(all(), now()),
  };
}

function* files(folder) {
  for (const f of readdirSync(folder)) {
    if (f.startsWith(".") || f === "node_modules") continue;
    const path = join(folder, f), info = statSync(path);
    if (info.isDirectory()) yield* files(path);
    else if (/\.(md|json)$/.test(f) && info.size < 1_000_000) yield path;
  }
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function page(projects, now) {
  const today = day(now);
  const items = projects.filter((p) => p.state !== "done").flatMap((p) => p.items.filter((i) => !i.done).map((i) => ({ ...i, project: p.name })))
    .sort((a, b) => PRIORITIES.indexOf(a.priority) - PRIORITIES.indexOf(b.priority) || (a.due ?? "9").localeCompare(b.due ?? "9"));
  const due = (i) => (i.due ? `<span class="${i.due < today ? "late" : "due"}">${i.due < today ? "overdue, " : "until "}${i.due}</span>` : "");
  const list = PRIORITIES.map((k) => {
    const some = items.filter((i) => i.priority === k);
    return some.length ? `<h3>${{ now: "Now", today: "Today", later: "Later" }[k]}</h3><ul>${some.map((i) => `<li><strong>${esc(i.text)}</strong> ${due(i)}<p>${esc(i.why)}</p><small>${esc(i.project)} · item ${i.number}</small></li>`).join("")}</ul>` : "";
  }).join("");
  const rows = projects.map((p) => `<article class="${p.state}"><h3>${esc(p.name)} <span>${p.state}</span></h3><p>${esc(p.summary || "No summary yet.")}</p><p class="next"><b>Next:</b> ${esc(p.next || "not defined")}</p><small>Updated ${esc(p.updated.slice(0, 10))}</small></article>`).join("");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Headquarters</title><style>
:root{color-scheme:light dark;--bg:light-dark(#f6f5f1,#171816);--ink:light-dark(#20221e,#eceae2);--soft:light-dark(#62665c,#a3a698);--line:light-dark(#d9d7cc,#34362f);--mark:light-dark(#1d5c45,#7cc7a5);--late:light-dark(#a3341f,#f0917c)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,sans-serif}main{max-width:1080px;margin:auto;padding:40px 24px;display:grid;grid-template-columns:3fr 2fr;gap:56px}
header{grid-column:1/-1}h1{font-size:30px;margin:0;letter-spacing:-.02em}header p{margin:4px 0 0;color:var(--soft)}h2{font-size:19px;margin:0 0 8px;padding-bottom:8px;border-bottom:2px solid var(--ink)}section h3{font-size:15px;margin:20px 0 0;color:var(--mark)}
ul{list-style:none;margin:0;padding:0}li,article{padding:14px 0;border-bottom:1px solid var(--line)}p{margin:2px 0;color:var(--soft)}small{color:var(--soft)}article h3{margin:0;color:var(--ink);font-size:16px}article h3 span{font-weight:400;font-size:13px;color:var(--soft)}.next{color:var(--ink)}.due{color:var(--soft)}.late{color:var(--late);font-weight:600}.paused,.done{opacity:.65}
@media(max-width:760px){main{grid-template-columns:1fr;gap:32px;padding:24px 16px}}
</style></head><body><main><header><h1>${items.length ? `${items.length} ${items.length === 1 ? "thing needs" : "things need"} you` : "Nothing needs you"}</h1><p>${projects.filter((p) => p.state === "active").length} active projects · ${today}</p></header>
<section><h2>Needs you</h2>${list || "<p>The AIs can go on without you.</p>"}</section><section><h2>Projects</h2>${rows || "<p>No projects yet.</p>"}</section></main></body></html>
`;
}

function main([command, ...rest]) {
  const root = dirname(fileURLToPath(import.meta.url)), hq = open(root);
  const text = { type: "string" };
  const { values, positionals: [a, b] } = parseArgs({ args: rest, allowPositionals: true, options: { state: text, summary: text, next: text, text, why: text, priority: text, due: text } });
  switch (command) {
    case "project": return `Created brain/${hq.project(a)}`;
    case "set": hq.set(a, values); return "Saved";
    case "item": return `Item ${hq.item(a, values)} created`;
    case "done": hq.done(a, b); return "Closed";
    case "dashboard": writeFileSync(join(root, "dashboard.html"), hq.dashboard()); return "Open dashboard.html in your browser";
    case "check": {
      const problems = hq.check();
      if (problems.length) process.exitCode = 1;
      return problems.join("\n") || "No problems found";
    }
    default: return HELP;
  }
}

// realpath: the folder may be reached through a link, as temporary folders are on macOS.
if (process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1])) {
  try { console.log(main(process.argv.slice(2))); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
