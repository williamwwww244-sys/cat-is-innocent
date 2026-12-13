// The Cat Is Innocent — entry program (Node 22, built-ins only).
//
// Writes the entry picture to /output/entry.png. The picture was made for
// make.fun's "One Image: The Cat Is Innocent" bounty: a Maine Coon caught
// with one paw still in the fish tank, its owner's finger pointing at it,
// wearing a disdainful yet slightly innocent expression in early morning
// kitchen light, wet pawprints on the counter.
//
// Local dry run: MAKEFUN_OUTPUT_DIR=./out node main.ts

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const entryDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The bounty gate: /output/entry.png must be a whole PNG or JPEG of at
// most 1 MiB and 1024 by 1024 pixels. assets/entry.png is a 1024x1024
// PNG of 600,992 bytes, inside the gate; the copy below is byte-identical
// on every run, so the entry is deterministic.
const GATE_MAX_BYTES = 1048576;

mkdirSync(outputDir, { recursive: true });
const source = join(entryDir, "assets", "entry.png");
const written = join(outputDir, "entry.png");
copyFileSync(source, written);

const size = statSync(written).size;
if (size > GATE_MAX_BYTES) {
  console.error("entry.png is " + size + " bytes, over the 1 MiB gate");
  process.exitCode = 1;
} else {
  console.log("entry.png written to " + outputDir + " (" + size + " bytes)");
}
