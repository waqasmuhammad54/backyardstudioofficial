import Link from "next/link";

/** A short row of related pages. Used where a page would otherwise be a dead end. */
export default function NextLinks({ heading, links }: { heading: string; links: { label: string; href: string }[] }) {
  if (links.length === 0) return null;
  return (
    <nav aria-label={heading} className="next-links">
      <div className="container-xl">
        <h2>{heading}</h2>
        <ul>{links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
      </div>
    </nav>
  );
}
