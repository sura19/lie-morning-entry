import { mkdirSync, writeFileSync } from "node:fs";

// One single sentence: the small lie told every morning to get through the day.
// Revised after a first run: named the morning outright, pinned the moment to
// the third red light, and moved the specific detail to the very end.
const line =
  "I'm not late yet, I tell myself at the third red light this morning, redoing the maths as if counting it faster might change the total.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
