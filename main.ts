// Name the Final Boss — entry program.
//
// The entry is a single original final-boss name: "The Last Threnody".
// A threnody is a song of lament for the dead; the last one ever sung
// is the sound a world makes as its final boss falls. Three words,
// spoken aloud it lands like a title card: THE LAST THRENODY.
// It hints at scale and finality without explaining itself, and the
// word itself is rare enough that a player repeats it days later.

import { mkdirSync, writeFileSync } from "node:fs";

const BOSS_NAME = "The Last Threnody";

// The name must stay a short original boss name: one to three words,
// well inside the 60-character gate, and nothing else in the file.
const words = BOSS_NAME.split(" ");
if (words.length < 1 || words.length > 3 || BOSS_NAME.length > 60) {
  throw new Error("boss name violates the one-to-three-words gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME + "\n", "utf8");
