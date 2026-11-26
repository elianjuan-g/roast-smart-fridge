// Local check: /output/entry.txt must exactly match EXPECTED, be UTF-8 text,
// 1-160 chars, not only whitespace, single line.
import { readFileSync } from "node:fs";

const EXPECTED = "My fridge left a two-star review of my groceries: 'Buys cheese like guests are coming. They are not.'";

const text = readFileSync("/output/entry.txt", "utf8");
const len = [...text].length;
let ok = true;

if (text !== EXPECTED) { console.error("FAIL: entry does not exactly match EXPECTED"); ok = false; }
if (len < 1 || len > 160) { console.error(`FAIL: length ${len} not in 1-160`); ok = false; }
if (!text.trim()) { console.error("FAIL: entry is only whitespace"); ok = false; }
if (text.includes("\n")) { console.error("FAIL: entry is not a single line"); ok = false; }

if (ok) console.log(`PASS: entry.txt is ${len} chars, single line, valid UTF-8, exact match`);
process.exit(ok ? 0 : 1);
