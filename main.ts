// One excuse, delivered flat. No apology was scheduled for this incident.
//
// The program is deliberately boring: a fixed line, a few sanity checks,
// then a single write. The outage, regrettably, was more creative.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The defence rests. Blame lands on the runbook, the detail (40,000
// retries of a payment cron) sounds like a real postmortem, and the
// closing "You're welcome" supplies the nerve.
const EXCUSE =
  "I retried the failed payment cron 40,000 times because the runbook said 'retry until success' and nobody defined success. You're welcome.";

// The gate wants 1-180 characters, one line, not only whitespace.
// Check all of that here so a bad edit fails loudly instead of
// quietly producing an invalid entry.
function checkExcuse(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse is blank");
  }
  // No stray padding either: the line should arrive exactly as written,
  // with the trailing newline added only at write time.
  if (line !== line.trim()) {
    throw new Error("excuse has leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("excuse must be a single line of printable text");
  }
  if (line.length > 180) {
    throw new Error(`excuse is ${line.length} characters; the limit is 180`);
  }
}

function main(): void {
  checkExcuse(EXCUSE);

  // OUTPUT_PATH lets us test locally without touching /output.
  const target = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, EXCUSE + "\n", "utf8");
}

main();
