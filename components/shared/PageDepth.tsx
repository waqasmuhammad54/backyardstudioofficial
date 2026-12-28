import Link from "next/link";
import { EN_DEPTH } from "@/content/enPages";

/** Plain sections with links, for index pages that were only a list of cards. */
export default function PageDepth({ page }: { page: keyof typeof EN_DEPTH }) {
  return (
    <div className="svc container-xl">
      <div className="svc__body">
        {EN_DEPTH[page].map(({ heading, text, links }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {text.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
            {links && <ul className="svc__ticks loc__links">{links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>}
          </section>
        ))}
      </div>
    </div>
  );
}
