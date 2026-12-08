import { writeFileSync, chmodSync, mkdirSync, readFileSync } from "node:fs";

// One sentence that makes a stranger smile (108 characters).
const ENTRY =
  "Somewhere right now, a golden retriever is proudly carrying a stick that is 4 feet too wide for the doorway.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The competition gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse to write an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  console.error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
chmodSync(OUT_PATH, 0o644);

// Read the entry back and refuse to report success unless it is
// byte-identical to what we meant to write.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== ENTRY) {
  console.error("read-back mismatch: output differs from entry");
  process.exit(1);
}
console.log(`wrote ${OUT_PATH} (${Buffer.byteLength(ENTRY, "utf8")} bytes, verified)`);
