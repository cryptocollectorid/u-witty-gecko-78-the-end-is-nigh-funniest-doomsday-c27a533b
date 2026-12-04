// The End Is Nigh: Funniest Doomsday Prediction
//
// Writes one line to /output/entry.txt: the day the world ends plus a
// short funny reason. The gate requires UTF-8 text of 1-200 characters,
// not only whitespace, so the line is validated before it is written.
//
// The prediction: 29 February 2032. Leap day only shows up once every
// four years, quietly skipping three birthdays out of four — and in 2032
// it finally comes to collect. The date and the joke are one idea: the
// rarest day on the calendar is the one with the biggest grudge, and
// when it cashes in every birthday it skipped, we all age four years
// at once.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.argv[2] ?? "/output/entry.txt";

// The one line. Date first, reason second, no wind-up.
const PREDICTION =
  "The world ends on 29 February 2032, when leap day cashes in every birthday it skipped and we all age four years at once.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(PREDICTION);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PREDICTION, "utf8");
  // Read it back and re-validate: what the judge reads must be exactly
  // the line above, one line, inside the gate.
  validate(readFileSync(OUTPUT_PATH, "utf8"));
  console.log(`wrote ${[...PREDICTION].length} chars to ${OUTPUT_PATH}`);
}

main();
