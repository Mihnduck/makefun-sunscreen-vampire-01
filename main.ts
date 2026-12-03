import { mkdirSync, writeFileSync } from "node:fs";

// Sell Sunscreen to a Vampire — one-line entry (155 chars, gate 1-199).
// Writes the entry exactly as judged, no trailing newline.
const ENTRY =
  "Daylight is the only thing that's ever actually hurt you, and it doesn't even have fangs. SPF 50: walk into the sun like you own it — because now you do.";

// Runtime self-check: the entry must satisfy the bounty gate (1-199 chars,
// one line, not only whitespace) before anything is written. Fails loudly
// instead of writing a gate-violating entry.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 199;

function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("ENTRY GATE VIOLATION: entry is empty or only whitespace.");
  }
  const chars = [...text].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `ENTRY GATE VIOLATION: entry is ${chars} chars, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("ENTRY GATE VIOLATION: entry must be a single line.");
  }
}

checkEntry(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
