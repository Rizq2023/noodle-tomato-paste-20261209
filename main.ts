// A packet of instant noodles, rescued by one spoonful from the cupboard.
// Frying tomato paste first is the whole trick: raw paste tastes tinny,
// but two minutes in the pot turns it dark, sweet, and ready to coat.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const destination = "/output/entry.txt";
const maxCharacters = 180;

const upgrade =
  "Fry 1 tablespoon of tomato paste for 2 minutes until brick-red and sweet-smelling, then cook the noodles in that pot so a glossy, tangy broth clings to every strand.";

if (upgrade.trim().length === 0) {
  throw new Error("nothing to serve: the entry is blank");
}
if (upgrade.length > maxCharacters) {
  throw new Error(`entry runs ${upgrade.length} characters, over ${maxCharacters}`);
}

// The gate counts every character, so padding is wasted budget and a
// stray line break would split the one sentence the judge should read.
function checkSpacing(text: string): void {
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with a space");
  }
  if (/[\r\n\t]/.test(text)) {
    throw new Error("entry must stay on a single line, without tabs");
  }
  if (text.includes("  ")) {
    throw new Error("entry must not contain doubled spaces");
  }
  const sentences = text.split(". ").length;
  if (sentences !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

checkSpacing(upgrade);
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, upgrade, "utf8");

// Read it back: a short or mangled write should fail here, loudly,
// instead of reaching the judge as a different sentence than intended.
const served = readFileSync(destination, "utf8");
if (served !== upgrade) {
  throw new Error("what landed on disk is not the sentence we wrote");
}
console.log(`served ${upgrade.length} characters to ${destination}`);
