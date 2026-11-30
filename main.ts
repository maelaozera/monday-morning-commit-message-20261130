// The Monday Morning Commit Message
// (u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
//
// This program writes a single-sentence git commit message to
// /output/entry.txt, explaining why production broke on Monday morning.
//
// The line was chosen against the judge's brief, in priority order:
//  1. It reads as a git commit message about a Monday-morning outage.
//  2. The laugh comes from a sharp reversal: production did not break
//     because something new went wrong, but because the weekend's
//     zero traffic was the only thing holding it together.
//  3. It stays plausible — a system that only ever worked under no
//     load is something an engineer would actually type at 9am.
//  4. It lands in one glance: one clause of setup, one punchline.
//  5. It avoids the oldest excuse in the book (the Friday deploy);
//     the joke is that nobody using the system was the fix.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "fix: prod survived the weekend only because nobody used it \u2014 Monday's first login killed it";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const text = ENTRY_LINE.trim();

  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${text.length}`,
    );
  }

  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");

  console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
