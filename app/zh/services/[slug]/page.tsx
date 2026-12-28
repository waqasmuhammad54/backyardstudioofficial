import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedServicePage, { localizedServiceMetadata, localizedServiceSlugs } from "@/components/services/LocalizedServicePage";

// Unknown slugs return a real 404 instead of a generic page.
export const dynamicParams = false;

export function generateStaticParams() {
  return localizedServiceSlugs("zh").map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (!localizedServiceSlugs("zh").includes(params.slug)) notFound();
  return localizedServiceMetadata("zh", params.slug);
}

export default function ZhServicePage({ params }: { params: { slug: string } }) {
  if (!localizedServiceSlugs("zh").includes(params.slug)) notFound();
  return <LocalizedServicePage locale="zh" slug={params.slug} />;
}
