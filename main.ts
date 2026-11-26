// Roast the Smart Fridge: One Line, Best Laugh Wins
// Writes one one-line roast (<=160 chars) of a smart fridge to /output/entry.txt.
// Deterministic: no network, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "My fridge left a two-star review of my groceries: 'Buys cheese like guests are coming. They are not.'";

// The gate only accepts 1-160 characters; fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`Entry length ${ENTRY.length} is outside 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
