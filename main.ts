// Roast the Smart Fridge — entry validator.
// Reads the one-line roast from entry.txt next to this file, validates it
// against the bounty rules (one non-empty line, at most 160 characters),
// and writes it byte-identical to the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(dir, "entry.txt");
const raw = readFileSync(entryPath, "utf8");
const line = raw.replace(/\r\n/g, "\n").replace(/\n$/, "");

if (line.trim() === "" || line.includes("\n")) {
  throw new Error("entry must be exactly one non-empty line");
}
if (line.length > 160) {
  throw new Error(`entry too long: ${line.length} chars (max 160)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line, "utf8");
// Verify the output is byte-identical to the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("output differs from entry line");
}
console.log(`entry: ${line.length} chars -> ${outPath}`);
