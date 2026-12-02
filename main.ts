// Adulthood, Reviewed in One Sentence — u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// One-sentence product review of being an adult: store-review voice ("One star"),
// three concrete adult truths (leaking tap, plumber's bill, meeting about the meeting),
// painfully honest, 19 words / 116 characters — inside the 25-word, 160-char gate.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY =
  "One star: adulthood promised freedom and delivered a leaking tap, a plumber's bill, and a meeting about the meeting.";

// Gate guard: the sealed scorer requires 1–160 chars; the judge brief caps
// the review at 25 words in a single sentence. Fail loudly instead of
// shipping an entry the gate would refuse.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, gate allows 1-160`);
}
if (words > 25) {
  throw new Error(`entry is ${words} words, judge brief allows at most 25`);
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, ENTRY, "utf8");
