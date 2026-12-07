import { mkdirSync, writeFileSync } from "node:fs";

// Tight Bitcoin outlook: where BTC stands now, the drivers into year-end,
// and one Christmas Day price call with a range and a stated confidence.
const TEXT = `BTC stands at $47,300 on 7 Dec, up 9% in 24 hours after bouncing off the $40,833 Saturday low. The rebound came as OpenAI and Anthropic said an AI-found crypto flaw is no immediate threat, triggering short covering above $47,000. But BTC is still 21% below its $59,600 high and down 38% in a month: a relief rally inside a downtrend, not a reversal.
Drivers into year-end: ETF flows and whether $48,000 resistance breaks; year-end tax-loss selling; whether the $45,400 long-liquidation level holds as support.
Christmas Day call: $49,000, range $45,000-$53,000, 55% confidence.`;

// The gate requires 1-800 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 800 || !TEXT.trim()) {
  throw new Error("entry must be 1-800 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT, { recursive: true });
// Deterministic by design: no clock, no randomness, so both runs write
// the same bytes.
writeFileSync(OUT + "/entry.txt", TEXT, "utf8");
