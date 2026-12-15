import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3am check-in: your Sunday meal prep is on day nine and the chicken has started paying rent in the crisper. Evict or bless?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

try {
  writeFileSync("entry.txt", line + "\n", "utf8");
} catch {
  // Relative copy is best-effort only; /output/entry.txt is the deliverable.
}
