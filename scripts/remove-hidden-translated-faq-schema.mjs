import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const roots = ["app/ar/blog", "app/ru/blog", "app/zh/blog"];

async function pagesUnder(root) {
  const entries = await readdir(root, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join(root, entry.name);
    if (entry.isDirectory()) return pagesUnder(path);
    return entry.isFile() && entry.name === "page.tsx" ? [path] : [];
  }));
  return nested.flat();
}

let changed = 0;
for (const file of (await Promise.all(roots.map(pagesUnder))).flat()) {
  const source = await readFile(file, "utf8");
  if (source.includes("{faqSchema.mainEntity.map(")) continue;
  const declaration = source.match(/^\s*const faqSchema = \{/m);
  const start = declaration?.index ?? -1;
  if (start < 0) continue;

  const open = source.indexOf("{", start);
  let depth = 0;
  let quote = "";
  let escaped = false;
  let close = -1;
  for (let index = open; index < source.length; index += 1) {
    const character = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = "";
      continue;
    }
    if (character === '"' || character === "'" || character === "`") {
      quote = character;
      continue;
    }
    if (character === "{") depth += 1;
    if (character === "}") {
      depth -= 1;
      if (depth === 0) {
        close = index;
        break;
      }
    }
  }
  if (close < 0) throw new Error(`${file}: faqSchema object did not close`);
  let end = close + 1;
  while (/[;\r\n]/.test(source[end] || "")) end += 1;

  let next = source.slice(0, start) + source.slice(end);
  const scriptPattern = /\s*<script\b(?:(?!<script)[\s\S])*?JSON\.stringify\(faqSchema\)(?:(?!<script)[\s\S])*?\/>\s*/;
  if (!scriptPattern.test(next)) throw new Error(`${file}: faqSchema script tag was not found`);
  next = next.replace(scriptPattern, "\n");

  await writeFile(file, next, "utf8");
  changed += 1;
}

console.log(`Removed hidden FAQPage markup from ${changed} translated blog articles.`);
if (changed === 0) console.log("No hidden translated FAQPage markup remained.");
