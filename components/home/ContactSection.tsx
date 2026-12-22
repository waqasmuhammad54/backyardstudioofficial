"use client";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle, ArrowUpRight } from "lucide-react";

const SERVICES_LIST = [
  "Event Shoots", "Event Video Editing", "DVCs", "Reels & Short Films",
  "Photo Shoots", "TikTok & Instagram Reels", "Testimonial Videos",
  "Ads Shooting", "Aerial / Drone", "Corporate Films",
];

const BUDGETS = [
  "Under AED 5,000", "AED 5,000 – 20,000", "AED 20,000 – 50,000",
  "AED 50,000 – 100,000", "AED 100,000+", "Let's discuss",
];

const INFO = [
  {
    icon: <Phone size={18} />,
    label: "Call / WhatsApp",
    value: "+971 58 588 2685",
    href: "tel:+971585882685",
  },
  {
    icon: <Mail size={18} />,
    label: "Email Us",
    value: "info@backyardstudioofficial.com",
    href: "mailto:info@backyardstudioofficial.com",
  },
  {
    icon: <MapPin size={18} />,
    label: "Studio Base",
    value: "Dubai, United Arab Emirates",
    href: null,
  },
];

type LeadForm = {
  name: string; email: string; phone: string;
  service: string; budget: string; message: string;
};

/**
 * Turn whatever the visitor already typed into a one-click mailto and WhatsApp message.
 * Used only when the POST to /api/contact fails — previously that path lost the enquiry
 * completely, which is the worst possible outcome: the visitor believes they contacted us.
 */
function buildRecoveryLinks(f: LeadForm) {
  const lines = [
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    f.phone ? `Phone: ${f.phone}` : "",
    f.service ? `Service: ${f.service}` : "",
    f.budget ? `Budget: ${f.budget}` : "",
    "",
    f.message || "(no additional details)",
  ].filter(Boolean).join("\n");

  const subject = `Project brief — ${f.name}${f.service ? ` (${f.service})` : ""}`;
  return {
    mailto: `mailto:info@backyardstudioofficial.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`,
    whatsapp: `https://wa.me/971585882685?text=${encodeURIComponent(`Hi Backyard Studio, here's my brief:\n\n${lines}`)}`,
  };
}

const inputBase =
  "w-full bg-transparent border-b py-4 text-sm placeholder-[#8e8e8e] focus:outline-none transition-colors duration-300 focus:border-current";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const started = useRef(false);
  const markStarted = () => {
    if (started.current || !window.gtag) return;
    started.current = true;
    window.gtag("event", "lead_form_started", { form_name: "website_contact_form", page_path: window.location.pathname });
  };
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [recoveryLinks, setRecoveryLinks] = useState<{ mailto: string; whatsapp: string } | null>(null);
  const [form, setForm] = useState<LeadForm>({
    name: "", email: "", phone: "", service: "", budget: "", message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError("");

    window.gtag?.("event", "lead_submit_attempt", {
      form_name: "website_contact_form",
      page_path: window.location.pathname,
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Lead submission failed");
      const receipt = await response.json();
      if (receipt?.success !== true) throw new Error("Lead receipt missing");

      window.gtag?.("event", "lead_form_received", {
        form_name: "website_contact_form",
        page_path: window.location.pathname,
      });
      window.gtag?.("event", "generate_lead", {
        lead_source: "website_contact_form",
        service: form.service || "not_selected",
        budget_range: form.budget || "not_selected",
        page_path: window.location.pathname,
      });
      setSubmitted(true);
    } catch {
      window.gtag?.("event", "lead_submit_error", {
        form_name: "website_contact_form",
        page_path: window.location.pathname,
      });
      // Failing the POST used to lose the enquiry outright — the visitor had retyped
      // everything into WhatsApp or give up. Build a pre-filled mailto and a pre-filled
      // WhatsApp message from what they already typed so a backend outage costs a click,
      // not the lead.
      setRecoveryLinks(buildRecoveryLinks(form));
      setSubmitError(
        "We couldn't send your brief automatically. Your details are saved below — send them in one click and we'll reply within 2 hours.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden section-pad"
      style={{ background: "var(--black-2)" }}
    >
      {/* Atmospheric background glow */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(212,160,23,0.04) 0%, transparent 70%)",
          transform: "translate(30%, 30%)",
        }}
      />

      <div className="container-xl relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <p
            className="text-xs tracking-[0.5em] uppercase mb-6 font-medium"
            style={{ color: "var(--gold)" }}
          >
            ✦ Work With Us
          </p>
          <h2
            className="font-display leading-none"
            style={{ fontSize: "clamp(3.5rem,10vw,9rem)", color: "var(--cream)" }}
          >
            <span className="block mb-4">LET&apos;S CREATE</span>
            <span className="block gold-text">SOMETHING EPIC</span>
          </h2>
          <p
            className="mt-8 max-w-xl mx-auto text-base leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            Drop us a brief and our production team responds within 2 hours —
            because great projects start fast.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-20">
          {/* Left — Info */}
          <div>
            {/* Contact details */}
            <div className="space-y-10 mb-16">
              {INFO.map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-5 group">
                  <div
                    className="w-11 h-11 flex items-center justify-center shrink-0 border transition-colors duration-300 group-hover:border-current"
                    style={{ borderColor: "var(--border)", color: "var(--gold)" }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.35em] uppercase mb-1" style={{ color: "var(--muted)" }}>
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="font-semibold text-base transition-colors duration-300 hover:text-current"
                        style={{ color: "var(--cream)" }}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold text-base" style={{ color: "var(--cream)" }}>{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* UAE cities */}
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase mb-5" style={{ color: "var(--muted)" }}>
                We Shoot Across All UAE Emirates
              </p>
              <div className="flex flex-wrap gap-2">
                {["Dubai","Abu Dhabi","Sharjah","Ajman","RAK","Fujairah","UAQ"].map((c) => (
                  <span
                    key={c}
                    className="text-xs px-4 py-2 border font-medium transition-colors duration-300 hover:border-current"
                    style={{ borderColor: "var(--border)", color: "var(--silver)" }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/971585882685?text=Hi%20Backyard%20Studio%2C%20I%27m%20interested%20in%20your%20services"
              target="_blank" rel="noreferrer"
              className="group mt-12 inline-flex items-center gap-3 btn-gold px-8 py-4 font-display tracking-[0.15em] text-sm"
              style={{ background: "var(--gold)", color: "var(--black)" }}
            >
              WHATSAPP US NOW
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Right — Form */}
          <div>
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center text-center p-16 h-full border"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="w-20 h-20 flex items-center justify-center mb-8 border"
                  style={{ borderColor: "var(--gold)", color: "var(--gold)" }}
                >
                  <CheckCircle size={36} />
                </div>
                <h3 className="font-display text-4xl mb-4" style={{ color: "var(--cream)" }}>
                  BRIEF RECEIVED!
                </h3>
                <p style={{ color: "var(--muted)" }}>
                  Our production team will contact you within 2 hours. Check your WhatsApp!
                </p>
              </div>
            ) : (
              <form onChange={markStarted} onSubmit={handleSubmit} className="space-y-0">
                {/* Name + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                  <div className="border-b" style={{ borderColor: "var(--border)" }}>
                    <input
                      name="name" type="text" autoComplete="name" aria-label="Full Name" value={form.name} onChange={handleChange}
                      required placeholder="Full Name *"
                      className={inputBase}
                      style={{ borderColor: "var(--border)", color: "var(--cream)" }}
                    />
                  </div>
                  <div className="border-b" style={{ borderColor: "var(--border)" }}>
                    <input
                      name="email" type="email" autoComplete="email" aria-label="Email Address" value={form.email} onChange={handleChange}
                      required placeholder="Email Address *"
                      className={inputBase}
                      style={{ borderColor: "var(--border)", color: "var(--cream)" }}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="border-b" style={{ borderColor: "var(--border)" }}>
                  <input
                    name="phone" type="tel" autoComplete="tel" aria-label="Phone or WhatsApp Number" value={form.phone} onChange={handleChange}
                    placeholder="+971 58 588 2685"
                    className={inputBase}
                    style={{ borderColor: "var(--border)", color: "var(--cream)" }}
                  />
                </div>

                {/* Service + Budget row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                  <div className="border-b" style={{ borderColor: "var(--border)" }}>
                    <select
                      name="service" value={form.service} onChange={handleChange}
                      aria-label="Select service type"
                      className={inputBase + " appearance-none cursor-pointer"}
                      style={{ borderColor: "var(--border)", color: form.service ? "var(--cream)" : "var(--muted)" }}
                    >
                      <option value="">Select Service</option>
                      {SERVICES_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="border-b" style={{ borderColor: "var(--border)" }}>
                    <select
                      name="budget" value={form.budget} onChange={handleChange}
                      aria-label="Select budget range"
                      className={inputBase + " appearance-none cursor-pointer"}
                      style={{ borderColor: "var(--border)", color: form.budget ? "var(--cream)" : "var(--muted)" }}
                    >
                      <option value="">Budget Range</option>
                      {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="border-b" style={{ borderColor: "var(--border)" }}>
                  <textarea
                    name="message" aria-label="Project brief and details" value={form.message} onChange={handleChange} rows={5}
                    placeholder="Tell us about your project, event, or idea..."
                    className={inputBase + " resize-none"}
                    style={{ borderColor: "var(--border)", color: "var(--cream)" }}
                  />
                </div>

                {/* Submit */}
                <div className="pt-10">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold group w-full justify-center flex items-center gap-3 py-5 font-display tracking-[0.2em] text-sm transition-all duration-300"
                    style={{ background: "var(--gold)", color: "var(--black)" }}
                  >
                    {loading ? (
                      "SENDING YOUR BRIEF..."
                    ) : (
                      <>
                        SEND YOUR BRIEF
                        <Send size={15} className="transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs mt-4" style={{ color: "var(--muted)" }}>
                    We respond within 2 hours · Your info is kept confidential
                  </p>
                  {submitError && (
                    <div role="alert" className="mt-4 p-5" style={{ background: "#1a1a1a", border: "1px solid rgba(248,113,113,0.35)" }}>
                      <p className="text-sm mb-4" style={{ color: "#f87171" }}>{submitError}</p>
                      {recoveryLinks && (
                        <div className="flex flex-col sm:flex-row gap-3">
                          <a
                            href={recoveryLinks.whatsapp}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 text-center py-3 px-4 text-xs font-semibold tracking-[0.15em] uppercase"
                            style={{ background: "#25d366", color: "#fff" }}
                          >
                            Send via WhatsApp
                          </a>
                          <a
                            href={recoveryLinks.mailto}
                            className="flex-1 text-center py-3 px-4 text-xs font-semibold tracking-[0.15em] uppercase"
                            style={{ background: "transparent", border: "1px solid var(--gold)", color: "var(--gold)" }}
                          >
                            Send via Email
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
