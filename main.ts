import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch for the Solana network: paying feels as instant as
// tapping a card — thousands of transactions settle per second for
// fractions of a cent, so apps respond instantly instead of charging
// you to wait. Deterministic: the same single line on every run.
const LINE: string =
  "On Solana, paying feels like tapping a card: thousands of transactions settle per second for fractions of a cent, so apps respond instantly instead of charging you to wait.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Entry written (${LINE.length} chars): ${LINE}`);
