import { writeFile } from "node:fs/promises";

const ORIGIN = (process.env.ORIGIN || "https://www.backyardstudioofficial.com").replace(/\/$/, "");
const CANONICAL_ORIGIN = (process.env.CANONICAL_ORIGIN || "https://www.backyardstudioofficial.com").replace(/\/$/, "");
const REPORT = process.env.REPORT || "google-ai-readiness-report.json";
const CONCURRENCY = 12;

const decode = (value) => value
  .replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'")
  .replace(/&amp;/g, "&")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">");

const decodeEntities = (value) => decode(value)
  .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
  .replace(/&#([0-9]+);/g, (_, code) => String.fromCodePoint(Number.parseInt(code, 10)));

const normalize = (value) => decodeEntities(value)
  .replace(/<[^>]+>/g, " ")
  .replace(/[’‘]/g, "'")
  .replace(/[“”]/g, '"')
  .replace(/[–—]/g, "-")
  .replace(/[^\p{L}\p{N}]+/gu, " ")
  .replace(/\s+/g, " ")
  .trim()
  .toLowerCase();

const normalizeUrl = (value) => value.replace(/\/$/, "");

function collectTypes(value, output = []) {
  if (Array.isArray(value)) {
    value.forEach((entry) => collectTypes(entry, output));
    return output;
  }
  if (!value || typeof value !== "object") return output;
  if (typeof value["@type"] === "string") output.push(value["@type"]);
  if (Array.isArray(value["@type"])) output.push(...value["@type"]);
  Object.values(value).forEach((entry) => collectTypes(entry, output));
  return output;
}

function collectNodes(value, type, output = []) {
  if (Array.isArray(value)) {
    value.forEach((entry) => collectNodes(entry, type, output));
    return output;
  }
  if (!value || typeof value !== "object") return output;
  const types = Array.isArray(value["@type"]) ? value["@type"] : [value["@type"]];
  if (types.includes(type)) output.push(value);
  Object.values(value).forEach((entry) => collectNodes(entry, type, output));
  return output;
}

function expectedLanguage(pathname) {
  if (/^\/ar(?:\/|$)/.test(pathname)) return "ar";
  if (/^\/ru(?:\/|$)/.test(pathname)) return "ru";
  if (/^\/zh(?:\/|$)/.test(pathname)) return "zh-Hans";
  return "en";
}

function inspect(url, status, html) {
  const issues = [];
  const pathname = new URL(url).pathname;
  const htmlLang = html.match(/<html[^>]*\slang=["']([^"']+)["']/i)?.[1] || "";
  const expected = expectedLanguage(pathname);
  if (status !== 200) issues.push({ type: "NON_200", detail: String(status) });
  if (htmlLang !== expected) issues.push({ type: "WRONG_HTML_LANG", detail: `${htmlLang || "missing"}; expected ${expected}` });

  const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1]
    || html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i)?.[1]
    || "";
  const expectedCanonical = `${CANONICAL_ORIGIN}${pathname === "/" ? "" : pathname}`;
  if (!canonical) issues.push({ type: "MISSING_CANONICAL", detail: "" });
  else if (normalizeUrl(canonical) !== normalizeUrl(expectedCanonical)) {
    issues.push({ type: "CANONICAL_MISMATCH", detail: canonical });
  }

  const robots = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i)?.[1] || "";
  if (/noindex/i.test(robots)) issues.push({ type: "NOINDEX", detail: robots });

  const visible = normalize(html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " "));

  const jsonBlocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const schemas = [];
  jsonBlocks.forEach((block, index) => {
    try {
      schemas.push(JSON.parse(decode(block[1])));
    } catch (error) {
      issues.push({ type: "INVALID_JSON_LD", detail: `block ${index + 1}: ${error.message}` });
    }
  });

  const types = [...new Set(schemas.flatMap((schema) => collectTypes(schema)))];
  for (const forbidden of ["SpeakableSpecification", "SearchAction", "HowTo"]) {
    if (types.includes(forbidden)) issues.push({ type: `UNSUPPORTED_${forbidden.toUpperCase()}`, detail: "" });
  }

  const faqNodes = schemas.flatMap((schema) => collectNodes(schema, "FAQPage"));
  for (const faq of faqNodes) {
    for (const item of faq.mainEntity || []) {
      const question = normalize(item?.name || "");
      const answer = normalize(item?.acceptedAnswer?.text || "");
      if (!question || !answer) issues.push({ type: "EMPTY_FAQ_SCHEMA", detail: question || "missing question" });
      else {
        const questionVisible = visible.includes(question);
        const answerVisible = visible.includes(answer) || visible.includes(answer.slice(0, Math.min(90, answer.length)));
        if (!questionVisible || !answerVisible) {
          issues.push({ type: "FAQ_NOT_VISIBLE", detail: `${questionVisible ? "answer" : "question"}: ${item.name || ""}` });
        }
      }
    }
  }

  const articleAdvisories = [];
  const articleNodes = schemas.flatMap((schema) => collectNodes(schema, "Article"));
  for (const article of articleNodes) {
    for (const field of ["headline", "datePublished", "dateModified", "image", "mainEntityOfPage"]) {
      if (!article[field]) articleAdvisories.push(field);
    }
    if (!article.author?.name) articleAdvisories.push("author.name");
    if (!article.publisher?.name) articleAdvisories.push("publisher.name");
  }

  const hanCharacters = (visible.match(/[\u3400-\u9fff]/g) || []).length;
  const tokenCount = visible.split(/\s+/).filter(Boolean).length;
  if (expected === "zh-Hans" ? hanCharacters < 200 : tokenCount < 120) {
    issues.push({ type: "THIN_RENDERED_CONTENT", detail: expected === "zh-Hans" ? `${hanCharacters} Han characters` : `${tokenCount} tokens` });
  }

  return { url, status, htmlLang, canonical, tokenCount, hanCharacters, schemaTypes: types, articleAdvisories: [...new Set(articleAdvisories)], issues };
}

const sitemapResponse = await fetch(`${ORIGIN}/sitemap.xml`);
if (!sitemapResponse.ok) throw new Error(`sitemap.xml returned ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => decode(match[1]));

const results = new Array(urls.length);
let cursor = 0;
async function worker() {
  while (cursor < urls.length) {
    const index = cursor++;
    const liveUrl = urls[index];
    const localUrl = `${ORIGIN}${new URL(liveUrl).pathname}`;
    try {
      const response = await fetch(localUrl, { redirect: "manual" });
      results[index] = inspect(localUrl, response.status, await response.text());
    } catch (error) {
      results[index] = { url: localUrl, status: 0, issues: [{ type: "FETCH_ERROR", detail: error.message }] };
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));

const robotsResponse = await fetch(`${ORIGIN}/robots.txt`);
const robotsText = robotsResponse.ok ? await robotsResponse.text() : "";
const robotAgents = ["Googlebot", "Google-Extended", "OAI-SearchBot", "Claude-SearchBot"];
const robotChecks = Object.fromEntries(robotAgents.map((agent) => [
  agent,
  new RegExp(`User-Agent:\\s*${agent.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\s\\S]*?(?=User-Agent:|Host:|Sitemap:|$)`, "i").test(robotsText),
]));

const issueCounts = {};
const advisoryCounts = {};
for (const result of results) {
  for (const issue of result.issues || []) issueCounts[issue.type] = (issueCounts[issue.type] || 0) + 1;
  for (const advisory of result.articleAdvisories || []) advisoryCounts[`ARTICLE_${advisory}`] = (advisoryCounts[`ARTICLE_${advisory}`] || 0) + 1;
}
for (const [agent, present] of Object.entries(robotChecks)) {
  if (!present) issueCounts.MISSING_ROBOT_AGENT = (issueCounts.MISSING_ROBOT_AGENT || 0) + 1;
}

const report = {
  generatedAt: new Date().toISOString(),
  origin: ORIGIN,
  sitemapUrlCount: urls.length,
  robotsStatus: robotsResponse.status,
  robotChecks,
  issueCounts,
  advisoryCounts,
  pages: results,
};
await writeFile(REPORT, `${JSON.stringify(report, null, 2)}\n`);

console.log(`Audited ${urls.length} sitemap URLs at ${ORIGIN}`);
console.log(`robots.txt ${robotsResponse.status}: ${JSON.stringify(robotChecks)}`);
console.log(`Issue counts: ${JSON.stringify(issueCounts)}`);
console.log(`Advisory counts: ${JSON.stringify(advisoryCounts)}`);
console.log(`Report: ${REPORT}`);
if (Object.keys(issueCounts).length > 0) process.exitCode = 1;
