// One Polite Rule for the Office Microwave.
// One line, at most 160 characters, polite but pointed.
// Node stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: "next person's lunch" names the victim; "arrive
// wearing" makes the tomato confetti land as the final image.
const TEXT =
  "Please wipe the microwave ceiling after your soup explodes — the next person's lunch should not arrive wearing your tomato confetti.";

if (!TEXT || TEXT !== TEXT.trim()) throw new Error("entry must be trimmed");
if (TEXT.length > 160) throw new Error("entry over 160 chars");
if (/[\r\n]/.test(TEXT)) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length}/160 chars)`);
console.log(TEXT);
