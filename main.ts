import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell a Comb to a Bald Man in One Line.
// One sales line, at most 199 characters, written to /output/entry.txt.
const LINE =
  "Genuine tortoiseshell comb, $4.99: guaranteed to find every hair you have left, and to keep looking until it does.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0) {
  throw new Error(`line is ${chars} characters, outside the 1-199 gate`);
}
if (LINE !== LINE.trim() || LINE.includes("\n")) {
  throw new Error("line must be a single line with no leading or trailing whitespace");
}
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes > 199) {
  throw new Error(`line is ${bytes} bytes, over the 199-byte tie-break budget`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${chars}-char line to ${join(outDir, "entry.txt")}`);
