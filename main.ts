// The One-Sentence Office Joke-Off entry: writes one office-life one-liner to /output/entry.txt.
// The joke is chosen at build time; the program only validates it against the gate and writes it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = "/output/entry.txt";
const MAX_CHARS = 199; // the gate allows 1..199 characters

// Shortlist drafted against the judge brief (office subject, surprise turn, originality, clarity, economy).
const CANDIDATES: readonly string[] = [
  "My boss says his door is always open, which is how the whole floor knows about his divorce.",
  "I've been on mute for three years of meetings and just got promoted for my calm presence.",
  "HR wants our brutally honest feedback in an anonymous survey that starts by asking for our employee ID.",
  "I accidentally hit reply-all on my resignation letter, and three coworkers asked for the template.",
  "I finally reached inbox zero, which is how I learned the mail server had been down since Tuesday.",
];
const PICK = 3;

function check(text: string): string {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (chars > MAX_CHARS) throw new Error(`entry is ${chars} chars, over ${MAX_CHARS}`);
  // One sentence: exactly one terminal mark, at the very end.
  const terminals = text.match(/[.!?]/g) ?? [];
  if (terminals.length !== 1 || !/[.!?]$/.test(text)) throw new Error("entry is not exactly one sentence");
  return text;
}

const entry = check(CANDIDATES[PICK]);
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, entry, "utf8");
console.log(`wrote ${[...entry].length} chars to ${OUTPUT}`);
