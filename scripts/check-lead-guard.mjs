/**
 * Checks lib/leadGuard.ts against the kinds of message the form really gets.
 * The texts are rewritten from the enquiries of Nov and Dec 2026; no names,
 * numbers or addresses from them are kept here.
 */
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync("lib/leadGuard.ts", "utf8");
const js = ts.transpileModule(source, { compilerOptions: { module: "ESNext", target: "ES2022" } }).outputText;
const { classifyLead, isEmail } = await import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);

const CASES = [
  ["lead", "We are planning a corporate product launch in the UAE for April and need stage design, lighting, LED walls and on-site technical production. Please share your services, availability and quotation process. We would be happy to arrange a Teams meeting."],
  ["lead", "We would like to plan a vow renewal ceremony on the beach in Dubai with photography. Possible February 14th? Looking for pricing and details."],
  ["lead", "I need a showreel of four short scenes, each about 45 seconds. What would something like this cost? I'd like to split the filming over different days."],
  ["lead", "Can you film our website launch event? Our site is https://example.com and the venue is https://example.ae"],
  ["lead", "We run a marketing agency and need a crew for a client shoot in Al Quoz next week, two cameras and an editor."],
  ["lead", "How much for 40 products on white background for our Amazon store? We also need retouching."],
  ["lead", ""],
  ["pitch", "I am not looking to buy your services. I offer SEO link building services to companies like yours."],
  ["pitch", "That kind of editing queue can squeeze delivery timelines. We could provide overflow editing support behind the scenes."],
  ["pitch", "I'm a video editor based abroad. Here's my work https://a.example https://b.example I'll deliver a trial edit. Reply \"unsubscribe\" and I won't contact you again."],
  ["pitch", "We provide professional photo editing: clipping path, background removal. We offer a free trial of 3 images."],
  ["pitch", "One of your competitors is getting customers with a specific funnel. Here's the breakdown https://a.example"],
  ["pitch", "Introducing our all-in-one B2B reseller panel for agencies. Arrange your free live demo."],
  ["pitch", "Your website has errors that hold back traffic. We offer SEO and marketing services."],
];

let failed = 0;
for (const [want, message] of CASES) {
  const got = classifyLead({ trap: "", name: "Test", email: "person@example.com", message });
  if (got !== want) { failed += 1; console.error(`FAIL wanted ${want}, got ${got}: ${message.slice(0, 80)}`); }
}
if (classifyLead({ trap: "x", name: "a", email: "a@b.co", message: "" }) !== "bot") { failed += 1; console.error("FAIL honeypot"); }
if (!isEmail("a@b.co") || isEmail("a@b") || isEmail("a b@c.co")) { failed += 1; console.error("FAIL isEmail"); }
if (failed) process.exit(1);
console.log(`Lead guard: ${CASES.length + 2} checks passed.`);
