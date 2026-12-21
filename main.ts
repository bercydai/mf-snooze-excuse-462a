import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const targetFolder = "/output";
const targetPath = join(targetFolder, "entry.txt");
const charCap = 200;

const line =
  "Give me five more minutes, because I woke up two minutes before you rang, so you owe me two in credit and three for the attitude.";

function checkConstraints(candidate: string): void {
  const chars = [...candidate].length;
  if (candidate.trim().length === 0) {
    throw new Error("Line cannot be blank");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("Line cannot contain line breaks");
  }
  if (chars > charCap) {
    throw new Error(`Line has ${chars} chars; limit is ${charCap}`);
  }
}

function saveLine(candidate: string): void {
  checkConstraints(candidate);
  if (candidate !== candidate.trim()) {
    throw new Error("Line must not have leading or trailing whitespace");
  }
  if (!existsSync(targetFolder)) {
    mkdirSync(targetFolder, { recursive: true, mode: 0o755 });
  }
  writeFileSync(targetPath, candidate, { encoding: "utf8", mode: 0o644 });
  chmodSync(targetPath, 0o644);
  const saved = readFileSync(targetPath, "utf8");
  if (saved !== candidate) {
    throw new Error("Saved output did not match expected line");
  }
}

saveLine(line);
