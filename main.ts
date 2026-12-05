// make.fun entry: Your Job in 2027 — The Sharpest Line
// Writes exactly one line (1-140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line itself lives in line.txt next to this script so the entry text
// stays editable without touching the runner logic.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve entry files relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));

function loadLine(): string {
  const raw = readFileSync(join(scriptDir, "line.txt"), "utf8");
  const line = raw.replace(/\r?\n$/, "").trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  const line = loadLine();
  // Only ever write into the output dir the harness provides.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
