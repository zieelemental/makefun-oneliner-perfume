import { mkdirSync, writeFileSync } from "node:fs";

// One short DIY recipe for Madam Moiselle perfume at home — an original
// "inspired by" recreation from the public notes, not the proprietary
// commercial formula. Structure follows the scent pyramid:
//   top  (x4 drops each): orange, mandarin, bergamot, orange blossom
//   heart (x3 drops each): Turkish rose, jasmine, ylang ylang, mimosa
//   base (x2 drops each): patchouli, white musk, vanilla, vetiver, tonka, opoponax
// then maceration (4 weeks in the dark, shake weekly, strain) and a safety
// note (patch-test; keep away from eyes and flame — the alcohol base is
// flammable). All 14 public notes appear by their full names.
// 280 characters — at the gate's 1–280 character limit (inclusive).
const LINE =
  "Inspired-by Madam Moiselle: 10ml alcohol; top orange, mandarin, bergamot, orange blossom x4; heart Turkish rose, jasmine, ylang ylang, mimosa x3; base patchouli, white musk, vanilla, vetiver, tonka, opoponax x2. Macerate 4w dark; shake weekly; strain. Patch-test; avoid eyes/flame";

// Guard: the gate requires 1–280 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} is outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
