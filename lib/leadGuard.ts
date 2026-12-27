/**
 * Sorting for contact-form submissions.
 *
 * In the eight weeks to 28 Dec 2026 most "New Lead" emails were agencies
 * selling SEO, photo editing or app subscriptions to us. They buried the real
 * enquiries. Rules here:
 *
 *   - "bot":   the hidden field was filled in. A person cannot see it. Dropped.
 *   - "pitch": reads like someone selling to us. Still delivered, because a
 *              wrong guess must never cost a customer, but labelled in the
 *              subject, sent to the info@ inbox only, not auto-answered and not
 *              counted as a lead in GA4.
 *   - "lead":  everything else.
 */
export type LeadKind = "bot" | "pitch" | "lead";

/** A customer practically never writes these. One is enough. */
const STRONG: RegExp[] = [
  /\b(backlinks?|guest posts?|link[- ]building|domain authority|do-?follow)\b/i,
  /\b(white[- ]?label|reseller|clipping path|bulk (messaging|sms|email))\b/i,
  /\bunsubscribe\b|\breply\b.{0,12}\bstop\b|\bwon'?t (contact|reach out)\b/i,
  /\bnot looking to buy\b/i,
  /\boverflow\b.{0,30}\b(support|capacity|editing|option)\b/i,
  /\bfree (live )?(demo|trial|audit|sample edits?)\b/i,
  /\bone of your competitors\b/i,
];

/** Weaker signs. Two of them together mark a pitch. */
const WEAK: RegExp[] = [
  /\bseo\b|\bsearch engine optimi[sz]ation\b|\b(first|1st) page (of|on) google\b/i,
  /\b(web ?site|web|app|software) (design|development|redesign) (services?|company|agency|team)\b/i,
  /\b(we|i) (offer|provide|speciali[sz]e in)\b.{0,90}\b(editing|retouching|outsourc|marketing|leads?|development|services)\b/i,
  /\bi(?:'|’)?m .{0,40}\b(video editor|photo editor|freelancer|seo|developer)\b/i,
  /\boutsourc(e|ing)\b|\blead generation\b|\bmore (qualified )?leads\b|\bcold emails?\b/i,
  /\b(your website|your site)\b.{0,80}\b(errors?|traffic|rank|audit|improve|mentions)\b/i,
  /\b(companies|businesses|agencies|studios) like yours\b/i,
  /\b(support|help) your (team|product|catalogue|business)\b/i,
];

export function classifyLead(input: { trap: string; name: string; email: string; message: string }): LeadKind {
  if (input.trap.trim() !== "") return "bot";
  const text = `${input.name}\n${input.message}`;
  if (/@(www\.)?backyardstudioofficial\.com$/i.test(input.email)) return "pitch";
  if (STRONG.some((pattern) => pattern.test(text))) return "pitch";
  let score = WEAK.filter((pattern) => pattern.test(text)).length;
  if ((text.match(/https?:\/\//gi) ?? []).length >= 2) score += 1;
  if (/seo|photoedit|clipping|outsourc|fixthephoto/i.test(input.email)) score += 1;
  return score >= 2 ? "pitch" : "lead";
}

/** One line, no control characters, capped. Values go into an email subject. */
export function cleanLine(value: unknown, max = 200): string {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "";
}

export function cleanText(value: unknown, max = 5000): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function isEmail(value: string): boolean {
  return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(value);
}
