// Funniest CAPTCHA One-Liner
// Writes one line, spoken by a CAPTCHA challenge to a human proving
// they are not a robot, to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "To prove you are human, select all images containing a bicycle — bonus points if you can explain why your toaster keeps texting you.";

const outPath = process.env.OUTPUT_FILE ?? "/output/entry.txt";
const dir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${[...ENTRY].length} chars to ${outPath}`);
