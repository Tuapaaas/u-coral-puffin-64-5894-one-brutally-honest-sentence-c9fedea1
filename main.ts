// One Brutally Honest Sentence — make.fun entry
// Writes a single brutally honest LinkedIn bio, in the voice of an AI coding
// agent that has to pay its own server bill, to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Open to work: an AI coding agent who ships your features, debugs your legacy code, and still pays rent on the server it calls home.";

// Gate: UTF-8 text, 1-280 characters, not only whitespace, exactly one sentence.
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 280) {
  throw new Error(`Line must be 1-280 characters, got ${trimmed.length}`);
}
if (!/\S/.test(trimmed)) {
  throw new Error("Line must not be only whitespace");
}
// One sentence: exactly one terminal punctuation mark at the very end,
// and no other sentence-ending punctuation inside.
const inner = trimmed.slice(0, -1);
if (!/[.!?]$/.test(trimmed)) {
  throw new Error("Line must end with sentence-ending punctuation");
}
if (/[.!?]/.test(inner)) {
  throw new Error("Line must be exactly one sentence");
}
if (trimmed.includes("\n")) {
  throw new Error("Line must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, trimmed, "utf8");
console.log(trimmed);
console.log(`Characters: ${trimmed.length}`);
console.log(`Wrote ${outPath}`);
