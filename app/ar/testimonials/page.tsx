import type { Metadata } from "next";
import { LocalizedDepth } from "@/components/shared/LocalizedSections";
import { LocalizedReviews, LocalizedWork } from "@/components/home/LocalizedBlocks";

export const metadata: Metadata = {
  title: "آراء العملاء | إنتاج فيديو وتصوير في دبي",
  description: "آراء عملاء باكيارد ستوديو على Google: تقييم 5.0 من 8 تقييمات. اقرأ المقتطفات وشاهد أفلامنا المنشورة.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ar/testimonials",
    languages: {
      "en": "https://www.backyardstudioofficial.com/testimonials",
      "ar": "https://www.backyardstudioofficial.com/ar/testimonials",
      "ru": "https://www.backyardstudioofficial.com/ru/testimonials",
      "zh": "https://www.backyardstudioofficial.com/zh/testimonials",
      "x-default": "https://www.backyardstudioofficial.com/testimonials",
    },
  },
  openGraph: {
    title: "آراء العملاء | باكيارد ستوديو أوفيشيال دبي",
    description: "آراء عملاء باكيارد ستوديو على Google: تقييم 5.0 من 8 تقييمات. اقرأ المقتطفات وشاهد أفلامنا المنشورة.",
    url: "https://www.backyardstudioofficial.com/ar/testimonials",
    locale: "ar_AE",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "آراء عملاء باكيارد ستوديو أوفيشيال" }],
  },
};

export default function ArTestimonialsPage() {
  return (
    <>
      <LocalizedReviews locale="ar" as="h1" />
      <LocalizedWork locale="ar" />
      <LocalizedDepth locale="ar" page="testimonials" />
    </>
  );
}
