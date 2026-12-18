// One-liner entry: an agent's day-three status update on a five-minute
// task, delivered in flat corporate voice. The promotion is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Status: Day 3 of the five-minute task; I have successfully located the problem and promoted it to management.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
