import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { appendFileSync, cpSync, existsSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { open, slug } from "../kit/hq.mjs";

const copy = () => { const dir = mkdtempSync(join(tmpdir(), "hq test ")); cpSync("kit", dir, { recursive: true }); return dir; };
const at = (date) => () => new Date(`${date}T12:00:00`);

test("a new kit has no problems and creates a project from the template", () => {
  const dir = copy(), hq = open(dir, at("2026-01-10"));
  assert.deepEqual(hq.check(), []);
  assert.equal(hq.project("Café & Site"), "cafe-site");
  const panel = readFileSync(join(dir, "brain/cafe-site/PANEL.md"), "utf8");
  assert.match(panel, /# Café & Site/);
  assert.match(panel, /2026-01-10/);
  assert.doesNotMatch(panel, /\{\{/);
  assert.throws(() => hq.project("Cafe site"), /already exists/);
});

test("items need a reason, a valid priority and a real date, and numbers are never reused", () => {
  const hq = open(copy(), at("2026-01-10")); hq.project("Shop");
  assert.throws(() => hq.item("shop", { text: "Choose" }), /--why/);
  assert.throws(() => hq.item("shop", { text: "a", why: "b", priority: "urgent" }), /--priority/);
  assert.throws(() => hq.item("shop", { text: "a", why: "b", due: "2026-02-31" }), /real date/);
  assert.equal(hq.item("shop", { text: "a", why: "b" }), 1);
  hq.done("shop", "1");
  assert.throws(() => hq.done("shop", 1), /No open item/);
  assert.equal(hq.item("shop", { text: "c", why: "d" }), 2);
});

test("a project name cannot reach files outside the status folder", () => {
  const hq = open(copy());
  for (const id of ["../../package", "..", "", undefined]) assert.throws(() => hq.set(id, { summary: "x" }), /Unknown project/);
});

test("check finds old projects, missing steps, late items and too many urgent ones", () => {
  const dir = copy(), before = open(dir, at("2026-01-01")); before.project("Shop");
  for (const n of [1, 2, 3]) before.item("shop", { text: `t${n}`, why: "w", priority: "now", ...(n === 1 && { due: "2026-01-05" }) });
  const found = open(dir, at("2026-01-10")).check().join("\n");
  for (const m of [/no news for 9 days/, /no next step/, /more than 2/, /item 1 is overdue since 2026-01-05/]) assert.match(found, m);
  open(dir, at("2026-01-10")).set("shop", { state: "paused" });
  assert.doesNotMatch(open(dir, at("2026-02-10")).check().join("\n"), /no news|no next/);
});

test("check finds broken links and secrets, and ignores code and web links", () => {
  const dir = copy(), hq = open(dir);
  const token = "ghp_" + "a".repeat(36);
  writeFileSync(join(dir, "notes.md"), `[ok](AGENTS.md) [web](https://example.com) \`[code](nope.md)\` [bad](missing.md)\n${token}\n`);
  assert.deepEqual(hq.check().sort(), ["notes.md: broken link to missing.md", "notes.md: looks like it has a secret"]);
  assert.ok(!hq.check().join().includes(token));
});

test("the dashboard shows open items in order and never runs what is written in them", () => {
  const hq = open(copy(), at("2026-01-10")); hq.project("Shop");
  hq.item("shop", { text: "later one", why: "w", priority: "later" });
  hq.item("shop", { text: "<script>alert(1)</script>", why: "w", priority: "now", due: "2026-01-02" });
  hq.item("shop", { text: "closed one", why: "w" }); hq.done("shop", 3);
  const html = hq.dashboard();
  assert.ok(!html.includes("<script>") && !html.includes("closed one"));
  assert.ok(html.indexOf("&lt;script&gt;") < html.indexOf("later one"));
  assert.match(html, /2 things need you/);
  assert.match(html, /overdue, 2026-01-02/);
});

test("the command line works from another folder, with spaces in the path", () => {
  const dir = copy(), run = (...a) => execFileSync(process.execPath, [join(dir, "hq.mjs"), ...a], { cwd: tmpdir(), encoding: "utf8" });
  run("project", "Shop"); run("set", "shop", "--summary", "Going well", "--next", "Test checkout"); run("item", "shop", "--text", "Pick a name", "--why", "Blocks the site");
  run("dashboard");
  assert.match(readFileSync(join(dir, "dashboard.html"), "utf8"), /Pick a name/);
  assert.match(run("check"), /No problems/);
  const bad = spawnSync(process.execPath, [join(dir, "hq.mjs"), "set", "nope"], { encoding: "utf8" });
  assert.equal(bad.status, 1); assert.match(bad.stderr, /Unknown project/); assert.ok(!existsSync(join(dir, "status/nope.json")));
  appendFileSync(join(dir, "AGENTS.md"), "\n[x](gone.md)\n");
  assert.equal(spawnSync(process.execPath, [join(dir, "hq.mjs"), "check"]).status, 1);
});

test("the command line also works through a linked folder", () => {
  const link = join(mkdtempSync(join(tmpdir(), "hq-link-")), "kit");
  symlinkSync(copy(), link, "junction");
  assert.match(execFileSync(process.execPath, [join(link, "hq.mjs"), "project", "Shop"], { encoding: "utf8" }), /Created/);
});

test("slug", () => assert.equal(slug("  Ação Nº 1! "), "acao-no-1".replace("no", "n")));

for (const readme of ["README.md", "README.pt-BR.md"]) test(`the steps in ${readme} work from start to end`, () => {
  const dir = copy();
  const steps = [...readFileSync(readme, "utf8").matchAll(/^\s*(node hq\.mjs .+?)\s*$/gm)].map((m) => m[1]);
  assert.ok(steps.some((s) => s.includes(" project ")) && steps.at(-1).endsWith(" check"), steps.join("\n"));
  let last;
  for (const step of steps) {
    const args = [...step.matchAll(/"([^"]*)"|(\S+)/g)].map((m) => m[1] ?? m[2]).slice(1);
    last = spawnSync(process.execPath, args, { cwd: dir, encoding: "utf8" });
    assert.equal(last.status, 0, `${step}\n${last.stdout}${last.stderr}`);
  }
  assert.match(last.stdout, /No problems found/);
});
