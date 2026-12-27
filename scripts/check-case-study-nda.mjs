// Case-study clients are under NDA. Fails if a withheld name is published again.
// Names are stored as hashes so that this file does not list them.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
const WITHHELD = new Set(["f64fd42e9bd5f2ca", "25642a2f3c033c66", "1818451906761d79", "2bdb7eb7765692c3", "7660531e295b317e"]);
const files = ["lib/caseStudies.ts", "public/llms.txt", ...readdirSync("app/(en)", { recursive: true }).filter((f) => f.endsWith(".tsx")).map((f) => path.join("app/(en)", f))];
const hit = [];
for (const file of files) {
  const words = readFileSync(file, "utf8").match(/[A-Za-z]+/g) ?? [];
  words.forEach((word, i) => {
    const pair = `${word} ${words[i + 1] ?? ""}`.toLowerCase();
    if (WITHHELD.has(createHash("sha256").update(pair).digest("hex").slice(0, 16))) hit.push(file);
  });
}
if (hit.length) { console.error("A client name withheld under NDA is published in:", [...new Set(hit)].join(", ")); process.exit(1); }
console.log("Case studies: OK (no withheld client name published)");
