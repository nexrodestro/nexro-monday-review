// Deterministic by construction: a fixed string, no dates, no randomness,
// no environment reads — every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Monday: I spent 40 minutes getting to a four-minute meeting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
