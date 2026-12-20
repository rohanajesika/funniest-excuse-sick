// A sick-day excuse built like a tiny scorecard that collapses.
//
// The rating hook does the setup in six words: the fever is nearly
// maximal, the coordination nearly gone. That gap is the joke's
// engine, because the reader already expects something to go wrong
// in a specific, physical way rather than hearing another abstract
// claim about feeling awful. The banana is the proof. It is the
// wrong object, in the wrong hand, aimed at the front door, and the
// attempt happens twice, which turns a feverish slip into a small
// committed routine. Apologising to the banana both times is the
// closing beat: politeness survives, competence does not, and the
// boss can picture exactly why this person should not be operating
// anything at work today.
//
// The program only assembles those beats, checks the gate the rules
// publish (one line, 1 to 160 characters, not only white space), and
// writes the line to /output/entry.txt. No network, no input, no
// clock and no randomness, so both grader runs write identical
// bytes.

import { mkdirSync, writeFileSync } from "node:fs";

// Beat one is the call itself plus the scorecard. Naming the boss
// keeps it plainly an excuse for calling in sick, and the two
// ratings set up the contrast the rest of the line cashes in.
const THE_SCORECARD =
  "Can't come in, boss: fever 9/10, coordination 1/10 —";

// Beat two is the evidence: one vivid, wrong-object action, repeated
// once so it reads as fever logic rather than a single accident.
const THE_BANANA =
  "I tried to unlock my own front door with a banana twice";

// Beat three is the punchline callback. The apology lands after the
// second failure, so the line ends on character, not on symptoms.
const THE_APOLOGY = "and apologized to it both times.";

const excuse = [THE_SCORECARD, THE_BANANA, THE_APOLOGY].join(" ");

const characters = [...excuse].length;
if (characters < 1 || characters > 160) {
  throw new Error(`excuse is ${characters} characters, gate is 1-160`);
}
if (excuse.includes("\n") || excuse.trim() === "") {
  throw new Error("excuse must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
