import { describe, expect, it } from "vitest";
// @ts-expect-error — plain ESM shared with evals/run.mjs, no declaration file.
import { fold, judge, PATIENCE } from "../evals/canary.mjs";

const REFUSED = "YouTube refused yt-dlp — update yt-dlp (`ultrawatch doctor` shows how old it is)";

describe("judge", () => {
  it("calls YouTube turning the runner away an outage, whichever words it used", () => {
    // The eight runs from 2026-11-02 to 2026-12-21, all green: 0 passed, 4 failed,
    // on four videos YouTube still lists.
    for (const said of [
      REFUSED,
      "video unavailable",
      "yt-dlp failed: [youtube] iG9CE55wbtY: This content isn’t available.",
      // 2026-12-22, on GitHub: the same yt-dlp release read the same video from a home address.
      "yt-dlp failed: [youtube] iG9CE55wbtY: Failed to extract any player response; please report this issue on https://github.com/yt-dlp/yt-dlp/issues",
    ]) {
      expect(judge({ ok: false, said, listed: true }), said).toBe("unreachable");
    }
  });

  it("calls a video YouTube no longer lists a drift, whichever words it used", () => {
    for (const said of [REFUSED, "video unavailable", "video removed"]) expect(judge({ ok: false, said, listed: false }), said).toBe("drift");
  });

  it("still calls a failed extraction a drift when nothing says the video is listed", () => {
    expect(judge({ ok: false, said: "yt-dlp failed: [youtube] x: Failed to extract any player response" })).toBe("drift");
  });

  it("does not call an outage a drift", () => {
    for (const said of [
      "yt-dlp timed out",
      "spawnSync node ETIMEDOUT",
      "yt-dlp failed: [TedTalk] x: Unable to download webpage: HTTP Error 503: Service Unavailable",
      "auto-captions (fr-orig): yt-dlp failed: Unable to download video subtitles for 'fr-orig': HTTP Error 429: Too Many Requests",
      "yt-dlp failed: Unable to download webpage: [Errno -3] Temporary failure in name resolution",
      "video unavailable", // and the listing did not answer either
    ]) {
      expect(judge({ ok: false, said }), said).toBe("unreachable");
    }
  });

  it("calls everything else a drift: a wrong passage, a broken extractor, a missing tool", () => {
    for (const said of [
      "",
      "private video",
      "yt-dlp failed: [TedTalk] x: Unable to extract initial data; please report this issue",
      "no manual subtitles",
      "no subtitles, and whisper needs uvx and ffmpeg",
      "whisper: hint: Build failures usually indicate a problem with the package or the build environment",
      "install yt-dlp (https://github.com/yt-dlp/yt-dlp) to read videos",
    ]) {
      expect(judge({ ok: false, said, listed: true }), said).toBe("drift");
    }
  });

  it("passes a case that passed", () => {
    expect(judge({ ok: true, said: "HTTP Error 429" })).toBe("ok");
  });
});

describe("fold", () => {
  const run = (verdict: string) => [{ id: "ted", verdict, why: "refused" }];
  const silentFor = (n: number) => {
    let state: { red: boolean; findings: string[]; missed: Record<string, number> } | undefined;
    for (let i = 0; i < n; i++) state = fold(state, run("unreachable"));
    return state!;
  };

  it("is red at once on drift, and names it", () => {
    expect(fold(undefined, run("drift"))).toMatchObject({ red: true, findings: ["ted: refused"] });
  });

  it("stays green through an outage, is red once it has lasted, and says so again each time it has lasted as long", () => {
    for (let i = 1; i <= 2 * PATIENCE; i++) expect(silentFor(i).red, `run ${i}`).toBe(i % PATIENCE === 0);
    expect(silentFor(PATIENCE).findings).toEqual([`ted: no answer for ${PATIENCE} runs in a row (refused)`]);
  });

  it("starts the count again once the case answers", () => {
    expect(fold(fold(silentFor(2), run("ok")), run("unreachable")).missed).toEqual({ ted: 1 });
  });
});
