// SOL Tomorrow: The Sharpest Call Wins - one short Solana price call
// for tomorrow (Saturday 5 December 2026) with its market thesis and
// invalidation level, written to /output/entry.txt (gate: 1-300 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL ends Saturday at $66–68, pinned between the $62.35 flush low and $70.90 supply: shorts are crowded after a −25% month, but weekend liquidity is too thin to reclaim $70. Invalidation: a close above $70.90 or below $62.35.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
console.log(`entry.txt written (${CALL.length} chars)`);
