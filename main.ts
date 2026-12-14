import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Good morning, love. You snored, stole the blanket, and somehow still look like my favourite reason to wake up.";

if (!line) {
  throw new Error("line must not be empty");
}
if ([...line].length > 140) {
  throw new Error(`line is ${[...line].length} characters, over the 140 limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must not have leading or trailing spaces");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`${[...line].length} characters`);
console.log(line);
