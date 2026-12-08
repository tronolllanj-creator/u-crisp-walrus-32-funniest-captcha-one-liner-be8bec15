// Makefun Code Competition
// Entry validated: output is 1-200 chars, one line, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "You clicked that verification box with a terrifying lack of hesitation, which suggests you are merely an algorithm pretending to have existential dread.";

if (!(1 <= LINE.length && LINE.length <= 200 && LINE.trim().length > 0 && !LINE.includes("\n"))) {
  throw new Error("Validation failed");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, { encoding: "utf-8" });

console.log(outputPath);
console.log(LINE.length);
