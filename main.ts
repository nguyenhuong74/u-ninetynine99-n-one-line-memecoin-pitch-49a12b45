// SockCoin — a one-line memecoin pitch.
// Writes the pitch to /output/entry.txt (or $OUTPUT_DIR/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: every household already loses socks to the dryer, so the
// pitch treats the laundry room as a validator network that has quietly
// been decentralised since 1998. Straight face, one sentence, no
// dogs, rockets, moons or Elons involved.
// The output is fully deterministic: a fixed string, no randomness,
// no network, no clock — both grader runs produce identical bytes.
const PITCH =
  "SockCoin turns every sock the dryer eats into a validator, because the laundry has been running a decentralized network since 1998.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate: the entry must be 1–160 UTF-8 characters, not only whitespace.
const len = Buffer.byteLength(PITCH, "utf8");
if (len < 1 || len > 160 || PITCH.trim().length === 0) {
  throw new Error(`Pitch is ${len} UTF-8 chars; gate requires 1–160.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`Wrote ${len}-char pitch to ${join(outDir, "entry.txt")}`);
