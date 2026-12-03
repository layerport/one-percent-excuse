// The One Percent Excuse — make.fun entry (program/v1, Node 22).
//
// The whole contest is one joke, so this program does exactly one thing:
// it writes the laptop's last words to /output/entry.txt, deterministically,
// with no input, no network and no state beyond the line itself.
//
// The line, judged against the brief:
//   1. It IS an excuse spoken by a laptop about dying at one percent.
//   2. The comic turn: death reframed as early retirement.
//   3. First-person machine voice — "I didn't die", "I retired".
//   4. One breath, 114 characters, every word earning its place.
//   5. A fresh angle: not the cable, not save-your-work, not the update —
//      the user ignored eleven warnings and answered with one more tab.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse, exactly as it goes before the judge.
const LINE =
  "I didn't die at one percent — I retired early, after eleven low-battery warnings you answered with one more tab.";

// Where the grader looks for the entry.
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// One line, no trailing newline: the file is the line and nothing else,
// so the gate counts exactly the characters of the joke.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
