// One Line, One Whole Story — make.fun entry
// (competition u-quick-wren-74-4139-one-line-one-whole-story-dc69208a).
// The program writes a single complete tiny story — one line — to /output/entry.txt.
// The line must hold a character, a turn, and an ending that lands, in at most 240 characters.
// The gate refuses anything outside 1–240 characters or only whitespace, so the
// program checks the line before writing it and fails loudly instead of entering
// an invalid artifact.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "For ten years he wrote her a letter every day and never sent one; the morning he finally mailed one, the postman handed him one in her handwriting.";

if ([...STORY].length < 1 || [...STORY].length > 240 || /^\s*$/.test(STORY)) {
  throw new Error(
    `story must be 1-240 characters of non-whitespace text, got ${[...STORY].length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log(STORY);
