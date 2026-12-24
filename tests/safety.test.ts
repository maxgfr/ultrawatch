import { chmodSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { checkAnswer } from "../src/check.js";
import { main } from "../src/cli.js";
import { resetVideoLadderCache, setVideoDeps, type VideoRunner } from "../src/engine.js";

// What must never happen: a file ultrawatch did not write replaced, a signed
// link in an output, an answer grounded on a video that could not be read.

const TED = join(import.meta.dirname, "..", "evals", "cases", "ted");
const ZOO = "https://www.youtube.com/watch?v=jNQXAC9IVRw";
let out: string[];
let err: string[];
let dir: string;

beforeEach(() => {
  out = [];
  err = [];
  vi.spyOn(process.stdout, "write").mockImplementation((c: unknown) => {
    out.push(String(c));
    return true;
  });
  vi.spyOn(process.stderr, "write").mockImplementation((c: unknown) => {
    err.push(String(c));
    return true;
  });
  dir = mkdtempSync(join(tmpdir(), "ultrawatch-safety-"));
});
afterEach(() => {
  vi.restoreAllMocks();
  delete process.env.ULTRAWATCH_NO_WRITE;
  setVideoDeps();
  resetVideoLadderCache();
  rmSync(dir, { recursive: true, force: true });
});

const stdout = () => out.join("");
const stderr = () => err.join("");

async function run(argv: string[]): Promise<number> {
  out.length = 0;
  err.length = 0;
  const exit = vi.spyOn(process, "exit").mockImplementation(((code?: number) => {
    throw new Error(`__exit__${code ?? 0}`);
  }) as never);
  try {
    await main(argv);
    return 0;
  } catch (e) {
    const m = /^__exit__(\d+)$/.exec((e as Error).message);
    if (m) return Number(m[1]);
    throw e;
  } finally {
    exit.mockRestore();
  }
}

/** yt-dlp replaced: every probe answers with `info`, every subtitle call drops one line said at 00:01. */
const ytdlp =
  (info: Record<string, unknown> = {}): VideoRunner =>
  async (_cmd, args) => {
    if (args.includes("-J")) {
      const zoo = { id: "jNQXAC9IVRw", title: "Me at the zoo", duration: 19, webpage_url: ZOO, subtitles: { en: [] }, automatic_captions: {} };
      return { ok: true, status: 0, stdout: JSON.stringify({ ...zoo, ...info }), stderr: "" };
    }
    const vtt = "WEBVTT\n\n00:01.200 --> 00:05.000\nAll right, so here we are, in front of the elephants\n";
    writeFileSync(join(dirname(args[args.indexOf("-o") + 1]!), "sub.en.vtt"), vtt);
    return { ok: true, status: 0, stdout: "", stderr: "" };
  };
const down: VideoRunner = async () => ({ ok: false, status: 1, stdout: "", stderr: "ERROR: [youtube] x: Video unavailable" });

describe("html --to", () => {
  it("never writes over a file it did not write", async () => {
    for (const [name, content] of [
      ["talk.mp4", "\0\0 the only copy of the video"],
      ["answer.md", "# My notes\n"],
      ["site.html", "<!doctype html><title>Mine</title>"],
      ["how-to.md", '# How a page is told apart\n\n```html\n<meta name="generator" content="ultrawatch">\n```\n'],
      ["quoting.html", '<!DOCTYPE html>\n<html lang="en"><head><title>Mine</title></head><body><meta name="generator" content="ultrawatch"></body></html>'],
    ] as const) {
      const to = join(dir, name);
      writeFileSync(to, content);
      expect(await run(["html", TED, "--to", to]), name).toBe(1);
      expect(stderr(), name).toContain("not a page ultrawatch wrote");
      expect(readFileSync(to, "utf8"), name).toBe(content);
    }
    expect(await run(["html", TED, "--to", dir])).toBe(1);
    expect(readdirSync(dir).sort()).toEqual(["answer.md", "how-to.md", "quoting.html", "site.html", "talk.mp4"]);
  });

  it("refuses before the video is fetched", async () => {
    const calls: string[][] = [];
    setVideoDeps({
      run: async (cmd, args, opts) => {
        calls.push(args);
        return ytdlp()(cmd, args, opts);
      },
      have: () => true,
    });
    const to = join(dir, "notes.txt");
    writeFileSync(to, "mine");
    expect(await run(["html", ZOO, "--out", join(dir, "runs"), "--to", to])).toBe(1);
    expect(calls).toEqual([]);
    expect(existsSync(join(dir, "runs"))).toBe(false);
  });

  it("writes its own page again, through a link and with the permissions it had", async () => {
    const real = join(dir, "real.html");
    const link = join(dir, "link.html");
    expect(await run(["html", TED, "--to", real])).toBe(0);
    chmodSync(real, 0o600);
    symlinkSync(real, link);
    expect(await run(["html", TED, "--to", link, "--follow"])).toBe(0);
    expect(lstatSync(link).isSymbolicLink()).toBe(true);
    expect(statSync(real).mode & 0o777).toBe(0o600);
    expect(readFileSync(real, "utf8")).toContain('id="follow" type="checkbox" checked');
    // An empty file, as `mktemp` leaves it, holds nothing to lose.
    writeFileSync(join(dir, "empty.html"), "");
    expect(await run(["html", TED, "--to", join(dir, "empty.html")])).toBe(0);
    expect(readdirSync(dir).sort()).toEqual(["empty.html", "link.html", "real.html"]);
  });
});

describe("signed links and credentials", () => {
  const SECRET = "s3cr3tvalue";
  const URL = `https://user:${SECRET}@cdn.example.com/talk.mp4?signature=${SECRET}&X-Amz-Credential=${SECRET}&access_token=${SECRET}&lang=en`;

  it("are in nothing it prints, nor in the page it writes", async () => {
    setVideoDeps({ run: ytdlp({ id: "talk", extractor_key: "Generic", webpage_url: URL }), have: () => true });
    const page = join(dir, "page.html");
    const summary = join(dir, "sum.md");
    writeFileSync(summary, `# T\n\n- the elephants of ${URL} [V1 00:01]\n`);
    for (const argv of [
      ["fetch", URL, "--out", dir],
      ["fetch", URL, "--out", dir, "--json"],
      ["search", "elephants", "--out", dir],
      ["search", "elephants", "--out", dir, "--json"],
      ["html", URL, "--out", dir, "--summary", summary, "--to", page],
    ]) {
      expect(await run(argv), argv.join(" ")).toBe(0);
      expect(stdout() + stderr(), argv.join(" ")).not.toContain(SECRET);
    }
    expect(readFileSync(page, "utf8")).not.toContain(SECRET);
    // The rest of the address stays: it says which video this is.
    expect(await run(["search", "elephants", "--out", dir])).toBe(0);
    expect(stdout()).toContain("https://cdn.example.com/talk.mp4?signature=REDACTED");
    expect(stdout()).toContain("lang=en");
  });

  it("are not in a failure, nor in a transcript printed under ULTRAWATCH_NO_WRITE", async () => {
    setVideoDeps({
      run: async () => ({ ok: false, status: 1, stdout: "", stderr: `ERROR: [generic] Unable to download ${URL}: HTTP Error 403` }),
      have: () => true,
    });
    for (const json of [[], ["--json"]]) {
      expect(await run(["fetch", URL, "--out", dir, ...json])).toBe(1);
      expect(stderr()).toContain("no transcript for https://cdn.example.com/talk.mp4");
      expect(stdout() + stderr()).not.toContain(SECRET);
    }
    resetVideoLadderCache();
    setVideoDeps({ run: ytdlp({ id: "talk", extractor_key: "Generic", webpage_url: URL }), have: () => true });
    process.env.ULTRAWATCH_NO_WRITE = "1";
    expect(await run(["fetch", URL, "--out", dir])).toBe(0);
    expect(stdout()).toContain("elephants");
    expect(stdout()).not.toContain(SECRET);
  });

  it("are not in the overview of a page, made from the summary's headings", async () => {
    const link = `https://example.invalid/talk?token=${SECRET}`;
    const talk = join(dir, "talk");
    mkdirSync(talk);
    writeFileSync(join(talk, "meta.json"), JSON.stringify({ ...JSON.parse(readFileSync(join(TED, "meta.json"), "utf8")), duration: 120, chapters: [] }));
    writeFileSync(join(talk, "segments.json"), JSON.stringify([{ start: 0, end: 120, text: "all of it" }]));
    writeFileSync(join(dir, "sum.md"), `## ${link}\n- a [V1 00:01, 00:02]\n\n## Part two\n- b [V1 01:40, 01:41]\n`);
    expect(await run(["html", talk, "--summary", join(dir, "sum.md")])).toBe(0);
    const page = readFileSync(join(talk, "index.html"), "utf8");
    expect(page).toContain('class="seg-part');
    expect(page).not.toContain(SECRET);
  });

  it("are used to download the frames of the video they open", async () => {
    const downloads: (string | undefined)[] = [];
    const read = ytdlp({ id: "talk", extractor_key: "Generic", webpage_url: URL });
    setVideoDeps({
      run: async (cmd, args, opts) => {
        if (args.includes("-J") || args[args.indexOf("-o") + 1]?.includes("sub")) return read(cmd, args, opts);
        downloads.push(opts?.input);
        return down(cmd, args, opts);
      },
      have: () => true,
    });
    expect(await run(["frames", URL, "--out", dir])).toBe(1);
    // The download is tried, from the address given: this one is down.
    expect(stderr()).toContain("the video download failed");
    expect(downloads[0]).toContain(`signature=${SECRET}`);
    expect(stdout() + stderr()).not.toContain(SECRET);
  });

  it("leave an ordinary address as it is", async () => {
    setVideoDeps({ run: ytdlp(), have: () => true });
    expect(await run(["fetch", ZOO, "--out", dir])).toBe(0);
    expect(await run(["search", "elephants", "--out", dir])).toBe(0);
    expect(stdout()).toContain(`${ZOO}&t=1s`);
  });
});

describe("a list that could not be read again", () => {
  const PLAYLIST = "https://www.youtube.com/playlist?list=PLx";
  const entries = [{ _type: "url", ie_key: "Youtube", id: "jNQXAC9IVRw", title: "Me at the zoo", duration: 19 }];
  const listed =
    (video: VideoRunner): VideoRunner =>
    async (cmd, args, opts) =>
      args.includes("--flat-playlist") ? { ok: true, status: 0, stdout: JSON.stringify({ title: "Animals", entries }), stderr: "" } : video(cmd, args, opts);

  beforeEach(async () => {
    setVideoDeps({ run: listed(ytdlp()), have: () => true });
    expect(await run(["list", PLAYLIST, "--out", dir])).toBe(0);
    resetVideoLadderCache();
    setVideoDeps({ run: listed(down), have: () => true });
    writeFileSync(join(dir, "a.md"), "He stands in front of the elephants at the zoo [V1 00:01].\n");
  });

  it("says so in its JSON as in its exit code", async () => {
    setVideoDeps({ run: listed(ytdlp()), have: () => true });
    expect(await run(["list", PLAYLIST, "--out", dir, "--json"])).toBe(0);
    expect(JSON.parse(stdout())).toMatchObject({ ok: true, unread: 0 });
    setVideoDeps({ run: listed(down), have: () => true });
    expect(await run(["list", PLAYLIST, "--out", dir, "--refresh", "--json"])).toBe(1);
    const j = JSON.parse(stdout());
    expect(j).toMatchObject({ ok: false, reason: "none of the listed videos had a transcript", unread: 1 });
    expect(j.videos[0]).toMatchObject({ label: "V1", reason: "video unavailable" });
  });

  it("no longer grounds an answer or a search on the transcript of an earlier list", async () => {
    expect(await run(["check", dir, join(dir, "a.md")])).toBe(0);
    expect(await run(["list", PLAYLIST, "--out", dir, "--refresh"])).toBe(1);
    expect(existsSync(join(dir, "jNQXAC9IVRw", "TRANSCRIPT.md"))).toBe(true);
    for (const videos of [[], ["--videos", "jNQXAC9IVRw"]]) {
      expect(await run(["check", dir, join(dir, "a.md"), ...videos])).toBe(1);
      expect(stdout()).toContain("V1 was never read (video unavailable)");
    }
    expect(await run(["search", "elephants", "--out", dir, "--json"])).toBe(1);
    expect(JSON.parse(stdout()).hits).toEqual([]);
    expect(stderr()).toContain("V1: video unavailable");
    // Nor when the video's own directory is named instead of the corpus.
    const alone = join(dir, "jNQXAC9IVRw");
    expect(await run(["check", alone, join(dir, "a.md")])).toBe(1);
    expect(stdout()).toContain("V1 was never read (video unavailable)");
    expect(await run(["search", "elephants", "--out", alone, "--json"])).toBe(1);
    expect(JSON.parse(stdout()).hits).toEqual([]);
    expect(stderr()).toContain("could not read this video (video unavailable)");
  });

  it("does again once that video has been read by itself", async () => {
    expect(await run(["list", PLAYLIST, "--out", dir, "--refresh"])).toBe(1);
    await new Promise((r) => setTimeout(r, 5));
    resetVideoLadderCache();
    setVideoDeps({ run: ytdlp(), have: () => true });
    expect(await run(["fetch", ZOO, "--out", dir, "--refresh"])).toBe(0);
    expect(await run(["check", dir, join(dir, "a.md")])).toBe(0);
    expect(await run(["search", "elephants", "--out", dir])).toBe(0);
  });
});

describe("a quotation with an elision", () => {
  const problems = (quote: string, stamp = "V1 05:45") => {
    const r = checkAnswer(TED, `He puts it this way: ${quote} [${stamp}].`);
    if ("error" in r) throw new Error(r.error);
    return r.problems.map((p) => [p.kind, p.message]);
  };

  it("must keep the order the words were said in", () => {
    expect(problems('"if you\'re not prepared to be wrong … anything original"')).toEqual([]);
    expect(problems("\"you'll never come up with anything original … they'll have a go\"")).toEqual([
      ["misquoted", expect.stringContaining("joins words the video does not say in that order")],
    ]);
  });

  it("is an error out of order even where a frame is shown", () => {
    const at = join(dir, "v");
    mkdirSync(at);
    writeFileSync(join(at, "meta.json"), JSON.stringify({ id: "v", title: "t", duration: 60, chapters: [], subtitles: [], autoCaptions: [], webpageUrl: ZOO }));
    writeFileSync(
      join(at, "segments.json"),
      JSON.stringify([
        { start: 10, end: 15, text: "we never sell your data" },
        { start: 15, end: 20, text: "unless you ask us to" },
      ]),
    );
    writeFileSync(join(at, "frames.json"), JSON.stringify([{ file: "f.jpg", time: 15.2, stamp: "00:15", kind: "scene", text: "" }]));
    const r = checkAnswer(at, 'The speaker says "unless you ask us to … we never sell your data" [V1 00:15].');
    expect("error" in r ? r.error : r.problems.map((p) => p.kind)).toEqual(["misquoted"]);
  });
});

describe("a site whose own id is not the run's name", () => {
  const vimeo = (id: string) => ytdlp({ id, extractor_key: "Vimeo", webpage_url: `https://player.vimeo.com/video/${id}` });

  it("is labelled V1 by search, and named for --videos as its directory is", async () => {
    setVideoDeps({ run: vimeo("76979871"), have: () => true });
    expect(await run(["fetch", "https://vimeo.com/76979871", "--out", dir])).toBe(0);
    expect(await run(["search", "elephants", "--out", dir, "--json"])).toBe(0);
    expect(JSON.parse(stdout()).hits[0]).toMatchObject({ videoId: "vimeo-76979871", label: "V1" });

    setVideoDeps({ run: vimeo("22222222"), have: () => true });
    expect(await run(["fetch", "https://vimeo.com/22222222", "--out", dir])).toBe(0);
    writeFileSync(join(dir, "a.md"), "Here we are in front of the elephants, the player shows [V1 00:01].\n");
    expect(await run(["check", dir, join(dir, "a.md")])).toBe(1);
    const ids = /\(((?:vimeo-\d+(?:, )?)+)\)/.exec(stderr())?.[1]?.split(", ");
    expect(ids?.sort()).toEqual(["vimeo-22222222", "vimeo-76979871"]);
    expect(await run(["check", dir, join(dir, "a.md"), "--videos", ids!.join(",")])).toBe(0);
  });
});

describe("ULTRAWATCH_NO_WRITE", () => {
  it("prints the page of a video never read before, and writes nothing", async () => {
    setVideoDeps({ run: ytdlp(), have: () => true });
    process.env.ULTRAWATCH_NO_WRITE = "1";
    expect(await run(["html", ZOO, "--out", join(dir, "runs"), "--to", join(dir, "page.html")])).toBe(0);
    expect(stdout()).toMatch(/^<!doctype html>/i);
    expect(stdout()).toContain("<title>Me at the zoo</title>");
    expect(stdout()).toContain("in front of the elephants");
    expect(readdirSync(dir)).toEqual([]);
  });
});

describe("an option the command does not read", () => {
  it("is refused with exit 2 before anything is fetched or written", async () => {
    const calls: string[][] = [];
    setVideoDeps({
      run: async (cmd, args, opts) => {
        calls.push(args);
        return ytdlp()(cmd, args, opts);
      },
      have: () => true,
    });
    for (const argv of [
      ["fetch", ZOO, "--out", dir, "--limit", "3"],
      ["search", "elephants", "--out", dir, "--refresh"],
      ["html", ZOO, "--out", dir, "--refresh"],
      ["check", TED, join(TED, "answer.good.md"), "--out", dir],
      ["list", "https://www.youtube.com/playlist?list=PLx", "--out", dir, "--videos", "a"],
      ["doctor", "--refresh"],
    ])
      expect(await run(argv), argv.join(" ")).toBe(2);
    expect(calls).toEqual([]);
    expect(readdirSync(dir)).toEqual([]);
  });
});
