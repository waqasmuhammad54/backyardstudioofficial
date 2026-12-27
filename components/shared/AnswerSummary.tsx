import type { ReactNode } from "react";

type AnswerSummaryProps = {
  answer: ReactNode;
  takeaways: ReactNode[];
  label?: string;
  heading?: string;
  className?: string;
  dir?: "ltr" | "rtl";
};

/**
 * A visible, server-rendered answer block for the primary question of a page.
 *
 * This is reader navigation, not special "AI schema": the page-specific copy
 * remains the source of truth and the semantic list works without JavaScript.
 */
export default function AnswerSummary({
  answer,
  takeaways,
  label = "The short answer",
  heading = "Key takeaways",
  className = "",
  dir,
}: AnswerSummaryProps) {
  const items = takeaways.filter(Boolean).slice(0, 4);
  const conciseAnswer = typeof answer === "string" ? firstSentence(answer) : answer;

  return (
    <section
      data-answer-summary
      dir={dir}
      className={`border p-6 md:p-8 ${className}`}
      style={{ borderColor: "rgba(232,197,71,0.4)", background: "var(--black-2)" }}
    >
      <p
        className="text-[0.65rem] tracking-[0.3em] uppercase font-semibold mb-3"
        style={{ color: "var(--gold)" }}
      >
        {label}
      </p>
      <p className="speakable text-base md:text-lg leading-relaxed" style={{ color: "var(--cream)" }}>
        {conciseAnswer}
      </p>
      {items.length > 0 && (
        <>
          <h2 className="font-display text-xl md:text-2xl mt-6 mb-3" style={{ color: "var(--cream)" }}>
            {heading}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2" style={{ color: "var(--silver)" }}>
            {items.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-sm leading-relaxed">
                <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--gold)" }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export function firstParagraph(value: string): string {
  return value.split(/\n\s*\n/)[0]?.trim() ?? value.trim();
}

export function firstSentence(value: string, maxLength = 280): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  // Take whole sentences until the answer says something. Copy that opens with
  // a slogan ("Atlantis. Burj Al Arab.") used to be cut to its first word.
  const sentences = normalized.match(/.*?[.!?。！？](?=\s|$)\s*|.+$/g) ?? [normalized];
  const enough = /[\u3000-\u9fff]/.test(normalized) ? 24 : 70;
  let sentence = "";
  for (const part of sentences) {
    sentence += part;
    if (sentence.trim().length >= enough) break;
  }
  sentence = sentence.trim();
  if (sentence.length <= maxLength) return sentence;

  const shortened = sentence.slice(0, maxLength + 1);
  const lastSpace = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastSpace > 160 ? lastSpace : maxLength).replace(/[,;:—–-]+$/, "")}…`;
}

export function extractSectionHeadings(html: string, limit = 4): string[] {
  const entities: Record<string, string> = {
    "&amp;": "&",
    "&quot;": '"',
    "&#39;": "'",
    "&apos;": "'",
    "&nbsp;": " ",
    "&ndash;": "–",
    "&mdash;": "—",
  };

  return Array.from(html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi))
    .map((match) => match[1].replace(/<[^>]+>/g, " "))
    .map((value) => value.replace(/&(amp|quot|#39|apos|nbsp|ndash|mdash);/g, (entity) => entities[entity] ?? entity))
    .map((value) => value.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .slice(0, limit);
}
