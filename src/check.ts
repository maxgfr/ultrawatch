import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import {
  citationTokensIn,
  collectCitations,
  extractClaimUnits,
  formatStamp,
  listVideoRuns,
  readVideoRun,
  stampSeconds,
  unitTexts,
  unreadInCorpus,
  type VideoRunMeta,
  type VideoSegment,
} from "./engine.js";

// Does an answer about a video say only what the video says, and say where?
//
// Every claim of six words or more must cite a stamp — `[V1 12:34]`, several at
// once as `[V1 12:34; V2 03:10]` — or the metadata, `[M]` / `[V2 M]`, for what
// the header says (title, channel, date, duration). A stamp must name a video
// the run holds, fall inside that video, and land on something said (a
// transcript segment) or shown (a frame from `frames`), 5 s of slack either
// way. Words put in quotation marks must be the video's own, said around a stamp
// the claim cites. The engine reads the citations; the verdict is this file's.

const CLAIM_MIN_WORDS = 6;
/** From here to a claim, a finished sentence without a citation is noted: "He left school." says something too. */
const SENTENCE_MIN_WORDS = 3;
/** Ends as a statement does — a label, a lead-in (":") or a question does not. */
const STATEMENT_END = /[.!…。！]["'”’»)\]*_]*$/u;
/** Fewer quoted words than this are a term or an irony, not a quotation. */
const QUOTE_MIN_WORDS = 4;
const SLACK_S = 5;

const STAMP = /^V(\d+) ((?:\d+:)?\d{1,2}:\d{2})$/;
const META = /^(?:V(\d+) )?M$/;

/** Is this bracketed token one of ours? */
export function isVideoCitation(token: string): boolean {
  return STAMP.test(token) || META.test(token);
}

/**
 * The two forms a writer reaches for that the bracket reader would not see:
 * a stamp made a link, `[V1 00:30](https://…&t=30s)`, and a video named once
 * for several stamps, `[V1 09:06, 09:15]`. Both are rewritten to the plain
 * form before anything is read; nothing else is touched.
 */
export function normalizeCitations(answer: string): string {
  return answer.replace(/\[([^\]\n]+)\](\([^)\s]*\))?/g, (whole, inner: string, link: string | undefined) => {
    const parts = inner.split(/[;,]/).map((p) => p.trim());
    let video: string | undefined;
    const out: string[] = [];
    for (const p of parts) {
      const m = STAMP.exec(p) ?? META.exec(p);
      if (m) {
        video = m[1] !== undefined ? `V${m[1]}` : video;
        out.push(p);
      } else if (video && STAMP.test(`${video} ${p}`)) out.push(`${video} ${p}`);
      else return whole; // not a citation bracket: leave it exactly as written
    }
    return link !== undefined || out.join("; ") !== inner ? `[${out.join("; ")}]` : whole;
  });
}

/** The name of a run's directory, the one `--videos` and a corpus use: `vimeo-76979871`, where the site's own id is `76979871`. */
export const runKey = (meta: VideoRunMeta): string => (meta as { key?: string }).key ?? meta.id;

interface Corpus {
  videos?: { label?: unknown; id?: unknown; reason?: unknown }[];
}

/** One video a run directory holds, under the label an answer cites it by. */
export interface CheckedVideo {
  label: string;
  meta?: VideoRunMeta;
  segments?: VideoSegment[];
  /** Times of the frames `frames` kept: what was on screen is evidence too. */
  frames?: number[];
  /** Listed in the corpus but never read: citing it grounds nothing. */
  unread?: string;
}

const readJson = <T>(path: string): T | undefined => {
  try {
    return JSON.parse(readFileSync(path, "utf8")) as T;
  } catch {
    return undefined;
  }
};

function checked(label: string, dir: string): CheckedVideo {
  const run = readVideoRun(dir);
  if (!run) return { label, unread: `no run in ${dir}` };
  const frames = readJson<{ time?: unknown }[]>(join(dir, "frames.json"));
  return {
    label,
    meta: run.meta,
    segments: run.segments,
    ...(Array.isArray(frames) ? { frames: frames.map((f) => Number(f.time)).filter(Number.isFinite) } : {}),
  };
}

/** Why the last `list` could not read this one video of its corpus, if it could not: what an earlier one read grounds nothing. */
export function unreadRun(dir: string): string | undefined {
  const run = resolve(dir);
  return unreadInCorpus(dirname(run)).get(basename(run));
}

/**
 * The videos a directory holds, by label: a single video's run as V1; a
 * corpus's V1…Vn (corpus.json); or, for videos fetched one by one into one
 * directory, the order `videos` gives (ids). An error says which is missing.
 */
export function videosOf(dir: string, videos?: string[]): Map<string, CheckedVideo> | { error: string } {
  const out = new Map<string, CheckedVideo>();
  const gone = unreadInCorpus(dir);
  const read = (label: string, id: string): CheckedVideo => {
    const unread = gone.get(id);
    return unread === undefined ? checked(label, join(dir, id)) : { label, unread };
  };
  if (videos?.length) {
    videos.forEach((id, i) => out.set(`V${i + 1}`, read(`V${i + 1}`, id)));
    return out;
  }
  if (readVideoRun(dir)) {
    const unread = unreadRun(dir);
    return new Map([["V1", unread === undefined ? checked("V1", dir) : { label: "V1", unread }]]);
  }
  if (existsSync(join(dir, "corpus.json"))) {
    const corpus = readJson<Corpus>(join(dir, "corpus.json"));
    if (!Array.isArray(corpus?.videos)) return { error: `${join(dir, "corpus.json")} is not a readable corpus — run \`ultrawatch list\` again` };
    for (const v of corpus.videos) {
      if (typeof v.label !== "string" || typeof v.id !== "string") continue;
      const c = read(v.label, v.id);
      out.set(v.label, c.unread ? { label: v.label, unread: typeof v.reason === "string" ? v.reason : "not read" } : c);
    }
    return out;
  }
  const runs = listVideoRuns(dir);
  if (runs.length === 1) return new Map([["V1", checked("V1", runs[0]!.dir)]]);
  if (runs.length > 1) {
    return {
      error: `${dir} holds ${runs.length} videos and no corpus — pass --videos <id,id,…> to say which is V1, V2… (${runs.map((r) => runKey(r.meta)).join(", ")})`,
    };
  }
  return { error: `${dir} is neither a video run (meta.json, segments.json) nor a corpus (corpus.json)` };
}

export interface CheckProblem {
  line?: number;
  /** `short-uncited`, `inert`, `meta-only` and `on-screen-quote` are notes: they do not fail the check. */
  kind:
    | "empty"
    | "uncited"
    | "short-uncited"
    | "unknown-video"
    | "unread-video"
    | "bad-stamp"
    | "past-end"
    | "no-segment"
    | "misquoted"
    | "inert"
    | "meta-only"
    | "on-screen-quote";
  message: string;
}

export interface CheckReport {
  claims: number;
  citations: number;
  videos: number;
  problems: CheckProblem[];
}

/** Notes, not failures. */
export const NOTE_KINDS: ReadonlySet<CheckProblem["kind"]> = new Set(["short-uncited", "inert", "meta-only", "on-screen-quote"]);

const words = (t: string) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
/** What a claim says in words: the text of its links, without images, citations and addresses. A link on its own is a reference. */
const prose = (t: string) =>
  /^\s*\[[^\]]*\]\([^)]*\)\s*$/.test(t)
    ? ""
    : t
        .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/\[[^\]]*\]/g, " ");
const SOURCES_HEADING = /^#{1,6}\s+(?:sources?|references?|citations?|liens?|références?|bibliograph\w*)\b/i;

/**
 * A closing sources list: from its heading to the end of the answer, and only
 * when no heading follows it. A "Sources" heading anywhere else sets nothing
 * aside — otherwise one at the top would exempt the whole answer.
 */
function closingSourcesMask(lines: readonly string[]): boolean[] {
  const mask = lines.map(() => false);
  const headings = lines.map((l, i) => (/^#{1,6}\s/.test(l.trim()) ? i : -1)).filter((i) => i >= 0);
  const last = headings[headings.length - 1];
  if (last !== undefined && SOURCES_HEADING.test(lines[last]!.trim())) for (let i = last; i < lines.length; i++) mask[i] = true;
  return mask;
}

/** Finds the line each claim starts on, moving forward through the answer. */
function lineFinder(lines: string[]) {
  const flat = lines.map((l) =>
    l
      .replace(/`/g, "")
      .replace(/^\s*(?:[-*+]|\d+\.|>)\s+/, "")
      .replace(/\|/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
  let cursor = 0;
  return (text: string): number | undefined => {
    const probe = text.replace(/`/g, "").replace(/\s+/g, " ").trim().slice(0, 30);
    if (!probe) return undefined;
    for (const from of [cursor, 0]) {
      for (let i = from; i < flat.length; i++) {
        const l = flat[i]!;
        if (l && (l.includes(probe) || (l.length >= 10 && probe.startsWith(l.slice(0, 30))))) {
          cursor = i + 1;
          return i + 1;
        }
      }
    }
    return undefined;
  };
}

/** Check an answer against the videos it claims to cite. */
export function checkAnswer(dir: string, rawAnswer: string, opts: { videos?: string[] } = {}): CheckReport | { error: string } {
  const videos = videosOf(dir, opts.videos);
  if ("error" in videos) return videos;
  const answer = normalizeCitations(rawAnswer);
  const lines = answer.split(/\r?\n/);
  const lineOf = lineFinder(lines);
  const problems: CheckProblem[] = [];
  const unitOpts = { exclude: closingSourcesMask };
  const units = extractClaimUnits(answer, unitOpts);
  let claims = 0;
  const cited = new Set<string>();

  for (const unit of units) {
    for (const text of unitTexts(unit)) {
      const tokens = citationTokensIn(text, isVideoCitation);
      const line = lineOf(text);
      for (const t of tokens) cited.add(t);
      const length = words(prose(text));
      const quote = text.length > 70 ? `${text.slice(0, 67)}…` : text;
      if (length >= CLAIM_MIN_WORDS) {
        claims++;
        if (!tokens.length) problems.push({ line, kind: "uncited", message: `uncited claim — "${quote}"` });
        else if (tokens.every((t) => META.test(t)))
          problems.push({
            line,
            kind: "meta-only",
            message: `grounded only by the header [M] — fine for a title, a date or a duration, not for what the video says: "${quote}"`,
          });
      } else if (!tokens.length && length >= SENTENCE_MIN_WORDS && STATEMENT_END.test(text.trim()))
        problems.push({ line, kind: "short-uncited", message: `no citation on a short sentence — cite it if it says something about the video: "${quote}"` });
      for (const tok of tokens) problems.push(...judge(tok, videos, line));
      problems.push(...judgeQuotes(text, tokens, videos, line));
    }
  }
  if (!claims) problems.push({ kind: "empty", message: "the answer makes no claim to check — nothing outside headings, code and a closing sources list" });

  // Stamps that appear only where they ground nothing: in code, or the sources list.
  const { inertOnly } = collectCitations(answer, isVideoCitation, unitOpts);
  for (const tok of inertOnly) problems.push({ kind: "inert", message: `[${tok}] appears only in code or in a sources list, where it grounds no claim` });

  problems.sort((a, b) => (a.line ?? Number.MAX_SAFE_INTEGER) - (b.line ?? Number.MAX_SAFE_INTEGER));
  return { claims, citations: cited.size, videos: videos.size, problems };
}

const saidAt = (s: VideoSegment, t: number) => t >= Math.floor(s.start) - SLACK_S && t <= s.end + SLACK_S;
const shownAt = (v: CheckedVideo, t: number) => (v.frames ?? []).some((f) => Math.abs(Math.floor(f) - t) <= SLACK_S);

/** Words alone, so case, punctuation and the shape of an apostrophe never make a misquotation. */
const bare = (t: string) =>
  t
    .normalize("NFKC")
    .toLowerCase()
    .replace(/['’‘`]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
// "(Laughter)", "[Music]": a transcript's asides, which a quotation leaves out.
const ASIDE = /\([^()]*\)|\[[^[\]]*\]/g;
const QUOTED = /"([^"]+)"|“([^”]+)”|„([^“”]+)[“”]|«([^»]+)»/g;

/**
 * The segments the pieces of a quotation run through, said in the order they
 * are quoted: around `t` when they are said there, else the first time. None
 * when they never are; `scattered` when each is said but never in that order.
 */
function saying(v: CheckedVideo, parts: string[], t: number): { segments: VideoSegment[]; near: boolean } | "scattered" | undefined {
  let text = " ";
  const spans = (v.segments ?? []).map((seg) => {
    const from = text.length;
    const said = bare(seg.text.replace(ASIDE, " "));
    if (said) text += `${said} `;
    return { seg, from, to: text.length };
  });
  // Every place each piece is said, as [first character, the space after its last one].
  const places = parts.map((p) => {
    const at: [number, number][] = [];
    for (let i = text.indexOf(` ${p} `); i >= 0; i = text.indexOf(` ${p} `, i + 1)) at.push([i + 1, i + 1 + p.length]);
    return at;
  });
  if (places.some((p) => !p.length)) return undefined;
  const over = ([from, to]: [number, number]) => spans.filter((s) => s.from < to && s.to > from).map((s) => s.seg);
  const ordered = (i: number, at: [number, number]): boolean => {
    let from = at[0];
    for (let k = i - 1; k >= 0; k--) {
      const before = places[k]!.filter(([, to]) => to < from).at(-1);
      if (!before) return false;
      from = before[0];
    }
    let to = at[1];
    for (let k = i + 1; k < places.length; k++) {
      const after = places[k]!.find(([start]) => start > to);
      if (!after) return false;
      to = after[1];
    }
    return true;
  };
  let first: VideoSegment[] | undefined;
  for (const [i, at] of places.entries())
    for (const place of at) {
      if (!ordered(i, place)) continue;
      const segments = over(place);
      if (segments.some((s) => saidAt(s, t))) return { segments, near: true };
      first ??= segments;
    }
  return first ? { segments: first, near: false } : "scattered";
}

/** What is wrong with the words a claim puts in quotation marks: never said, or said somewhere else. */
function judgeQuotes(text: string, tokens: string[], videos: Map<string, CheckedVideo>, line: number | undefined): CheckProblem[] {
  const cited = tokens.flatMap((tok) => {
    const m = STAMP.exec(tok);
    const v = m && videos.get(`V${m[1]}`);
    const t = m && stampSeconds(m[2]!);
    return v && !v.unread && typeof t === "number" ? [{ v, t }] : [];
  });
  if (!cited.length) return [];
  const problems: CheckProblem[] = [];
  for (const m of text.matchAll(QUOTED)) {
    const quote = (m[1] ?? m[2] ?? m[3] ?? m[4])!.trim();
    // What an ellipsis leaves out is not quoted: each side of it is looked for.
    const parts = quote
      .replace(ASIDE, "…")
      .split(/…|\.{3}/)
      .map(bare)
      .filter(Boolean);
    if (words(parts.join(" ")) < QUOTE_MIN_WORDS) continue;
    // The title of the video, or of a chapter, is named in quotes, not quoted.
    const titles = cited.flatMap(({ v }) => [v.meta?.title, ...(v.meta?.chapters ?? []).map((c) => c.title)]).map((t) => ` ${bare(t ?? "")} `);
    if (titles.some((t) => t.includes(` ${parts.join(" ")} `))) continue;

    const heard = cited.map(({ v, t }) => ({ v, said: saying(v, parts, t) }));
    const found = heard.flatMap(({ v, said }) => (said && said !== "scattered" ? [{ v, ...said }] : []));
    if (found.some((f) => f.near)) continue;
    const short = quote.length > 70 ? `${quote.slice(0, 67)}…` : quote;
    if (found.length)
      problems.push({
        line,
        kind: "misquoted",
        message: `"${short}" is said at [${found[0]!.v.label} ${formatStamp(found[0]!.segments[0]!.start)}], not around the stamp cited`,
      });
    else if (heard.some((h) => h.said === "scattered"))
      problems.push({
        line,
        kind: "misquoted",
        message: `"${short}" joins words the video does not say in that order — quote them in the order they are said, or separately`,
      });
    else if (cited.some(({ v, t }) => shownAt(v, t)))
      problems.push({ line, kind: "on-screen-quote", message: `"${short}" is not in the transcript — fine only if it is read off the frame at that stamp` });
    else
      problems.push({
        line,
        kind: "misquoted",
        message: `"${short}" is not what ${[...new Set(cited.map(({ v }) => v.label))].join(" or ")} says — quote its transcript word for word, or paraphrase without quotation marks (a translation is not a quote)`,
      });
  }
  return problems;
}

/** What is wrong with one citation, if anything. */
function judge(tok: string, videos: Map<string, CheckedVideo>, line: number | undefined): CheckProblem[] {
  const stamp = STAMP.exec(tok);
  const metaVideo = META.exec(tok)?.[1];
  const label = stamp ? `V${stamp[1]}` : metaVideo ? `V${metaVideo}` : "V1";
  // A bare [M] across several videos is the corpus's own header: nothing to resolve.
  if (!stamp && !metaVideo && videos.size > 1) return [];
  const v = videos.get(label);
  if (!v) return [{ line, kind: "unknown-video", message: `[${tok}] — ${label} is not in this run (it holds ${[...videos.keys()].join(", ")})` }];
  if (v.unread) return [{ line, kind: "unread-video", message: `[${tok}] — ${label} was never read (${v.unread}), so it grounds nothing` }];
  if (!stamp) return [];
  const t = stampSeconds(stamp[2]!);
  // 12:75 has the shape of a stamp but points nowhere: it grounds nothing.
  if (t === undefined) return [{ line, kind: "bad-stamp", message: `[${tok}] — ${stamp[2]} is not a time — seconds, and minutes past an hour, run to 59` }];
  const duration = v.meta?.duration;
  if (duration !== undefined && t > duration + 1) return [{ line, kind: "past-end", message: `[${tok}] — ${label} is only ${formatStamp(duration)} long` }];
  // Slack from the stamp a reader sees: a segment starting at 27.1 s shows 00:27.
  const said = (v.segments ?? []).some((s) => saidAt(s, t));
  if (said || shownAt(v, t)) return [];
  return [{ line, kind: "no-segment", message: `[${tok}] — nothing is said or shown in ${label} around ${stamp[2]} (±${SLACK_S} s)` }];
}
