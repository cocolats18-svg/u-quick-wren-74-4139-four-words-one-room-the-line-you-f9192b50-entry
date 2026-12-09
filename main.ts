// Entry: one sentence of context, then the quoted four-word line
// said out loud in the room and immediately regretted.
// The room: a job interview, the panel waiting, silence after the
// question. The line is blunt, honest, and impossible to take back.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const context =
  "The panel had just asked why I wanted the job, and the room went quiet.";
const spoken = "Because I need rent."; // exactly four words, said out loud
const entry = `${context} "${spoken}"`;

// Self-checks: the gate allows 1-140 UTF-8 characters, and the title
// asks for a four-word spoken line.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} characters, must be 1-140`);
}
const spokenWords = spoken.replace(/[.!?]+$/, "").trim().split(/\s+/);
if (spokenWords.length !== 4) {
  throw new Error(`spoken line has ${spokenWords.length} words, must be 4`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
