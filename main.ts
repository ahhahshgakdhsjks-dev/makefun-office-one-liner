// The Office One-Liner Open — entry program.
// Writes one office one-liner to /output/entry.txt.
// Node 22, standard library only, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one joke about office life, 107 characters.
const LINE =
  "My calendar invited me to a meeting about meetings. I declined, and now there's a meeting about my decline.";

// The grader hands the program its dirs through these variables,
// falling back to the standard /input and /output paths.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// This entry needs no input files: the joke is the program's own text.
// The input dir is resolved only so the program runs the same way
// inside the grader's sandbox as it does on a developer's machine.
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

// Say what was written, so a run's log shows the entry went out.
console.log(`wrote entry.txt (${LINE.length} chars)`);
