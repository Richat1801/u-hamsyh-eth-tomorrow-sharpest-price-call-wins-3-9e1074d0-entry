// ETH Tomorrow: Sharpest Price Call Wins $3 — deterministic entry writer.
//
// Reads the researched forecast from forecast.txt (shipped in this repo)
// and writes it byte-for-byte to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22+, stdlib only, no network,
// no clock, no randomness.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "forecast.txt"), "utf8").replace(/\r\n/g, "\n");

// The gate: /output/entry.txt must be UTF-8 text of 1-600 characters,
// not only whitespace.
const text = raw.replace(/\n$/, "");
if (text.length < 1 || text.length > 600) {
  throw new Error(`entry length ${text.length} outside 1-600 characters`);
}
if (text.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text + "\n", "utf8");
// Read back and confirm the write round-tripped byte-for-byte.
if (readFileSync(outPath, "utf8") !== text + "\n") {
  throw new Error("entry.txt did not round-trip");
}
console.log(`wrote ${text.length} chars to ${outPath}`);
