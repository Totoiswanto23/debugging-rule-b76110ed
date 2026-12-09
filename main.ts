import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The trap: silent success — an API can return 200 while nothing actually
// changed, so the status code tells you nothing about the outcome.
// The move: verify the side effect itself (the record, the file, the state),
// not the handshake that claimed it worked.
const ENTRY =
  "When the API says success but nothing changed, verify the side effect, not the status code — the lie lives in the handshake.";

// --- validation gate: one sentence, MIN_CHARS–MAX_CHARS, single line, no padding ---
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(entry: string): void {
  if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}–${MAX_CHARS} chars, got ${entry.length}`,
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.trim() !== entry) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);
