// One-line sick-day excuse entry.
//
// The whole entry is a single sentence. This program's only job is to
// deliver that sentence, intact, to the file the grader reads.

import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry boss, I have to call in sick — I coughed so hard my watch asked if I'd fallen, then politely suggested I stay down.";

// Guard the gate's contract before anything touches disk: exactly one
// line, some real content, and within the character budget. Counting
// code points (rather than UTF-16 units) keeps the em dash honest, and
// failing loudly here beats silently shipping an invalid entry if the
// sentence above is ever edited carelessly.
function checkExcuse(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 160) {
    throw new Error(`excuse must be 1-160 characters, got ${length}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("excuse must not be blank or padded with whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("excuse must be a single line");
  }
}

checkExcuse(EXCUSE);

// The grader provides /output. ENTRY_OUTPUT_DIR exists purely so the
// same program can be exercised locally against a scratch directory.
const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Make sure the destination folder is there. If it already exists this
// is a no-op; we never remove the folder itself, because on the grading
// side it may belong to a different user than the one running us.
try {
  mkdirSync(outputDir, { recursive: true });
} catch {
  // If creation fails the write below will surface the real problem.
}

writeFileSync(entryPath, EXCUSE, { encoding: "utf8", mode: 0o644 });

// Belt and braces on readability: a pre-existing file keeps its old
// mode through writeFileSync, so set it explicitly — but only as a
// best effort, since chmod can legitimately fail on files we do not own.
try {
  chmodSync(entryPath, 0o644);
} catch {
  // The content is already written; a failed chmod is not fatal.
}

// Read the file back and confirm the bytes on disk are exactly the
// sentence we meant to send — no truncation, no stray newline, no
// encoding surprise between here and the judge.
const delivered = readFileSync(entryPath, "utf8");
if (delivered !== EXCUSE) {
  throw new Error("entry.txt does not match the intended excuse");
}
checkExcuse(delivered);
