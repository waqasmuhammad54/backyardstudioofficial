import type { Metadata } from "next";
import { LocalizedDepth } from "@/components/shared/LocalizedSections";
import { LocalizedReviews, LocalizedWork } from "@/components/home/LocalizedBlocks";

export const metadata: Metadata = {
  title: "客户评价 | 迪拜客户真实反馈",
  description: "Backyard Studio 在 Google 上的客户评价：5.0 分，共 8 条评价。阅读摘录并观看我们公开发布的影片。",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/zh/testimonials",
    languages: {
      "en": "https://www.backyardstudioofficial.com/testimonials",
      "ar": "https://www.backyardstudioofficial.com/ar/testimonials",
      "ru": "https://www.backyardstudioofficial.com/ru/testimonials",
      "zh": "https://www.backyardstudioofficial.com/zh/testimonials",
      "x-default": "https://www.backyardstudioofficial.com/testimonials",
    },
  },
  openGraph: {
    title: "客户评价 | Backyard Studio Official 迪拜",
    description: "Backyard Studio 在 Google 上的客户评价：5.0 分，共 8 条评价。阅读摘录并观看我们公开发布的影片。",
    url: "https://www.backyardstudioofficial.com/zh/testimonials",
    locale: "zh_AE",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "客户评价 — Backyard Studio Official" }],
  },
};

export default function ZhTestimonialsPage() {
  return (
    <>
      <LocalizedReviews locale="zh" as="h1" />
      <LocalizedWork locale="zh" />
      <LocalizedDepth locale="zh" page="testimonials" />
    </>
  );
}
