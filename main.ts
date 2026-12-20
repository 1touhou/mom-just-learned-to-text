// Mom Just Learned to Text: The One-Liner
// Writes a single funny text message from a mom who just learned to text
// to entry.txt in OUTPUT_DIR (or /output), then verifies the round-trip.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Caps-lock shouting, a letter-style sign-off, and private gossip blasted
// to the whole family group: the classic first-text-from-mom disaster.
const LINE =
  "HI FAMILY, THIS IS MOM! I LEARNED TO TEXT. DON'T TELL YOUR BROTHER I SAID HIS GIRLFRIEND IS BORING. LOVE, MOM";

function validate(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`line must be 1-120 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // Printable ASCII only (space through tilde).
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("line must be printable ASCII");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing spaces");
  }
  if (/ {2,}/.test(line)) {
    throw new Error("line must not contain double spaces");
  }
}

function main(): void {
  validate(LINE);

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, LINE + "\n", "utf8");

  const readBack = readFileSync(outputPath, "utf8");
  if (readBack !== LINE + "\n") {
    throw new Error(
      `round-trip mismatch: wrote ${JSON.stringify(LINE + "\n")}, read ${JSON.stringify(readBack)}`,
    );
  }

  console.log(`wrote ${LINE.length} characters to ${outputPath}`);
  console.log(LINE);
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
