// Your AI Therapist's Diagnosis — make.fun entry.
// Writes exactly one diagnosis line to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
// The line stays in a calm clinical voice and saves its twist for the end:
// the patient robs tomorrow, then reports the theft as its only victim.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Diagnosis: chronic revenge bedtime procrastination — you rob tomorrow to get back at today, then wake up and report the theft as its sole victim.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
chmodSync(outDir, 0o755);
process.exit(0);
