import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

function buildReview(): string {
  return "One star. The free trial lasted 4.5 billion years, then they introduced rent, taxes, and knees that click.";
}

const review = buildReview();

writeFileSync(join(outDir, "entry.txt"), review, "utf8");
