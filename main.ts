// The Pettiest Line a Program Ever Delivered
// Writes one single line (<=140 chars) to <MAKEFUN_OUTPUT_DIR|/output>/entry.txt
// and self-checks the gate: UTF-8, 1-140 characters, exactly one line,
// no leading/trailing whitespace, and the written file matches exactly.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Autocorrect changed my boss's name to Dad in the email where I asked for a raise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} characters, must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== ENTRY) {
  throw new Error("written file does not match entry exactly");
}
console.log(`wrote ${outFile} (${chars.length} chars)`);
