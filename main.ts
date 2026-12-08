import { mkdirSync, writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";

const SENTENCE =
  "Somewhere right now, a golden retriever is proudly carrying a stick that is 4 feet too wide for the doorway.";

const OUT_PATH = "/output/entry.txt";
const MIN_LEN = 1;
const MAX_LEN = 280;

function entryText(): string {
  return SENTENCE;
}

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  const text = entryText();
  writeFileSync(OUT_PATH, text, "utf8");
  chmodSync(OUT_PATH, 0o644);
}

function verifyEntry(expected: string): void {
  const actual = readFileSync(OUT_PATH, "utf8");
  if (actual !== expected) {
    throw new Error("entry.txt does not match the winning line");
  }
  if (actual.includes("\n") || actual.includes("\r")) {
    throw new Error("entry must be a single line with no line breaks");
  }
  if (actual.length < MIN_LEN || actual.length > MAX_LEN) {
    throw new Error(`entry length ${actual.length} is outside the ${MIN_LEN}-${MAX_LEN} gate`);
  }
  const mode = statSync(OUT_PATH).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`entry mode ${mode.toString(8)} is not 0644`);
  }
}

const line = entryText();
writeEntry();
verifyEntry(line);
