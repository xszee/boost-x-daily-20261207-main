// Entry runner for the make.fun boost-posts bounty boost-x-daily-20261207-2000.
//
// The entry itself is the four quote posts on X listed in POSTS.json. This
// program first validates that list — it must parse as JSON and hold a
// non-empty posts array of https://x.com/ URLs — and only then carries it
// from the bot checkout into the grading output folder and stops. It prints
// nothing on success and
// exits 0; any problem is reported on stderr with a non-zero exit.
//
// Node 22, standard library only: no network, no clock, no files outside
// the two folders named below.
//
// Local check (from the repository root):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  fail(`POSTS.json not found in ${botDir}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, "utf8"));
} catch {
  fail(`POSTS.json in ${botDir} is not valid JSON`);
}

const posts =
  typeof parsed === "object" &&
  parsed !== null &&
  Array.isArray((parsed as { posts?: unknown }).posts)
    ? (parsed as { posts: unknown[] }).posts
    : null;

if (
  posts === null ||
  posts.length === 0 ||
  posts.some(
    (post) => typeof post !== "string" || !post.startsWith("https://x.com/"),
  )
) {
  fail(
    "POSTS.json must contain a non-empty posts array of https://x.com/ URLs",
  );
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

process.exitCode = 0;
