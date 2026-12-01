import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one original line of last words from a phone at 1% battery.
const LINE =
  "I stretched 1% into forty minutes just to watch you panic, and honestly, it was worth it.";

function fail(message: string): never {
  throw new Error(message);
}

if (LINE.length < 1 || LINE.length > 200) {
  fail(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
if (LINE.includes("\t")) {
  fail("line must not contain tab characters");
}
if (LINE.includes("  ")) {
  fail("line must not contain double spaces");
}
if (LINE.trim() !== LINE) {
  fail("line must not have leading or trailing whitespace");
}
if (!LINE.endsWith(".")) {
  fail("line must end with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
