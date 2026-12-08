// Writes one system-prompt line for AI coding agents to /output/entry.txt.
// The line targets a failure mode every agent hits: declaring work done
// without actually running the check that would catch a silent regression.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Before you say a task is done, run its check once and paste the output; if you cannot run it, state what you could not verify.";

// The gate refuses anything over 200 characters, so check that before writing.
if (SENTENCE.length > 200 || SENTENCE.trim() === "") {
  throw new Error(`sentence must be 1-200 characters, got ${SENTENCE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${SENTENCE}\n`, "utf8");
