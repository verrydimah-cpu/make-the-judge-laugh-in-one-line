import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this entry submits: a single funny line, well under the
// competition's 200-character gate, with the laugh saved for the end.
const LINE =
  "I told my smart fridge I'm on a diet, so now whenever I pass it at midnight it locks itself and plays a sad trombone.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the contents of the output directory, never the directory
  // itself, so a stale artifact from an earlier run cannot leak through.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
