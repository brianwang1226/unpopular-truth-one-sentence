import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-200 chars, not only whitespace.
// One sentence only: a brutally honest, slightly unpopular truth about
// everyday life, work or the internet.
// Winner-study rounds 3-4 checklist applied. Premise: a gym membership
// is a monthly payment for the person you pretend to be — 0 hits in
// used-premises.md (gym appears only in The Funniest Gym Excuse, a
// different mechanism: walking to the gym, seeing your reflection, going
// home) and 0 hits for gym/fitness/membership on this competition's
// visible board titles. Shells copied: (1) one dense sentence, one
// specific failure + one fresh metaphor (Roast winners); (2) three-beat
// shape compressed into one sentence — setup, reframe, sting; (3) quote
// endings avoided here because the form is a stated truth, not a scene.
// Concrete object: the gym membership, a monthly payment. Countable:
// monthly. Two beats: not a fitness plan / payment for the pretend self.
// Kicker: "the person you pretend to be" (6 words), ends on the twist,
// never explains. Length target 50-65% of the 200 gate.
// (Second pass: wording confirmed — "pretend to be" is the sting; the
// earlier "monthly subscription for a fitter you" version is not reused.)
const MAX_CHARS = 200;

const ENTRY =
  "The gym membership is not a fitness plan; it is a monthly payment for the person you pretend to be.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
