import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedServicePage, { localizedServiceMetadata, localizedServiceSlugs } from "@/components/services/LocalizedServicePage";

// Unknown slugs return a real 404 instead of a generic page.
export const dynamicParams = false;

export function generateStaticParams() {
  return localizedServiceSlugs("ru").map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (!localizedServiceSlugs("ru").includes(params.slug)) notFound();
  return localizedServiceMetadata("ru", params.slug);
}

export default function RuServicePage({ params }: { params: { slug: string } }) {
  if (!localizedServiceSlugs("ru").includes(params.slug)) notFound();
  return <LocalizedServicePage locale="ru" slug={params.slug} />;
}
