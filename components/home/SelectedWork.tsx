import Link from "next/link";
import WorkGrid from "@/components/shared/WorkGrid";
import { HOME_WORK } from "@/lib/work";
import { CLIENT_NAMES } from "@/lib/clients";

export default function SelectedWork() {
  return (
    <section id="work" className="section-pad" style={{ background: "var(--black-2)" }}>
      <div className="container-xl">
        <div className="mb-10 grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="h-section">Films you can press play on</h2>
          <p className="lead">
            Everything here is our own published footage. For examples closer to your project, <Link href="/contact" className="underline underline-offset-4" style={{ color: "var(--gold-light)" }}>ask us</Link> and we will send what the client allows us to share.
          </p>
        </div>
        <WorkGrid items={HOME_WORK} />
        <Link href="/portfolio" className="btn-outline mt-8"><span>See all films</span></Link>
        <div className="mt-12">
          <h3 className="text-base font-semibold text-cream mb-3">Brands our team has produced work for</h3>
          <p className="text-base leading-loose text-silver">{CLIENT_NAMES.join(", ")}.</p>
        </div>
      </div>
    </section>
  );
}
