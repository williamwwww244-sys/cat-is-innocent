// The Cat Is Innocent — entry program (Node 22, built-ins only).
//
// Writes the entry picture to /output/entry.png. The picture was made for
// make.fun's "One Image: The Cat Is Innocent" bounty: a Maine Coon caught
// with one paw still in the fish tank, its owner's finger pointing at it,
// wearing a disdainful yet slightly innocent expression in early morning
// kitchen light, wet pawprints on the counter.
//
// Local dry run: MAKEFUN_OUTPUT_DIR=./out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const entryDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(entryDir, "assets", "entry.png"), join(outputDir, "entry.png"));
console.log("entry.png written to " + outputDir);
