import type { Metadata } from "next";
import { LocalizedDepth } from "@/components/shared/LocalizedSections";
import { LocalizedReviews, LocalizedWork } from "@/components/home/LocalizedBlocks";

export const metadata: Metadata = {
  title: "Отзывы клиентов | Видеопродакшн в Дубае",
  description: "Отзывы о Backyard Studio в Google: оценка 5.0 на основе 8 отзывов. Читайте фрагменты и смотрите наши опубликованные фильмы.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ru/testimonials",
    languages: {
      "en": "https://www.backyardstudioofficial.com/testimonials",
      "ar": "https://www.backyardstudioofficial.com/ar/testimonials",
      "ru": "https://www.backyardstudioofficial.com/ru/testimonials",
      "zh": "https://www.backyardstudioofficial.com/zh/testimonials",
      "x-default": "https://www.backyardstudioofficial.com/testimonials",
    },
  },
  openGraph: {
    title: "Отзывы клиентов | Backyard Studio Official Дубай",
    description: "Отзывы о Backyard Studio в Google: оценка 5.0 на основе 8 отзывов. Читайте фрагменты и смотрите наши опубликованные фильмы.",
    url: "https://www.backyardstudioofficial.com/ru/testimonials",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Отзывы клиентов — Backyard Studio Official" }],
  },
};

export default function RuTestimonialsPage() {
  return (
    <>
      <LocalizedReviews locale="ru" as="h1" />
      <LocalizedWork locale="ru" />
      <LocalizedDepth locale="ru" page="testimonials" />
    </>
  );
}
