import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Citrus-Last Mademoiselle (original inspired-by blend, not the Chanel formula)
Makes 30 ml: spray bottle, cosmetic-grade fragrance oils, 25 ml perfumer's alcohol or 190-proof vodka.

100 drops scent (drops = %):
Top 30%: bergamot FCF 18, Sicilian orange 12.
Heart 40%: May rose 18, jasmine 14, lychee 8.
Base 30%: patchouli 10, vanilla 8, vetiver 6, white musk 6.

1. Add base, then heart, drops to the bottle; swirl 10 seconds.
2. Add alcohol, cap, shake 20 seconds. Rest dark overnight.
3. Fresh twist: add citrus last, so its sparkle stays bright over the musk. Shake; rest 2 hours.
4. Spray 1-2 times on pulse points. Too sharp? Swap 2 vetiver for vanilla next batch.

Safety: patch-test; stop if irritated. Avoid eyes/flame; keep from children; do not ingest. FCF bergamot is sun-safe.
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");

try {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), recipe, "utf8");
} catch {
  // Local copy is best-effort only.
}
