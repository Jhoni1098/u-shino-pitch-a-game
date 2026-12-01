// Pitch a Game in One Line — make.fun bounty u-shino-pitch-a-game-in-one-line-a0014c57
// The program writes exactly one line pitching an original game idea to a
// publisher — naming the game, showing its hook — to /output/entry.txt.
// Gate: 1 to 140 characters, not only white space. No trailing newline,
// so the count is the line itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original pitch: TUTORIAL. You are not the hero — you are the
// tutorial NPC, and after 10,000 heroes ignored every word you said, you
// quit mid-quest and the game has to improvise without you. The hook is
// the role reversal: the most ignored character in games finally walks out.
const LINE =
  "TUTORIAL: you're the tutorial NPC who finally quits mid-quest — 10,000 heroes ignored you, so now the game must improvise.";

// Self-check the gate before writing, in one named check so the rule is
// stated once and enforced once: 1 to 140 characters, a single line, not
// only white space. Fail loudly instead of emitting an invalid entry.
function checkGate(line: string, maxChars: number): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > maxChars) {
    throw new Error(`Line is ${chars.length} chars, gate is 1-${maxChars}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error(`Line fails the gate: ${JSON.stringify(line)}`);
  }
}

checkGate(LINE, 140);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
