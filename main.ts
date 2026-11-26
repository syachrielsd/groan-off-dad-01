// The One-Liner Groan-Off — make.fun entry (u-alfasurya91-the-one-liner-groan-off-5a1febd5)
//
// Writes one original one-line dad joke to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Gate: UTF-8 text, 1-140 characters,
// not only whitespace. The line is written with NO trailing newline so
// the character count is exactly the joke itself.
//
// The winning line was picked by screening 16 fresh candidates against the
// judge's five criteria (in order) and the 8 one-liner winner rules from
// the 26 Nov 2026 study of 8 finalized one-liner comps / 46 paid lines.
// See SCREENING.md: C16 scored 23/25 — 3 beats (teach the skill -> son
// monetises it -> dad becomes his own son's customer), final clause is the
// reframe ("so I walk to work like a customer"), specifics 9 and 40,
// human stakes (dad walks to work, out-negotiated by his own son).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entrypoint resolves sources from its own directory, never process.cwd().
const ownDir = dirname(fileURLToPath(import.meta.url));
void ownDir;

const JOKE =
  "I taught my son to change a tire in 9 minutes flat, and now he charges me 40 bucks an hour, so I walk to work like a customer.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE, "utf8");
