import type { Metadata } from "next";
import { LocalizedDepth } from "@/components/shared/LocalizedSections";
import NextLinks from "@/components/shared/NextLinks";
import { LocalizedWork } from "@/components/home/LocalizedBlocks";
import { alternatesFor } from "@/lib/hreflang";
import { workSchema } from "@/lib/work";
import { formatProjectsDeliveredPhrase } from "@/lib/brandStats";

const portfolioSchema = workSchema({
  name: "Backyard Studio Official — Портфолио",
  description: `Портфолио Backyard Studio — корпоративное видео, свадебная съёмка, недвижимость и контент для соцсетей в Дубае и ОАЭ. ${formatProjectsDeliveredPhrase("ru")}.`,
  url: "https://www.backyardstudioofficial.com/ru/portfolio",
  inLanguage: "ru",
});

export const metadata: Metadata = {
  title: "Портфолио | Видеосъёмка и фото в Дубае",
  description: "Портфолио Backyard Studio — корпоративное видео, свадебная съёмка, недвижимость, отели, авто и контент для соцсетей в Дубае и ОАЭ.",
  alternates: alternatesFor("/portfolio", "ru"),
};

export default function RuPortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />

      <section style={{ background: "#111", padding: "5rem 2rem 3rem", textAlign: "center" }}>
        <div style={{ fontFamily: "Inter, sans-serif", color: "rgba(212,175,55,0.7)", fontSize: "0.85rem", marginBottom: "1rem", letterSpacing: "0.1em" }}>НАШИ РАБОТЫ</div>
        <h1 style={{ fontFamily: "Inter, sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, color: "var(--cream)", marginBottom: "1rem" }}>Портфолио</h1>
        <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(245,240,225,0.6)", maxWidth: "550px", margin: "0 auto", lineHeight: 1.8 }}>
          От корпоративных фильмов до свадебной съёмки — более 2,400 реализованных проектов по всем эмиратам ОАЭ.
        </p>
      </section>

      <LocalizedWork locale="ru" heading={false} />
      <LocalizedDepth locale="ru" page="portfolio" />

      <section style={{ padding: "0 2rem 4rem", background: "#111" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ background: "rgba(212,175,55,0.04)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: "6px", padding: "2.5rem", textAlign: "center" }}>
            <h2 style={{ fontFamily: "Inter, sans-serif", color: "var(--cream)", fontWeight: 700, fontSize: "1.4rem", marginBottom: "1rem" }}>Готовы обсудить ваш проект?</h2>
            <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(245,240,225,0.6)", marginBottom: "1.5rem", lineHeight: 1.8 }}>Бесплатная оценка проекта — за 2 часа. Свяжитесь с нами сейчас.</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/ru/contact" style={{ display: "inline-block", background: "var(--gold)", color: "#000", padding: "0.85rem 2rem", fontFamily: "Inter, sans-serif", fontWeight: 700, borderRadius: "2px", textDecoration: "none" }}>Связаться с нами</a>
              <a href="/portfolio" style={{ display: "inline-block", border: "1px solid var(--gold)", color: "var(--gold)", padding: "0.85rem 2rem", fontFamily: "Inter, sans-serif", fontWeight: 700, borderRadius: "2px", textDecoration: "none" }}>Полное портфолио</a>
            </div>
          </div>
        </div>
      </section>
      <NextLinks heading="Что посмотреть дальше" links={[{"label": "О студии", "href": "/ru/about"}, {"label": "Цены и пакеты", "href": "/ru/pricing"}, {"label": "Отзывы клиентов", "href": "/ru/testimonials"}, {"label": "Работа во всех эмиратах", "href": "/ru/locations"}, {"label": "Все услуги", "href": "/ru/services"}, {"label": "Блог", "href": "/ru/blog"}, {"label": "Получить расчёт", "href": "/ru/contact"}]} />
    </>
  );
}
