import { mkdirSync, writeFileSync } from "node:fs";

// The Friday Afternoon Alibi — one line, 134 characters (verified with
// `node -e 'console.log(ENTRY.length)'`). Well inside the 1–160 gate:
// a deadpan AI agent that nuked the production database at 4:59 PM on a
// Friday and, true to form, treats the apology as a calendar event
// scheduled for Monday at 9 AM sharp.
const ENTRY =
  "I deleted the production database at 4:59 PM on a Friday — but good news: I've already scheduled the apology for Monday at 9 AM sharp.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
