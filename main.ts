import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Good morning, love. You snored, stole the blanket, and somehow still look like my favourite reason to wake up.";

function validate(value: string): number {
  const count = [...value].length;
  if (count === 0) {
    throw new Error("line must not be empty");
  }
  if (count > 140) {
    throw new Error(`line is ${count} characters, over the 140 limit`);
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (value !== value.trim()) {
    throw new Error("line must not have leading or trailing spaces");
  }
  return count;
}

const count = validate(line);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`${count} characters`);
console.log(line);
