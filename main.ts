// The Most Honest Warning Label for Humans — make.fun entry (program/v1).
// Writes exactly one line: the warning label that should come printed on
// the box of a human being. The gate requires /output/entry.txt to be UTF-8
// text of 1..180 characters, so the line itself is kept well under that.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My pick: a human as a product with maintenance requirements. Sleep, food
// and praise are the three things every person actually runs on, and the
// punchline — voiding the warranty AND most friendships — turns skipping
// basic self-care into a product defect with social consequences. It reads
// exactly like a real warning label, and everyone recognises themselves
// in it the moment they read it. The line is 139 characters, 20 words,
// one sentence, plain text, no formatting — and 140 bytes with the
// trailing newline, inside the gate's 1..180 characters.
const LABEL =
  "WARNING: Contents require 8 hours of sleep, regular meals, and praise; ignoring these instructions voids the warranty and most friendships.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
