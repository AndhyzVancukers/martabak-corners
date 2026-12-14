// Taste of Home: One Line, One Trick
// make.fun entry: one home recipe line of at most 200 characters —
// a named dish and the one trick that makes it taste like home —
// written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The dish is Mum's martabak telur. The one trick is countable and
// doable: a spoon of the shallot oil, still crackling from the pan,
// whisked into the eggs before they meet the beef and spring onion.
// The sensory payoff is the laced, shattering edges, and the smile
// grows out of the cooking: the crispy corners are fought over
// like an inheritance.
const line =
  "Mum's martabak telur: whisk a spoon of crackling shallot oil " +
  "into the eggs, fold over spiced beef and spring onion, fry " +
  "till the " +
  "edges lace and shatter — we fight over the corners like inheritance.";

function main(): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line is ${line.length} characters; the gate is 1-200`);
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error("line must not be blank or padded with whitespace");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
  console.log(line);
  console.log(`(${line.length} characters)`);
}

main();
