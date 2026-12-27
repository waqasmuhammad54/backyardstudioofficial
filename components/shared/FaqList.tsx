import { ChevronDown } from "lucide-react";

/** Native disclosure list. Answers stay in the HTML when closed. */
export default function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="border-t" style={{ borderColor: "var(--border)" }}>
      {items.map((item, index) => (
        <details key={item.question} className="faq-item" open={index === 0}>
          <summary>
            <h3>{item.question}</h3>
            <ChevronDown size={18} aria-hidden="true" className="faq-item__icon" />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
