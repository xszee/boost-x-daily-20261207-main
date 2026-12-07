// Entry runner for the make.fun boost-posts bounty boost-x-daily-20261207-2000.
//
// The entry itself is the four quote posts on X listed in POSTS.json. This
// program only carries that list from the bot checkout into the grading
// output folder, then stops. It prints nothing on success and exits 0.
//
// Node 22, standard library only: no network, no clock, no files outside
// the two folders named below.
//
// Local check (from the repository root):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outDir, "POSTS.json");

if (!existsSync(sourcePath)) {
  console.error(`POSTS.json not found in ${botDir}`);
  process.exit(1);
}

const listText = readFileSync(sourcePath);

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, listText);

process.exitCode = 0;
