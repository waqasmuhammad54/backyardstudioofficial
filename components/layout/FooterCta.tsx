"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

/** Closing call to action. Left out where the page already ends in the enquiry form. */
export default function FooterCta() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/contact") return null;

  return (
    <div className="border-b" style={{ borderColor: "var(--border)" }}>
      <div className="container-xl flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <h2 className="h-section">Start your project</h2>
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn-gold"><span>Get a quote</span><ArrowUpRight size={14} aria-hidden="true" /></Link>
          <a href={waLink("Hi Backyard Studio, I would like a quote.")} target="_blank" rel="noreferrer" className="btn-outline"><span>Ask on WhatsApp</span></a>
        </div>
      </div>
    </div>
  );
}
