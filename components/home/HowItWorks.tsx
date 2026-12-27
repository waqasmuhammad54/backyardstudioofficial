import Link from "next/link";

const STEPS = [
  { title: "Send the brief", body: "Date, location, what you need and where it will be used. We reply within 2 hours with questions or a price." },
  { title: "Approve the plan", body: "You get a written quote, shot list and schedule. We handle filming permits where the location needs one." },
  { title: "Shoot day", body: "The crew works from the agreed shot list, so nothing you asked for depends on memory." },
  { title: "Edit and delivery", body: "Social edits usually take 24 to 72 hours. Weddings and commercials follow the dates in your quote." },
];

export default function HowItWorks() {
  return (
    <section id="process" className="section-pad" style={{ background: "var(--black-2)" }}>
      <div className="container-xl">
        <h2 className="h-section mb-10">From brief to finished film</h2>
        <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t pt-5" style={{ borderColor: "var(--gold)" }}>
              <h3 className="text-lg font-semibold text-cream">{index + 1}. {step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-silver">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-base text-silver">
          Planning a shoot now? Use the <Link href="/guides/video-production-brief-template" className="underline underline-offset-4" style={{ color: "var(--gold-light)" }}>free brief template</Link> or check whether you need a <Link href="/guides/dubai-filming-permit" className="underline underline-offset-4" style={{ color: "var(--gold-light)" }}>Dubai filming permit</Link>.
        </p>
      </div>
    </section>
  );
}
