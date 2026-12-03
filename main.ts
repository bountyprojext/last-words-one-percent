// Last Words at One Percent — make.fun entry
// The program writes exactly one line: the last words of a phone battery
// at 1% to its owner, before the screen goes black.
// Deterministic, no network, no input: the line is the entry.
//
// Why this line: the battery does not say goodbye — it blames the owner.
// The charger (cord) was three feet away and the owner still let it die.
// Petty, specific, vivid, and short enough to be a dying line, with the
// staccato "Three. Feet." as the punchline beat.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Don't look at me like that — the charger was three feet away. Three. Feet.";

// Gate guard: the entry must be 1-200 UTF-8 characters, one line, not blank.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`Entry line fails the gate: ${LINE.length} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
