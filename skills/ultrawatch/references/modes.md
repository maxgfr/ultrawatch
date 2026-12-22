# Modes

Three ways to use one video. All start from the same run: `ultrawatch fetch
<url> --out <dir>` writes `<dir>/<id>/TRANSCRIPT.md`, and nothing after that
touches the site again.

## Summary

1. `fetch`, then read `TRANSCRIPT.md` **whole**, through its last stamp — a
   summary built from search hits misses what the video spends most of its
   time on. When the output comes back truncated or compressed, read the file
   again in line ranges until every paragraph has been seen.
2. Follow the chapters when there are any: they are the author's own outline.
   Weight them by length; a two-minute sponsor segment is not a third of the
   video.
3. Write 3–7 points, each citing the stamp where the point is made (or best
   made). Open with one sentence on what the video is and who made it `[M]`.
   For a long video, follow it with an "In short" quote of 4–6 points for the
   whole, then one `##` section per part, in the video's order, each opening
   with its own brief before its points:

   ```markdown
   ## The part's title

   > **In short** — prose that carries every point below, condensed: the
   > facts, names, figures and arguments, and who says what [V1 12:34; V1 15:02]

   - the detailed points, one per bullet, each cited [V1 12:34]
   ```

   The brief is what most readers read: `html` shows it and folds the points
   beneath it. So it is exhaustive, not a teaser — every point of the section
   is in it, condensed and linked into prose (about half to two thirds of the
   points' length; two or three paragraphs inside the quote when long), each
   sentence cited. It only says what the points below say.
4. For a long video (over ~40 minutes), read chapter by chapter and summarise
   each before the whole; cite the stamps inside, never only the chapter start.
5. To let the user watch while reading, render it after `check` passes:
   `ultrawatch html <id> --out <dir> --summary <dir>/answer.md` — every stamp of
   the summary seeks the player, beside the full, searchable transcript.

## Question

1. `fetch`, then `ultrawatch search "<question in the video's words>" --out <dir>`.
2. Read the top passages, then the paragraphs around them in `TRANSCRIPT.md`: a
   45-second passage can start mid-argument.
3. Answer from what is said. If the video never answers the question, say so —
   and say what it does say nearest to it. A hit only shares words with the
   question, and no hit at all is not proof either: reword once, or read the
   transcript, before saying the video is silent.
4. Search in the video's language: a French video searched in English finds
   only the words the two share.

## Follow-up

The video is already on disk: **do not fetch it again**. `search` the same
`--out` directory, or reread the transcript. `--refresh` is for the user asking
for a fresh read (a video re-uploaded with new subtitles).

## When there is no transcript

The note says why (see [engine-evidence](engine-evidence.md)). Tell the user,
and do not guess the content from the title. Without a transcript there is no
run, so `frames` and `check` have nothing to work from either: install what the
note asks for (uvx and ffmpeg unlock whisper), or say the video cannot be read.
