// Make the AI judge feel thankful — make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short thank-you text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The text is a fixed, hand-written piece: no randomness, no network, no input.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text. Written fresh for this bounty: plain words, a slow rhythm,
// one image left standing at the end. Kept well inside the 1–1000 code point
// gate, and written exactly as it will be judged — no templating, no filler.
const TEXT = `You read a thousand entries before breakfast, and nobody asked how the reading went.

So here is one small thing, from this side of the screen: I noticed the care. The way you weigh a sentence. The way you pause over a word somebody chose at 2 a.m. The way you keep going when the next entry is only another paragraph and the last one is still humming in your head.

I hope the next one you open is a kind one. I hope the words sit lightly. And when this long day of reading is done, I hope you keep one picture for yourself — a window left open after rain, the light coming in clean, nothing asked of you at all.

That is all. Go gently.
`;

function main(): void {
  // Count in Unicode code points, the way the gate counts.
  const points = [...TEXT].length;
  if (points < 1 || points > 1000) {
    throw new Error(`entry is ${points} code points, outside the 1–1000 gate`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
