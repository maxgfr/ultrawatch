#!/usr/bin/env node
// ultrawatch evals, run against the BUILT bundle (scripts/ultrawatch.mjs) — the
// thing users install — never against the source.
//
// Four real videos, chosen for the rung each one exercises:
//   ted         manual subtitles           (Sir Ken Robinson, TED)
//   carbonara   auto-captions only, French (Les Food'Cuisine)
//   arraymap    no subtitles at all → whisper (Fireship, 100 Seconds of Code)
//   typescript  a code tutorial, for frames (Fireship)
// and two only the network suite reads, off YouTube, which refuses CI's addresses:
//   ted-site    the same talk on ted.com, manual subtitles
//   peertube    a PeerTube instance, through whisper (Framasoft)
//
// offline  replays the frozen runs in evals/cases/<name>/ (meta.json,
//          segments.json, TRANSCRIPT.md, captured once from the real videos):
//          every question must find its passage in the top 3, the good answer
//          must pass `check`, the bad one must fail with the expected count.
//          Deterministic, no network — this is what CI runs.
// network  reads each video again through yt-dlp and asserts the rung that
//          read it and the same questions against the fresh run. Needs
//          yt-dlp (and uvx + ffmpeg for whisper). Weekly in CI, never on a PR.
//          A failure that repeats exits non-zero; a site that does not answer,
//          or refuses this machine, does once it has lasted (canary.mjs).
//          `--state <file>` keeps that count between runs.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { fold, judge, stillListed } from "./canary.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const bundle = join(here, "..", "scripts", "ultrawatch.mjs");
const arg = (name, fallback) => (process.argv.includes(`--${name}`) ? process.argv[process.argv.indexOf(`--${name}`) + 1] : fallback);
const suite = arg("suite", "offline");
const stateFile = arg("state", "");
if (suite !== "offline" && suite !== "network") {
  console.error(`evals: --suite must be offline or network, not "${suite}"`);
  process.exit(2);
}

/** Run the bundle; returns exit status and parsed JSON stdout. */
function cli(args, env = {}) {
  try {
    const out = execFileSync(process.execPath, [bundle, ...args, "--json"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 30 * 60_000,
      env: { ...process.env, ...env },
    });
    return { status: 0, json: JSON.parse(out) };
  } catch (e) {
    let json;
    try {
      json = JSON.parse(e.stdout ?? "");
    } catch {
      /* not JSON: a usage error */
    }
    return { status: e.status ?? 1, json, stderr: String(e.stderr ?? "") || e.message };
  }
}

// `check` notes that do not fail it: a stamp only in a sources list, a claim grounded by [M].
const NOTES = new Set(["short-uncited", "inert", "meta-only"]);

const RUNGS = ["manual-subs", "auto-subs", "whisper"];

let failed = 0;
let passed = 0;
const ok = (cond, what) => {
  if (cond) passed++;
  else failed++;
  console.log(`  ${cond ? "ok  " : "FAIL"} ${what}`);
  return cond;
};

/** The case's questions against one run; returns what was not found. */
function ask(spec, runDir) {
  const wrong = [];
  for (const { q, window } of spec.questions) {
    const r = cli(["search", ...q.split(" "), "--out", runDir, "--limit", "3"]);
    const hits = r.json?.hits ?? [];
    // A passage covers [start, start + ~45 s]: it answers when it overlaps the window.
    const hit = hits.find((h) => h.start <= window[1] && h.start + 45 >= window[0]);
    const what = `"${q}" → ${hit ? `[${hit.stamp}]` : `nothing in ${window.join("–")} s (top: ${hits.map((h) => h.stamp).join(", ") || "none"})`}`;
    if (!ok(!!hit, what)) wrong.push(what);
  }
  return wrong;
}

function offline(spec, dir) {
  ask(spec, dir);
  const good = cli(["check", dir, join(dir, "answer.good.md")]);
  const goodFails = (good.json?.problems ?? []).filter((p) => !NOTES.has(p.kind));
  ok(good.status === 0 && goodFails.length === spec.answers.good, `good answer passes check (${goodFails.map((p) => p.message).join("; ") || "clean"})`);
  const bad = cli(["check", dir, join(dir, "answer.bad.md")]);
  const badFails = (bad.json?.problems ?? []).filter((p) => !NOTES.has(p.kind));
  ok(bad.status === 1 && badFails.length === spec.answers.bad, `bad answer fails check with ${spec.answers.bad} problems (got ${badFails.length})`);
}

/** Read the video again; returns the verdict, and why. */
async function network(name, spec) {
  const out = mkdtempSync(join(tmpdir(), `ultrawatch-eval-${name}-`));
  try {
    // No rung below the expected one: captions the site throttled must say so,
    // not pass for a whisper run and read as a drift.
    const engines = spec.engines ?? RUNGS.slice(0, RUNGS.indexOf(spec.via) + 1).join(",");
    const r = cli(["fetch", spec.url, "--out", out], { ULTRAWATCH_VIDEO_ENGINES: engines });
    const said = r.json?.reason ?? r.stderr?.trim() ?? "";
    if (!ok(r.status === 0, `fetch ${spec.url} (${r.status === 0 ? r.json.via : said})`))
      return { verdict: judge({ ok: false, said, listed: await stillListed(spec.url) }), why: said };
    const wrong = ok(r.json.via === spec.via, `read through ${spec.via} (got ${r.json.via})`) ? [] : [`read through ${r.json.via}, not ${spec.via}`];
    wrong.push(...ask(spec, r.json.dir));
    return { verdict: judge({ ok: !wrong.length }), why: wrong.join("; ") };
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}

const results = [];
for (const name of readdirSync(join(here, "cases")).sort()) {
  const dir = join(here, "cases", name);
  const spec = JSON.parse(readFileSync(join(dir, "case.json"), "utf8"));
  if (suite === "offline") {
    // No frozen run: a case the network suite alone reads.
    if (!spec.answers) continue;
    console.log(`${name} — ${spec.kind}`);
    offline(spec, dir);
    continue;
  }
  console.log(`${name} — ${spec.kind}`);
  let r = await network(name, spec);
  // Once more before calling it: a single failure over the network says little.
  if (r.verdict === "drift") {
    console.log("  again, to be sure");
    r = await network(name, spec);
  }
  console.log(`  ${r.verdict === "ok" ? "ok" : r.verdict.toUpperCase()}`);
  results.push({ id: name, ...r });
}

if (suite === "offline") {
  console.log(`\nevals (offline): ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}

const state = fold(stateFile && existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, "utf8")) : undefined, results);
if (stateFile) {
  mkdirSync(dirname(stateFile), { recursive: true });
  writeFileSync(stateFile, JSON.stringify(state, null, 2));
}
// Annotations on GitHub, plain lines elsewhere.
const note = (level, text) => console.log(process.env.GITHUB_ACTIONS ? `::${level}::${text.replace(/\s+/g, " ")}` : `${level}: ${text}`);
const count = (v) => results.filter((r) => r.verdict === v).length;
console.log(`\nevals (network): ${count("ok")} of ${results.length} cases passed, ${count("drift")} drifted, ${count("unreachable")} got no answer`);
for (const r of results)
  if (r.verdict === "unreachable")
    note("warning", `${r.id} was not checked, ${state.missed[r.id]} run(s) in a row — ${r.why}. From an address the site serves: pnpm run eval:network`);
for (const f of state.findings) note("error", f);
process.exit(state.red ? 1 : 0);
