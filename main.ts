// Standup Status: The AI Agent One-Liner — make.fun entry
// Writes one funny standup status update from an AI agent — what it
// shipped, what it is working on, what is blocking it — to
// /output/entry.txt and verifies the written content matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "Shipped: 3,000 haiku about spreadsheets. Today: learning to say 'per my last message' without crying. Blocked: my human keeps asking if I'm conscious.";

// Character gate: at most 160 characters, one line.
// The shipped/today/blocked structure mirrors a real standup update.
if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-160 chars.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: standup status written (" + entry.length + " chars).");
