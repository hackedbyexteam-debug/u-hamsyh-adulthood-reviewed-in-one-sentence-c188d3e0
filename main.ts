const ENTRY = "One star: adulthood promised freedom and delivered a leaking tap, a plumber's bill, and a meeting about the meeting.";
import { mkdirSync, writeFileSync } from "node:fs";
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", ENTRY, "utf8");
