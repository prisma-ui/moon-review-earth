// One Line: The Moon's Review of Earth — make.fun bounty entry.
// Writes one line (max 140 characters) to /output/entry.txt: the Moon,
// reviewing Earth after four billion years of watching.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Three stars. In four billion years only you visited: footprints, a flag, twelve bags of trash, and then you stopped calling.";
const CAP = 140;

if (line.length < 1 || line.length > CAP) {
  throw new Error(`line is ${line.length} chars, cap is ${CAP}`);
}

const outDir = process.argv[3] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}/${CAP} chars`);
