"use client";
import { useEffect, useRef, useState } from "react";
import { CONTACT_SERVICES, leadOrigin, serviceFromHash } from "@/lib/contactForm";
import { waLink } from "@/lib/whatsapp";

const BUDGETS = [
  "Under AED 5,000", "AED 5,000 to 20,000", "AED 20,000 to 50,000",
  "AED 50,000 to 100,000", "Over AED 100,000", "Not sure yet",
];

const EMPTY = { name: "", phone: "", email: "", service: "", budget: "", message: "", company_website: "" };
type LeadForm = typeof EMPTY;

/** If the send fails, hand the visitor what they typed as a ready message. */
function recoveryLinks(form: LeadForm) {
  const lines = [
    `Name: ${form.name}`,
    form.phone && `Phone: ${form.phone}`,
    form.email && `Email: ${form.email}`,
    form.service && `Service: ${form.service}`,
    form.budget && `Budget: ${form.budget}`,
    form.message && `\n${form.message}`,
  ].filter(Boolean).join("\n");
  return {
    mailto: `mailto:info@backyardstudioofficial.com?subject=${encodeURIComponent(`Project enquiry from ${form.name}`)}&body=${encodeURIComponent(lines)}`,
    whatsapp: waLink(`Hi Backyard Studio, here is my brief:\n\n${lines}`),
  };
}

export default function ContactSection({
  heading = "Get a quote",
  intro = "Tell us the date, the place and what you need. We aim to reply within 2 hours with a written price.",
}: { heading?: string; intro?: string }) {
  const [form, setForm] = useState<LeadForm>(EMPTY);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [problem, setProblem] = useState("");
  const phoneRef = useRef<HTMLInputElement>(null);

  // A service page links to /contact#<slug>; preselect that service.
  useEffect(() => {
    const service = serviceFromHash(window.location.hash);
    if (service) setForm((current) => (current.service ? current : { ...current, service }));
  }, []);

  const change = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (problem) setProblem("");
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.email.trim() && form.phone.replace(/\D/g, "").length < 7) {
      setProblem("Please add a phone number or an email address, so we can reply.");
      phoneRef.current?.focus();
      return;
    }
    setState("sending");
    const page_path = window.location.pathname;
    window.gtag?.("event", "lead_submit_attempt", { form_name: "website_contact_form", page_path });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, page: page_path + window.location.hash, origin: leadOrigin() }),
      });
      if (!response.ok) throw new Error("Lead submission failed");
      const result = await response.json().catch(() => ({}));
      // Sales pitches and bots are accepted but are not leads.
      if (result.counted !== false) {
        window.gtag?.("event", "generate_lead", {
          lead_source: "website_contact_form",
          service: form.service || "not_selected",
          budget_range: form.budget || "not_selected",
          page_path,
        });
      }
      setState("sent");
    } catch {
      window.gtag?.("event", "lead_submit_error", { form_name: "website_contact_form", page_path });
      setState("failed");
    }
  };

  const recovery = state === "failed" ? recoveryLinks(form) : null;

  return (
    <section id="contact" className="section-pad" style={{ background: "var(--black-2)" }}>
      <div className="container-xl grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <h2 className="h-section">{heading}</h2>
          <p className="lead mt-6">{intro}</p>
          <dl className="mt-8 space-y-5 text-base">
            <div>
              <dt className="text-sm text-silver">Call or WhatsApp</dt>
              <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
                <a href="tel:+971585882685" className="text-cream underline underline-offset-4">+971 58 588 2685</a>
                <a href={waLink("Hi Backyard Studio, I would like a quote.")} target="_blank" rel="noreferrer" className="underline underline-offset-4" style={{ color: "var(--gold-light)" }}>Open WhatsApp</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-silver">Email</dt>
              <dd className="mt-1 font-semibold"><a href="mailto:info@backyardstudioofficial.com" className="break-all text-cream underline underline-offset-4">info@backyardstudioofficial.com</a></dd>
            </div>
            <div>
              <dt className="text-sm text-silver">Where we shoot</dt>
              <dd className="mt-1 text-cream">Based in Dubai, filming across all seven emirates.</dd>
            </div>
          </dl>
        </div>

        {state === "sent" ? (
          <div role="status" className="self-start border p-8" style={{ borderColor: "var(--gold)" }}>
            <h3 className="font-display text-4xl text-cream">Brief received</h3>
            <p className="mt-4 text-base leading-relaxed text-silver">
              Thank you. We will reply by {form.phone ? "phone or WhatsApp" : "email"}. If it is urgent, call +971 58 588 2685.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
            <label className="field sm:col-span-2"><span>Your name</span>
              <input name="name" type="text" autoComplete="name" required value={form.name} onChange={change} />
            </label>
            <label className="field"><span>Phone or WhatsApp</span>
              <input ref={phoneRef} name="phone" type="tel" autoComplete="tel" placeholder="+971 5X XXX XXXX" value={form.phone} onChange={change} aria-describedby="contact-hint" />
            </label>
            <label className="field"><span>Email</span>
              <input name="email" type="email" autoComplete="email" value={form.email} onChange={change} aria-describedby="contact-hint" />
            </label>
            <p id="contact-hint" className="-mt-2 text-sm text-silver sm:col-span-2">Phone or email, whichever you prefer. One is enough.</p>
            <label className="field"><span>What do you need?</span>
              <select name="service" value={form.service} onChange={change}>
                <option value="">Choose one</option>
                {CONTACT_SERVICES.map(({ label }) => <option key={label} value={label}>{label}</option>)}
              </select>
            </label>
            <label className="field"><span>Budget (optional)</span>
              <select name="budget" value={form.budget} onChange={change}>
                <option value="">Choose a range</option>
                {BUDGETS.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
              </select>
            </label>
            <label className="field sm:col-span-2"><span>Date, location and details</span>
              <textarea name="message" rows={5} value={form.message} onChange={change} />
            </label>
            <div className="trap" aria-hidden="true">
              <label>Leave this empty<input name="company_website" type="text" tabIndex={-1} autoComplete="off" value={form.company_website} onChange={change} /></label>
            </div>
            <div className="sm:col-span-2">
              {problem && <p role="alert" className="mb-4 text-base" style={{ color: "#fca5a5" }}>{problem}</p>}
              <button type="submit" disabled={state === "sending"} className="btn-gold w-full justify-center disabled:opacity-60">
                <span>{state === "sending" ? "Sending" : "Send my brief"}</span>
              </button>
              <p className="mt-3 text-sm text-silver">We use your details only to answer this enquiry.</p>
              {recovery && (
                <div role="alert" className="mt-5 border p-5" style={{ borderColor: "#fca5a5" }}>
                  <p className="text-base text-cream">Your brief did not send. Nothing you typed is lost: send it in one tap instead.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={recovery.whatsapp} target="_blank" rel="noreferrer" className="btn-gold"><span>Send on WhatsApp</span></a>
                    <a href={recovery.mailto} className="btn-outline"><span>Send by email</span></a>
                  </div>
                </div>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
