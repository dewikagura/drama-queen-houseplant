import { mkdirSync, writeFileSync } from "node:fs";

// One line from an unwatered houseplant, kept word for word for the judge.
const entry = "Nineteen days without water, and my third leaf from the left seceded from the stem. I file for reparations, not sympathy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
