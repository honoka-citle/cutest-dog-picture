// Entry for make.fun "Cutest Dog Picture Showdown".
//
// The entry is one AI-generated picture of a dog, as charming as I
// could make it: a small round puppy with one ear flopped over its
// eye, sitting in soft grass and looking up like the world just said
// its name. The picture lives beside this file as entry.png
// (1024 x 1024, under 1 MiB).
//
// This program's only job is to deliver those exact bytes to the
// grader's /output/entry.png, unchanged, so the run is fully
// deterministic: no clock, no randomness, no network.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

// The picture bundled with this repository, resolved relative to this
// file so the program works from any launch directory.
const sourceImage = new URL("./entry.png", import.meta.url);

// The grader writes to /output; a local run may point elsewhere.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputImage = join(outputDir, "entry.png");

// Copy the bytes across verbatim, then sanity-check the result: the
// gate wants a whole PNG or JPEG of at most 1 MiB.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, outputImage);

const written = statSync(outputImage);
if (written.size === 0 || written.size > 1_048_576) {
  throw new Error(`entry.png has an invalid size: ${written.size} bytes`);
}
// A second run overwrites the same bytes with the same bytes, so the
// puppy's flopped ear lands in exactly the same place every time.
