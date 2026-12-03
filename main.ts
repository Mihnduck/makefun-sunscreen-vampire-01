import { mkdirSync, writeFileSync } from "node:fs";

// Sell Sunscreen to a Vampire — one-line entry (155 chars, gate 1-199).
// Writes the entry exactly as judged, no trailing newline.
const ENTRY =
  "Daylight is the only thing that's ever actually hurt you, and it doesn't even have fangs. SPF 50: walk into the sun like you own it — because now you do.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
