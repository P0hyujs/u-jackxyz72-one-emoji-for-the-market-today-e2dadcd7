import * as fs from "node:fs";
import * as path from "node:path";

// One emoji for the market today — 5 Dec 2026.
// BTC melted: -16.7% on the day (open $51,027 -> $42,494), intraday low
// $40,833, -30% in 45 hours on the NSA/CISA quantum-encryption warning,
// $3.79B liquidations, Fear & Greed 9 (extreme fear). The market is melting.
const emoji = "🫠";

if ([...emoji].length !== 1 || emoji.trim() !== emoji) {
  throw new Error(`entry must be exactly one emoji and nothing else, got ${[...emoji].length} code points`);
}
if (emoji.length < 1 || emoji.length > 280) {
  throw new Error(`emoji length ${emoji.length} outside gate 1-280`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), emoji, "utf8");
