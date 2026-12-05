// SOL Tomorrow: The Sharpest Call Wins - one short Solana price call
// for tomorrow (Sunday 6 December 2026) with its market thesis and
// invalidation level, written to /output/entry.txt (gate: 1-300 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL ends Sunday at $50–54: Friday's $52 flush was no capitulation low — Saturday's bounce stalled below $58 on thin books, and a −38% month does not bottom on a quiet weekend. Invalidation: a close above $57.88 or below $47.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
console.log(`entry.txt written (${CALL.length} chars)`);
