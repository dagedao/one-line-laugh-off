// The One-Line Laugh-Off — make.fun program/v1 entry.
// Copies the one line from entry.txt to /output/entry.txt and exits at once.
// Node 22, standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").replace(/\r?\n$/, "");

// The gate wants UTF-8 text of 1 to 200 characters, a single line, not blank.
// The file on disk ends with one trailing newline, which is stripped above so
// the judged text is exactly the line as written, nothing more.
if (line.length < 1 || line.length > 200 || line.includes("\n") || !line.trim()) {
  throw new Error(`Line is ${line.length} characters; the gate needs 1-200, one line.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${outFile}:`);
console.log(line);
