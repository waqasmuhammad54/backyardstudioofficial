import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedServicePage, { localizedServiceMetadata, localizedServiceSlugs } from "@/components/services/LocalizedServicePage";

// Unknown slugs return a real 404 instead of a generic page.
export const dynamicParams = false;

export function generateStaticParams() {
  return localizedServiceSlugs("ar").map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (!localizedServiceSlugs("ar").includes(params.slug)) notFound();
  return localizedServiceMetadata("ar", params.slug);
}

export default function ArServicePage({ params }: { params: { slug: string } }) {
  if (!localizedServiceSlugs("ar").includes(params.slug)) notFound();
  return <LocalizedServicePage locale="ar" slug={params.slug} />;
}
