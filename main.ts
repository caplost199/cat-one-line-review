// Your Cat's One-Line Review of Your Life Choices
// Deterministic entry: writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He leaves at dawn, comes home smelling of other people's lunches, cries into my fur at 2 a.m., and buys cheap tuna — I've read his will, and frankly the house isn't enough.";

// Self-check gate: 1-199 characters, not only whitespace, single line.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  console.error(`gate failed: ${chars} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the one line.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} chars`);
