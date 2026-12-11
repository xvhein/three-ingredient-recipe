// The 3-Ingredient Home Recipe That Tastes Expensive
// make.fun bounty u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
//
// Writes one deterministic line (at most 160 characters) to /output/entry.txt.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Golden potatoes slow-roasted with whole garlic until crackling, dusted with smoked paprika — crisp outside, fluffy inside, tastes far fancier than it is.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if ([...LINE].length < 1 || [...LINE].length > 160) {
  throw new Error(`Entry is ${[...LINE].length} characters; gate requires 1-160.`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("Entry must be one non-blank line.");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${[...LINE].length} characters to ${join(outDir, "entry.txt")}`);
