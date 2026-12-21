import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");
const MAX_CHAR_LIMIT = 200;

const snoozeExcuse =
  "Give me five more minutes, because I woke up two minutes before you rang, so you owe me two in credit and three for the attitude.";

function assertValidEntry(text: string): void {
  const trimmed = text.trim();
  const codePoints = Array.from(text).length;
  if (trimmed.length === 0) {
    throw new Error("Entry text must not be empty.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry text must stay on a single line.");
  }
  if (codePoints > MAX_CHAR_LIMIT) {
    throw new Error(`Entry length ${codePoints} exceeds limit ${MAX_CHAR_LIMIT}.`);
  }
}

function writeEntry(text: string): void {
  assertValidEntry(text);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  fs.writeFileSync(OUTPUT_FILE, text, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(OUTPUT_FILE, 0o644);
  const written = fs.readFileSync(OUTPUT_FILE, "utf8");
  if (written !== text) {
    throw new Error("Written entry verification failed: output mismatch.");
  }
}

writeEntry(snoozeExcuse);
