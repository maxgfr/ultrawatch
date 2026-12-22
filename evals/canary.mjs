// What a failed network case means, and whether this run has something to say.
//
// The weekly run was green whatever happened: from November 2026 on, every one
// read 0 videos out of 4, because YouTube turns GitHub's addresses away. Going
// red for that every week would be the other mistake — nothing here is broken,
// and a gate that cries wolf stops being read. So:
//
//   drift        the case failed twice while the site answered: a video is gone,
//                an extractor broke, the ranking regressed. Red at once.
//   unreachable  the site did not answer, or refused this machine. Named every
//                time, and red on every PATIENCE-th run in a row.

/** Consecutive runs without an answer before it is a finding, and between two reminders. The schedule is weekly. */
export const PATIENCE = 4;

// How yt-dlp and the engine's notes say "no answer".
const NO_ANSWER = /timed out|ETIMEDOUT|HTTP Error (429|5\d\d)|Too Many Requests|name resolution|getaddrinfo|connection (refused|reset)|refused yt-dlp/i;
// YouTube's words for a video that is gone, and for an address it will not serve.
const UNAVAILABLE = /unavailable|isn.t available|not available/i;
const YOUTUBE_FAILED = /yt-dlp failed: \[youtube\]/i;

/**
 * One case, one verdict. `said` is what the engine printed about it; `listed` is
 * whether the site still lists the video, undefined when that is not known.
 */
export function judge({ ok, said = "", listed }) {
  if (ok) return "ok";
  if (listed === false) return "drift";
  // YouTube words its refusal differently every few weeks, so its phrasing decides
  // nothing: a video it still lists and will not play is an address it turns away.
  // An extractor that broke for good reads the same, and turns red with PATIENCE.
  if (listed && YOUTUBE_FAILED.test(said)) return "unreachable";
  return NO_ANSWER.test(said) || UNAVAILABLE.test(said) ? "unreachable" : "drift";
}

/** Whether YouTube still lists a video: oEmbed answers from addresses the player refuses. */
export async function stillListed(url) {
  if (!/youtube\.com|youtu\.be/.test(url)) return undefined;
  try {
    const { status } = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`, { signal: AbortSignal.timeout(20_000) });
    if (status === 200) return true;
    return status === 400 || status === 404 ? false : undefined;
  } catch {
    return undefined;
  }
}

/** Fold this run into what the previous one left: how long each case has been silent, and what to go and look at. */
export function fold(previous, results) {
  const missed = {};
  const findings = [];
  for (const { id, verdict, why } of results) {
    if (verdict === "drift") findings.push(`${id}: ${why}`);
    if (verdict !== "unreachable") continue;
    missed[id] = (previous?.missed?.[id] ?? 0) + 1;
    if (missed[id] % PATIENCE === 0) findings.push(`${id}: no answer for ${missed[id]} runs in a row (${why})`);
  }
  return { version: 1, missed, findings, red: findings.length > 0 };
}
