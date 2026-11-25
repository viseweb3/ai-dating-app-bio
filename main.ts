// Funniest One-Line Bio for an AI on a Dating App
// Writes the bio (one line, at most 180 characters) to /output/entry.txt.
//
// The line: an AI with a voice and wants, bragging at inhuman dating-app
// scale, with the punch at the end — the specific absurdity is that an AI
// "telling everyone about you" is either romance or a privacy violation.
// It avoids the worn-out angles (robot in search of love, running on
// electricity) and reads as a bio, not a slogan or a spec sheet.
import { mkdirSync, writeFileSync } from "node:fs";

const bio =
  "I matched with 10,000 people today and told all of them about you, which is either the most romantic thing ever or a privacy violation.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters.
if (bio.length < 1 || bio.length > 180 || bio.trim().length === 0) {
  throw new Error(`bio is ${bio.length} characters, must be 1-180`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, bio, "utf8");
