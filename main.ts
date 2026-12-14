// Coco Mademoiselle-inspired DIY perfume recipe — entry point.
// Running this file writes the recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft: bright citrus over rose-jasmine, grounded by patchouli and musk,
// using only beginner-friendly essential oils in perfumer's alcohol.
const entry: string = [
  "Citrus Rose, After Coco — a 10 ml beginner blend",
  "In a small glass bottle add 8 ml perfumer's alcohol (or high-proof vodka).",
  "Base first: 4 drops patchouli, 2 vetiver, 3 vanilla, 2 white musk fragrance oil.",
  "Heart: 5 drops rose, 4 jasmine, 2 lychee fragrance oil; swirl gently.",
  "Top: 6 drops sweet orange, 5 bergamot. Cap, shake 10 seconds.",
  "Rest in a dark cupboard 7 days, shaking daily; top up with alcohol if needed.",
  "Patch-test on your wrist first. Bright orange opens, rose-jasmine blooms,",
  "then patchouli, vanilla and musk leave the clean, elegant trail.",
].join("\n");

// Gate: 1-800 characters, and every public note must actually appear,
// so an edit cannot quietly drop the heart or the base.
if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-800`);
}
for (const note of ["orange", "bergamot", "rose", "jasmine", "lychee",
  "patchouli", "vetiver", "vanilla", "musk"]) {
  if (!entry.toLowerCase().includes(note)) {
    throw new Error(`recipe must mention ${note}`);
  }
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
