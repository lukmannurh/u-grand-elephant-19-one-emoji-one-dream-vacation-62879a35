// One Emoji, One Dream Vacation — entry program.
// Writes a single emoji, nothing else, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The dream in one glyph: U+1F3DD DESERT ISLAND — palm, sand and sea in a
// single postcard. One codepoint on its own: no variation selector, no
// ZWJ sequence, no words, no newline.
const EMOJI = "🏝";

// Guard: the gate takes 1-8 UTF-8 characters, and the judge's first
// criterion is exactly one emoji, so anything else must fail loudly.
if ([...EMOJI].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}
if (EMOJI.trim() === "") {
  throw new Error("entry must not be whitespace");
}
if (Buffer.byteLength(EMOJI, "utf8") > 8) {
  throw new Error("entry must be at most 8 bytes of UTF-8 text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EMOJI, "utf8");

// Read back and verify: the file on disk must be byte-for-byte the entry
// emoji, so two runs always produce identical output.
const written = readFileSync(outPath, "utf8");
if (written !== EMOJI) {
  throw new Error("written entry.txt does not match the entry emoji");
}
console.log(`wrote ${outPath} (1 emoji, ${Buffer.byteLength(EMOJI, "utf8")} bytes)`);
