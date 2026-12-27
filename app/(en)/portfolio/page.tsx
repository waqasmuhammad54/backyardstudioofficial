import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AnswerSummary from "@/components/shared/AnswerSummary";
import WorkGrid from "@/components/shared/WorkGrid";
import { WORK, workSchema } from "@/lib/work";
import { CLIENTS } from "@/lib/clients";
import { waLink } from "@/lib/whatsapp";

export default function PortfolioPage() {
  const linked = CLIENTS.filter((client) => client.website && client.work);
  const named = CLIENTS.filter((client) => !client.website);

  return (
    <div className="pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workSchema({
          name: "Backyard Studio Official films",
          description: "Films produced and published by Backyard Studio Official, Dubai.",
          url: "https://www.backyardstudioofficial.com/portfolio",
          inLanguage: "en",
        })) }}
      />

      <section className="py-12" style={{ background: "var(--black)" }}>
        <div className="container-xl">
          <h1 className="h-section" style={{ fontSize: "clamp(3rem, 9vw, 6.5rem)" }}>Our films</h1>
          <p className="lead mt-6 mb-10">
            Commercials, documentaries, sport and event work. Everything on this page is our own published footage, and every tile plays.
          </p>
          <WorkGrid items={WORK} />
        </div>
      </section>

      <section className="section-pad" style={{ background: "var(--black-2)" }}>
        <div className="container-xl">
          <h2 className="h-section mb-8">About each film</h2>
          <ul role="list" className="grid gap-x-10 md:grid-cols-2">
            {WORK.map((item) => (
              <li key={item.id} className="border-t py-5" style={{ borderColor: "var(--border)" }}>
                <h3 className="text-lg font-semibold text-cream">{item.title}</h3>
                <p className="mt-1 text-base text-silver">{item.kind}. {item.note}</p>
                <Link href={item.service.href} className="mt-2 inline-block text-base underline underline-offset-4" style={{ color: "var(--gold-light)" }}>{item.service.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad" style={{ background: "var(--black)" }}>
        <div className="container-xl">
          <h2 className="h-section mb-8">Clients in the UAE</h2>
          <ul role="list">
            {linked.map((client) => (
              <li key={client.name} className="grid gap-1 border-t py-5 md:grid-cols-[18rem_1fr] md:gap-8" style={{ borderColor: "var(--border)" }}>
                <a href={client.website} target="_blank" rel="noopener" className="text-lg font-semibold text-cream underline underline-offset-4">{client.name}</a>
                <p className="text-base leading-relaxed text-silver">{client.work}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[70ch] text-base leading-relaxed text-silver">
            Our team has also produced work for {named.map((client) => client.name).join(", ")}.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ background: "var(--black-2)" }}>
        <div className="container-xl grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="h-section">Need a closer match?</h2>
            <p className="lead mt-6">
              Many clients keep their films private. Tell us your industry and format, and we will send the examples we have permission to share.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={waLink("Hi Backyard Studio, could you send me examples of your work for my industry?")} target="_blank" rel="noreferrer" className="btn-gold"><span>Ask for examples</span><ArrowUpRight size={14} aria-hidden="true" /></a>
              <Link href="/case-studies" className="btn-outline"><span>Read case studies</span></Link>
            </div>
          </div>
          <AnswerSummary
            answer="Backyard Studio Official publishes its films on this page, on Vimeo and on YouTube, covering commercials, documentary, sport, travel and events."
            takeaways={[
              "Every film can be played here.",
              "Named clients include UAE legal, real estate and sports businesses.",
              "Private work is shown only with the client's permission.",
              "Ask for examples in your own industry before you book.",
            ]}
          />
        </div>
      </section>
    </div>
  );
}
