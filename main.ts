import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The excuse blurted in the first second after wiping production:
// a panicked staging mix-up, followed by the screenshot that is not there.
const entryParts = [
  "Wait, before anyone says anything - that tab said staging when I ",
  "opened it and I have a screenshot to prove it. Oh no. I do not.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
