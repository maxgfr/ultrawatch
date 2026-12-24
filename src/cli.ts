import { existsSync, readFileSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { checkAnswer, NOTE_KINDS, runKey, unreadRun } from "./check.js";
import {
  argBool,
  argInt,
  argValue,
  type CliSpec,
  type CommandArgs,
  corpusLabels,
  ENGINE_VERSION,
  EXIT_FAILURE,
  EXIT_OK,
  EXIT_USAGE,
  enabledTranscribers,
  envName,
  extractFrames,
  extractLocalFrames,
  FRAME_EFFORT,
  type FrameEffort,
  fetchLocalRun,
  fetchVideoCorpus,
  fetchVideoRun,
  formatStamp,
  have,
  isInvokedDirectly,
  isLocalVideo,
  isNoWrite,
  listVideoRuns,
  jsonLine,
  localFileOf,
  parseArgs,
  readVideoRun,
  redactUrls,
  searchVideoRuns,
  unreadInCorpus,
  VIDEO_TRANSCRIBERS,
  videoRoot,
  whisperModel,
  UsageError,
  writeFileAtomic,
  type VideoRunner,
  ytdlpVersionAge,
} from "./engine.js";
import { isOurPage, runHtml, segmentsOf, type VideoRun } from "./html.js";
import { pagesIn, serve } from "./serve.js";
import { VERSION } from "./version.js";

export const HELP = `ultrawatch v${VERSION} (webindex ${ENGINE_VERSION})
Watch videos for an agent — YouTube, Vimeo, Dailymotion and anything yt-dlp
reads: a video, a playlist or a channel turned into
timestamped transcripts and on-screen frames, kept on disk, searchable, and
checked — every claim cites a [V# mm:ss] stamp that exists. Local and keyless.

USAGE
  ultrawatch fetch <url|file> [--out <dir>] [--lang <tag>] [--refresh] [--json]
  ultrawatch search <query> [--out <dir>] [--limit <n>] [--videos <id,id,…>] [--json]
  ultrawatch frames <url|file|id|dir> [--effort low|med|high] [--out <dir>] [--lang <tag>] [--json]
  ultrawatch list <playlist|channel> [--limit <n>] [--out <dir>] [--lang <tag>] [--refresh] [--json]
  ultrawatch check <run> <answer.md> [--videos <id,id,…>] [--json]
  ultrawatch html <url|file|id|dir> [--summary <answer.md>] [--to <page.html>] [--frames] [--follow] [--out <dir>] [--json]
  ultrawatch serve [dir] [--port <n>]
  ultrawatch doctor [--json]
  ultrawatch version

COMMANDS
  fetch    Read one video into <dir>/<id>/: TRANSCRIPT.md (header, a heading
           per chapter, a [mm:ss] stamp per paragraph), segments.json and
           meta.json. Manual subtitles, else the video's own auto-captions
           (never a machine translation), else a local whisper transcription.
           A video already on disk is reused without touching the site;
           --refresh reads it again, --lang picks the subtitle language.
           A video file already on disk is read in place: a sidecar
           <name>.<lang>.vtt, else local whisper (--lang sets its language);
           a yt-dlp name ending in [<id>] keys the run by that YouTube id.
  search   Rank ~45 s passages of every video under the directory — or of a
           corpus, labelled V1…Vn — against a question: each with its stamp,
           chapter and a link that opens the video there. For follow-up
           questions, without reading the video again. Hits are labelled as
           an answer cites them: V1 for a single video, V1…Vn in a corpus or
           in the order --videos gives.
  frames   What is on screen: a frame at every scene change and chapter start,
           near-duplicates dropped, at most 20/50/100 by --effort (med), in
           <id>/frames/, with FRAMES.md pairing each with what was said from
           5 s before to 10 s after. Needs ffmpeg. A run read from a local
           file takes its frames from that file, with no download.
  list     Read the first --limit videos (default 10) of a playlist or channel,
           two at a time, and write CORPUS.md naming them V1…Vn. --json
           counts the ones not read (unread) and says ok: false when that is
           all of them. A video this list could not read grounds no answer and
           no search, even if an earlier list had read it.
  check    Check an answer against its run: every claim of six words or more
           cites [V# mm:ss] (or [M] for the header's facts), every V# exists
           and was read, every stamp falls inside the video and on something
           said or shown (±5 s of a segment or a kept frame), and words in
           quotation marks (four or more) are the video's own, in the order
           they were said when an ellipsis joins them. <run> is a
           video's directory, a corpus, or a directory of videos fetched one
           by one with --videos naming V1, V2… in order. Exits 1 with a
           line-by-line report otherwise; an answer with no claim fails too. A
           shorter sentence (three to five words) without a citation is noted.
  html     One self-contained page to watch and understand a video: the
           player — the local file when the run was read from disk, YouTube's
           embed, or both with a switch — with a speed slider from 0.5× to 4× (YouTube
           stops at 2×); an overview — key figures, the outline as a timeline
           with the cited moments, the length of each part, the speech rate
           over time; --summary rendered section by section, each one's
           "In short" shown and its points folded beneath, every [V1 mm:ss] a
           button that seeks the player; the chapters and the whole
           transcript, searchable, the passage being played marked. --frames
           adds the frames 'frames' kept. Nothing scrolls on its own: --follow
           starts with "follow playback" ticked. Written to --to, else
           <id>/index.html; an existing file there is replaced only when it is
           a page ultrawatch wrote. Opened from disk it fetches nothing; YouTube's
           player needs it served ('serve').
  serve    The pages in [dir] (default: here) over http://127.0.0.1:<port>,
           this machine only, read-only, until Ctrl-C. Needed for the YouTube
           player, which refuses a page opened from disk; the local file
           plays either way.
  doctor   yt-dlp (and how old it is), ffmpeg, uvx, the whisper model, the
           transcript rungs, and where runs are kept.

The directory is --out, else ULTRAWATCH_VIDEO_DIR, else <tmp>/ultrawatch-<uid>/video.

ENVIRONMENT
  ULTRAWATCH_VIDEO_DIR      where runs are kept
  ULTRAWATCH_VIDEO_ENGINES  the transcript rungs, in order: manual-subs,auto-subs,whisper, or none
  ULTRAWATCH_WHISPER_MODEL, ULTRAWATCH_WHISPER_MAX, ULTRAWATCH_WHISPER_TIMEOUT_MS
                            whisper's model (small), videos per process (3), one video's budget (1800000)
  ULTRAWATCH_YTDLP_ARGS     extra yt-dlp flags on every call: browser cookies, a proxy
  ULTRAWATCH_NO_WRITE       write nothing: fetch and html print, frames and list refuse

The signature, token or password in a video's address is masked in everything
printed and in the page. An option a command does not take is refused (exit 2).

Nothing here needs an API key. yt-dlp is required; ffmpeg and uv (uvx) unlock
frames and whisper.`;

export const VALUE_FLAGS = ["out", "lang", "limit", "effort", "videos", "summary", "to", "port"];
export const BOOL_FLAGS = ["json", "refresh", "follow", "frames"];
export const COMMANDS = ["fetch", "search", "frames", "list", "check", "html", "serve", "doctor"];

/** What each command reads: any other option is refused (exit 2) before anything runs, never ignored. */
export const COMMAND_FLAGS: Record<string, string[]> = {
  fetch: ["out", "lang", "refresh", "json"],
  search: ["out", "limit", "videos", "json"],
  frames: ["effort", "out", "lang", "json"],
  list: ["limit", "out", "lang", "refresh", "json"],
  check: ["videos", "json"],
  html: ["summary", "to", "frames", "follow", "out", "lang", "json"],
  serve: ["port"],
  doctor: ["json"],
};

const SPEC: CliSpec = { commands: COMMANDS, valueFlags: VALUE_FLAGS, boolFlags: BOOL_FLAGS, commandFlags: COMMAND_FLAGS };
const YTDLP_STALE_DAYS = 60;

/** Everything printed goes through here or `fail`: no signed link or credential leaves with it. */
const print = (text: string) => void process.stdout.write(redactUrls(text));

/** Waits until a slow reader has taken all that was printed: `process.exit` drops what is still in the pipe's buffer. */
async function flush(): Promise<void> {
  while (process.stdout.writableLength) await new Promise((done) => setTimeout(done, 5));
}

function fail(msg: string, code = EXIT_FAILURE): never {
  process.stderr.write(redactUrls(`ultrawatch: ${msg}\n`));
  process.exit(code);
}

/** `--videos a,b,c`: the ids a directory of separately fetched videos is cited by, V1 first. */
function videoList(args: CommandArgs): string[] | undefined {
  const raw = argValue(args, "videos");
  if (raw === undefined) return undefined;
  const ids = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  // A run's key: a YouTube id, or site-id for any other site (vimeo-76979871).
  if (!ids.length || ids.some((id) => !/^[\w.-]{1,120}$/.test(id) || id.startsWith(".")))
    usage(`--videos takes run keys — YouTube ids, or site-id like vimeo-76979871 — separated by commas, not "${raw}"`);
  return ids;
}

/**
 * The labels search should print, so a hit can be cited as shown: a corpus
 * labels itself (corpus.json); a single video is V1; `--videos` orders the rest.
 */
function citeLabels(root: string, videos?: string[]): Map<string, string> | undefined {
  if (videos) return new Map(videos.map((id, i) => [id, `V${i + 1}`]));
  if (existsSync(join(root, "corpus.json"))) return undefined;
  const runs = listVideoRuns(root);
  return runs.length === 1 ? new Map([[runKey(runs[0]!.meta), "V1"]]) : undefined;
}

/** Why a search came back empty: no video read yet, or videos that do not say it. */
function nothingFound(root: string, query: string, labels = corpusLabels(root)): string {
  const alone = readVideoRun(root);
  // What the last `list` could not read was not searched, even when an older transcript is still there.
  const unread = unreadInCorpus(root);
  const metas = (alone ? [alone.meta] : listVideoRuns(root).map((r) => r.meta)).filter((m) => !unread.has(runKey(m)));
  if (unread.size) {
    const why = [...unread].map(([id, reason]) => `${labels.get(id) ?? id}: ${reason}`).join("; ");
    return `nothing in the ${plural(metas.length, "video")} read under ${root} matches "${query}", and the last \`list\` could not read ${plural(unread.size, "video")} (${why})`;
  }
  if (!metas.length) return `nothing under ${root} matches "${query}" — \`ultrawatch fetch <url>\` reads a video first`;
  const spoken = [...new Set(metas.map((m) => m.track ?? m.language).filter(Boolean))].join(", ");
  return `nothing in the ${plural(metas.length, "video")} read under ${root} matches "${query}" — search is by word: try the video's own words${spoken ? ` (${spoken})` : ""}, or read TRANSCRIPT.md; it may simply not say`;
}

function usage(msg: string): never {
  return fail(msg, EXIT_USAGE);
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/**
 * Only a page ultrawatch wrote (or an empty file) is written over: `--to` may
 * name the video itself, its summary, or anything else that has no copy.
 */
function assertOurPage(to: string): void {
  const st = statSync(to, { throwIfNoEntry: false });
  if (!st || (st.isFile() && !st.size) || (!st.isFile() && !st.isDirectory())) return;
  if (st.isDirectory()) fail(`${to} is a directory — name the page: --to ${join(to, "page.html")}`);
  if (!isOurPage(readFileSync(to).subarray(0, 1024).toString()))
    fail(`${to} exists and is not a page ultrawatch wrote: nothing was changed — pick another --to, or remove it first`);
}

/** How many bare words each command takes. */
function arity(args: CommandArgs): number {
  if (args.command === "search") return Number.POSITIVE_INFINITY;
  if (args.command === "check") return 2;
  if (args.command === "doctor") return 0;
  return 1;
}

async function run(args: CommandArgs): Promise<void> {
  const cmd = args.command;
  const root = videoRoot(argValue(args, "out"));
  const asJson = argBool(args, "json");

  if (cmd === "fetch") {
    const url = args.positional[0];
    if (!url) usage("usage: ultrawatch fetch <url|file> [--out <dir>] [--lang <tag>] [--refresh] [--json]");
    const fetchOpts = { refresh: argBool(args, "refresh"), lang: argValue(args, "lang") };
    const r = isLocalVideo(url) ? await fetchLocalRun(url, root, fetchOpts) : await fetchVideoRun(url, root, fetchOpts);
    if (!r.ok) {
      if (asJson) print(jsonLine(r));
      fail(`no transcript for ${url}: ${r.reason}`);
    }
    if (asJson) print(jsonLine({ ...r, title: r.meta.title, via: r.meta.via, duration: r.meta.duration }));
    // ULTRAWATCH_NO_WRITE: nothing was written, so the transcript is the answer.
    else if (isNoWrite()) print(r.markdown ?? readFileSync(r.transcript, "utf8"));
    else {
      const m = r.meta;
      const facts = [m.channel, m.duration !== undefined ? formatStamp(m.duration) : undefined, m.via, plural(r.segments, "segment")]
        .filter(Boolean)
        .join(" · ");
      print(`${r.transcript}\n  ${m.title} — ${facts}${r.reused ? " (already on disk)" : ""}\n`);
    }
    return;
  }

  if (cmd === "search") {
    const query = args.positional.join(" ").trim();
    if (!query) usage("usage: ultrawatch search <query> [--out <dir>] [--limit <n>] [--json]");
    const limit = argInt(args, "limit", { min: 1 }) ?? 10;
    const labels = citeLabels(root, videoList(args));
    const unread = readVideoRun(root) ? unreadRun(root) : undefined;
    const hits = unread === undefined ? searchVideoRuns(root, query, { limit, labels }) : [];
    if (asJson) print(jsonLine({ dir: root, query, hits }));
    else for (const h of hits) print(`[${h.label} ${h.stamp}] ${h.title}${h.chapter ? ` — ${h.chapter}` : ""}\n  ${h.url}\n  ${h.text}\n\n`);
    if (unread !== undefined) fail(`the last \`list\` could not read this video (${unread}): what an earlier one read was not searched`);
    if (!hits.length) fail(nothingFound(root, query, labels));
    return;
  }

  if (cmd === "frames") {
    const target = args.positional[0];
    if (!target) usage("usage: ultrawatch frames <url|file|id|dir> [--effort low|med|high] [--out <dir>] [--json]");
    const effort = argValue(args, "effort") ?? "med";
    if (!(effort in FRAME_EFFORT)) usage(`--effort must be low, med or high, not "${effort}"`);
    let runDir: string;
    let signed: string | undefined;
    if (isLocalVideo(target)) {
      const r = await fetchLocalRun(target, root, { lang: argValue(args, "lang") });
      if (!r.ok) fail(`no transcript for ${target}: ${r.reason}`);
      runDir = r.dir;
    } else if (/^https?:\/\//i.test(target)) {
      const r = await fetchVideoRun(target, root, { lang: argValue(args, "lang") });
      if (!r.ok) fail(`no transcript for ${target}: ${r.reason}`);
      runDir = r.dir;
      // The run keeps no copy of a signature: the video is downloaded from the address just given.
      if (r.meta.signed) signed = target;
    } else runDir = existsSync(join(root, target, "meta.json")) ? join(root, target) : resolve(target);
    // A run read from disk takes its frames from the same file, not from the site.
    const localFile = localFileOf(runDir);
    const r = localFile
      ? await extractLocalFrames(runDir, localFile, { effort: effort as FrameEffort })
      : await extractFrames(runDir, { effort: effort as FrameEffort, url: signed });
    if (!r.ok) {
      if (asJson) print(jsonLine(r));
      fail(r.reason);
    }
    if (asJson) print(jsonLine(r));
    else
      print(
        `${r.markdown}\n  ${plural(r.frames.length, "frame")} in ${r.dir} (${plural(r.candidates, "candidate")}, ${plural(r.duplicates, "near-duplicate")} dropped, effort ${r.effort})\n`,
      );
    return;
  }

  if (cmd === "list") {
    const url = args.positional[0];
    if (!url) usage("usage: ultrawatch list <playlist|channel> [--limit <n>] [--out <dir>] [--refresh] [--json]");
    const r = await fetchVideoCorpus(url, root, {
      limit: argInt(args, "limit", { min: 1 }) ?? 10,
      refresh: argBool(args, "refresh"),
      lang: argValue(args, "lang"),
      onVideo: (done, total, title) => process.stderr.write(`  [${done}/${total}] ${title}\n`),
    });
    // `unread` counts what could not be read, also when that is every video and the result is not `ok`.
    if (asJson) print(jsonLine(r.videos ? { ...r, unread: r.videos.filter((v) => !v.dir).length } : r));
    else if (r.videos)
      print(
        `${r.corpus}\n${r.videos.map((v) => `  ${v.label.padEnd(4)}${v.dir ? `${(v.via ?? "").padEnd(12)}${v.title}` : `not read — ${v.reason}`}`).join("\n")}\n`,
      );
    await flush();
    if (!r.ok) fail(r.reason);
    return;
  }

  if (cmd === "check") {
    const [dir, file] = args.positional;
    if (!dir || !file) usage("usage: ultrawatch check <run> <answer.md> [--videos <id,id,…>] [--json]");
    const videos = videoList(args);
    let answer: string;
    try {
      answer = readFileSync(file, "utf8");
    } catch {
      return fail(`cannot read ${file}`);
    }
    const r = checkAnswer(resolve(dir), answer, { videos });
    if ("error" in r) fail(r.error);
    const failing = r.problems.filter((p) => !NOTE_KINDS.has(p.kind));
    if (asJson) print(jsonLine({ ok: failing.length === 0, ...r }));
    else {
      const head = `${plural(r.claims, "claim")}, ${plural(r.citations, "citation")}, ${plural(r.videos, "video")}`;
      if (!failing.length) print(`ultrawatch check: OK — ${head}\n`);
      else print(`ultrawatch check: ${plural(failing.length, "problem")} in ${file} (${head})\n`);
      for (const p of r.problems) print(`  ${p.line ? `line ${p.line}` : "note"}: ${p.message}\n`);
    }
    await flush();
    if (failing.length) process.exit(EXIT_FAILURE);
    return;
  }

  if (cmd === "html") {
    const target = args.positional[0];
    if (!target) usage("usage: ultrawatch html <url|file|id|dir> [--summary <answer.md>] [--to <page.html>] [--frames] [--follow] [--out <dir>] [--json]");
    const summaryFile = argValue(args, "summary");
    let summary: string | undefined;
    if (summaryFile !== undefined) {
      try {
        summary = readFileSync(summaryFile, "utf8");
      } catch {
        fail(`cannot read ${summaryFile}`);
      }
    }
    const toFlag = argValue(args, "to");
    if (toFlag !== undefined && !isNoWrite()) assertOurPage(resolve(toFlag));
    let runDir: string;
    let fresh: VideoRun | undefined;
    if (isLocalVideo(target) || /^https?:\/\//i.test(target)) {
      const read = isLocalVideo(target) ? fetchLocalRun : fetchVideoRun;
      const r = await read(target, root, { lang: argValue(args, "lang") });
      if (!r.ok) fail(`no transcript for ${target}: ${r.reason}`);
      runDir = r.dir;
      // ULTRAWATCH_NO_WRITE: a video read just now is not on disk, only in what fetch returned.
      if (isNoWrite() && !r.reused) fresh = { meta: r.meta, segments: segmentsOf(r.markdown ?? "", r.meta.duration) };
    } else runDir = existsSync(join(root, target, "meta.json")) ? join(root, target) : resolve(target);
    const to = resolve(toFlag ?? join(runDir, "index.html"));
    const opts = { summary, to, lang: argValue(args, "lang"), follow: argBool(args, "follow"), frames: argBool(args, "frames") };
    const r = runHtml(runDir, opts, fresh);
    if ("error" in r) fail(r.error);
    if (isNoWrite()) {
      print(r.html);
      return;
    }
    assertOurPage(to);
    try {
      const old = statSync(to, { throwIfNoEntry: false });
      // Written whole or not at all, in the file a link points to, with the permissions it had.
      if (old && !old.isFile()) writeFileSync(to, r.html);
      else writeFileAtomic(old ? realpathSync(to) : to, r.html, old ? old.mode & 0o777 : undefined);
    } catch (e) {
      fail(`cannot write ${to}: ${(e as Error).message}`);
    }
    print(asJson ? jsonLine({ ok: true, dir: runDir, html: to }) : `${to}\n`);
    return;
  }

  if (cmd === "serve") {
    const dir = resolve(args.positional[0] ?? ".");
    const port = argInt(args, "port", { min: 0 }) ?? 8765;
    let url: string;
    try {
      ({ url } = await serve(dir, port));
    } catch (e) {
      return fail(`cannot serve ${dir} on port ${port}: ${(e as Error).message} — try --port <n>`);
    }
    const pages = pagesIn(dir);
    print(`${url}  (${dir}, Ctrl-C to stop)\n${pages.map((p) => `  ${url}${p}`).join("\n")}${pages.length ? "\n" : ""}`);
    await new Promise(() => {});
    return;
  }

  if (cmd === "doctor") {
    const report = await doctorReport();
    if (asJson) print(jsonLine(report));
    else {
      const { ytdlp } = report;
      const found = "version" in ytdlp ? ytdlp : undefined;
      const age = found?.ageDays !== undefined ? ` (${found.ageDays} days old${found.stale ? " — update it: `yt-dlp -U`, or your package manager" : ""})` : "";
      print(
        [
          `ultrawatch ${VERSION} (webindex ${ENGINE_VERSION})`,
          `  yt-dlp      ${found ? `${found.version}${age}` : "not installed — required: https://github.com/yt-dlp/yt-dlp"}`,
          `  ffmpeg      ${report.ffmpeg ? "installed" : "not installed — frames and whisper need it"}`,
          `  uvx         ${report.uvx ? "installed" : "not installed — whisper needs it (https://docs.astral.sh/uv/)"}`,
          `  whisper     model ${report.whisperModel}${report.ffmpeg && report.uvx ? "" : " (unavailable)"}`,
          `  rungs       ${report.rungs.map((r) => (r.enabled ? r.id : `${r.id} (off: ${envName("VIDEO_ENGINES")})`)).join(" → ")}`,
          `  videos      ${report.videoDir}`,
          "",
        ].join("\n"),
      );
    }
    if (!("version" in report.ytdlp)) process.exit(EXIT_FAILURE);
    return;
  }
}

/**
 * What this machine can do: yt-dlp and how old it is (YouTube breaks old
 * releases), ffmpeg and uvx, the whisper model, the rungs, the run directory.
 * `run` and `has` default to the real tools; tests pass their own.
 */
export async function doctorReport(tools: { run?: VideoRunner; has?: (cmd: string) => boolean } = {}) {
  const has = tools.has ?? have;
  const ytdlp = await ytdlpVersionAge(tools.run);
  const rungs = enabledTranscribers();
  return {
    version: VERSION,
    engine: ENGINE_VERSION,
    ytdlp: ytdlp ? { ...ytdlp, stale: (ytdlp.ageDays ?? 0) > YTDLP_STALE_DAYS } : { state: "not installed" as const },
    ffmpeg: has("ffmpeg"),
    uvx: has("uvx"),
    whisperModel: whisperModel(),
    rungs: VIDEO_TRANSCRIBERS.map((id) => ({ id, enabled: rungs.includes(id) })),
    videoDir: videoRoot(),
  };
}

/** The CLI, as a function: tests drive it; the bundle calls it with process.argv. */
export async function main(argv: string[]): Promise<void> {
  let parsed: ReturnType<typeof parseArgs>;
  try {
    parsed = parseArgs(argv, SPEC);
  } catch (e) {
    return usage((e as Error).message);
  }
  if (parsed.kind === "help") {
    print(`${HELP}\n`);
    return;
  }
  if (parsed.kind === "version") {
    print(`${VERSION}\n`);
    return;
  }
  const args: CommandArgs = parsed;
  if (args.positional.length > arity(args)) usage(`unexpected argument "${args.positional[arity(args)]}" — run \`ultrawatch --help\``);
  try {
    await run(args);
  } catch (e) {
    // A value that parsed as a flag but not as a number (`--limit 0`) is the
    // invocation's fault: exit 2, as any other usage error.
    if (e instanceof UsageError) usage(e.message);
    throw e;
  }
}

function isStartedFile(): boolean {
  try {
    return !!process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url;
  } catch {
    return false;
  }
}

// Only when run as a program: `webindex skill bundle` imports the built file to
// read HELP and the flag tables, and importing must not start anything.
if (isInvokedDirectly() || isStartedFile()) {
  for (const stream of [process.stdout, process.stderr]) {
    stream.on("error", (e: NodeJS.ErrnoException) => {
      if (e.code === "EPIPE") process.exit(EXIT_OK);
      throw e;
    });
  }
  main(process.argv.slice(2)).catch((e) => fail((e as Error).message));
}
