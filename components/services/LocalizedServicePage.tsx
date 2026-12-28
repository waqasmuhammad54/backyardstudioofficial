import type { Metadata } from "next";
import Image from "next/image";
import FaqList from "@/components/shared/FaqList";
import WorkGrid from "@/components/shared/WorkGrid";
import { localizeWork } from "@/components/home/LocalizedBlocks";
import { POST_TITLES } from "@/content/postTitles";
import { RELATED_POSTS, RELATED_SERVICES, SERVICE_COPY, SERVICE_FORMS } from "@/content/services";
import { alternatesFor, BASE_URL, type Locale } from "@/lib/hreflang";
import { ENTRY_PRICES } from "@/lib/prices";
import { breadcrumbSchema, faqSchema, servicePageSchema } from "@/lib/structuredData";
import { waLink } from "@/lib/whatsapp";
import { SERVICE_WORK } from "@/lib/work";

/**
 * One template for all translated service pages. The words live in
 * content/services; this file only lays them out, so a design change reaches
 * the 78 Arabic, Russian and Chinese pages at once.
 */
const UI = {
  ar: {
    home: "الرئيسية", services: "الخدمات", from: "يبدأ من", currency: (n: string) => `${n} درهم`, vat: "غير شامل ضريبة القيمة المضافة",
    quote: "اطلب عرض سعر", whatsapp: "تحدث معنا على واتساب", hello: (t: string) => `مرحباً، أريد عرض سعر لخدمة: ${t}`,
    reply: "نحرص على الرد خلال ساعتين.", included: "ماذا يشمل السعر", prep: "كيف تستعد للتصوير", where: "أين نصوّر في دبي والإمارات",
    forms: "أنواع التصوير التي ننفذها", work: "من أعمالنا", faq: "أسئلة شائعة", related: "خدمات قد تحتاجها", read: "اقرأ أيضاً", prices: "قائمة الأسعار الكاملة", areas: "التغطية في الإمارات السبع", portfolio: "جميع الأفلام",
    ogLocale: "ar_AE",
  },
  ru: {
    home: "Главная", services: "Услуги", from: "от", currency: (n: string) => `${n.replace(/,/g, " ")} AED`, vat: "без НДС",
    quote: "Получить расчёт", whatsapp: "Написать в WhatsApp", hello: (t: string) => `Здравствуйте! Нужен расчёт: ${t}`,
    reply: "Стараемся ответить в течение двух часов.", included: "Что входит", prep: "Как подготовиться к съёмке", where: "Где работаем в Дубае и ОАЭ",
    forms: "Что можно заказать", work: "Наши работы", faq: "Частые вопросы", related: "Что ещё может понадобиться", read: "Полезные статьи", prices: "Все цены", areas: "Работа во всех семи эмиратах", portfolio: "Все фильмы",
    ogLocale: "ru_RU",
  },
  zh: {
    home: "首页", services: "服务", from: "起价", currency: (n: string) => `${n} 迪拉姆`, vat: "不含增值税",
    quote: "获取报价", whatsapp: "WhatsApp 咨询", hello: (t: string) => `您好，我想咨询：${t}`,
    reply: "我们力争在两小时内回复。", included: "包含内容", prep: "拍摄前如何准备", where: "在迪拜和阿联酋哪里拍摄",
    forms: "可以拍摄的类型", work: "我们的作品", faq: "常见问题", related: "您可能还需要", read: "延伸阅读", prices: "完整价格表", areas: "覆盖七个酋长国", portfolio: "全部影片",
    ogLocale: "zh_CN",
  },
} as const;

export function localizedServiceSlugs(locale: Locale): string[] {
  return Object.keys(SERVICE_COPY[locale]);
}

export function localizedServiceMetadata(locale: Locale, slug: string): Metadata {
  const copy = SERVICE_COPY[locale][slug];
  const title = `${copy.mt} | Backyard Studio`;
  return {
    title: { absolute: title },
    description: copy.md,
    alternates: alternatesFor(`/services/${slug}`, locale),
    openGraph: {
      title,
      description: copy.md,
      url: `${BASE_URL}/${locale}/services/${slug}`,
      locale: UI[locale].ogLocale,
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
  };
}

export default function LocalizedServicePage({ locale, slug }: { locale: Locale; slug: string }) {
  const copy = SERVICE_COPY[locale][slug];
  const ui = UI[locale];
  const base = `/${locale}`;
  const url = `${BASE_URL}${base}/services/${slug}`;
  const entry = ENTRY_PRICES[slug];
  const films = SERVICE_WORK[slug] ? localizeWork(SERVICE_WORK[slug], locale) : [];
  const posts = RELATED_POSTS[locale][slug] ?? [];
  const faqs = copy.faq.map(([question, answer]) => ({ question, answer }));

  const schema = [
    { ...servicePageSchema({ name: copy.t, description: copy.md, url, price: entry ? String(entry.amount) : undefined }), inLanguage: locale === "zh" ? "zh-CN" : locale },
    faqSchema(faqs),
    breadcrumbSchema([
      { name: ui.home, url: `${BASE_URL}${base}` },
      { name: ui.services, url: `${BASE_URL}${base}/services` },
      { name: copy.t, url },
    ]),
  ];

  return (
    <article className="svc">
      {schema.map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}

      <header className="svc__top">
        <Image src={films[0]?.poster ?? "/images/hero/hero-wide-v1.webp"} alt="" fill priority sizes="(max-width: 700px) 60vw, 100vw" quality={40} className="svc__bg" />
        <div className="container-xl">
          <nav aria-label="Breadcrumb" className="svc__crumbs">
            <a href={base}>{ui.home}</a><span aria-hidden="true">/</span>
            <a href={`${base}/services`}>{ui.services}</a><span aria-hidden="true">/</span>
            <span aria-current="page">{copy.t}</span>
          </nav>
          <h1>{copy.t}</h1>
          <p className="svc__answer speakable" data-answer-summary>{copy.a}</p>
          <div className="svc__cta">
            {entry && (
              <p className="svc__price">
                {ui.from} <strong>{ui.currency(entry.amount.toLocaleString("en-US"))}</strong> <span>{ui.vat}</span>
              </p>
            )}
            <a href={`${base}/contact`} className="btn-gold"><span>{ui.quote}</span></a>
            <a href={waLink(ui.hello(copy.t))} className="btn-outline" target="_blank" rel="noreferrer"><span>{ui.whatsapp}</span></a>
          </div>
        </div>
      </header>

      <div className="container-xl svc__body">
        <section>
          <h2>{copy.hh}</h2>
          {copy.how.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
          <h3>{ui.included}</h3>
          <ul className="svc__ticks">{copy.inc.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        <section>
          <h2>{copy.ph}</h2>
          <p>{copy.price}</p>
          <p><a href={`${base}/pricing`}>{ui.prices}</a></p>
          <h3>{ui.prep}</h3>
          <ul className="svc__ticks">{copy.prep.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        <section>
          <h2>{ui.forms}</h2>
          {SERVICE_FORMS[locale][slug].map(([heading, text]) => (
            <div key={heading} className="svc__form">
              <h3>{heading}</h3>
              <p>{text}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>{ui.where}</h2>
          <p>{copy.where}</p>
          <p><a href={`${base}/locations`}>{ui.areas}</a></p>
        </section>

        <section>
          <h2>{ui.faq}</h2>
          <FaqList items={faqs} />
          <p className="svc__reply">{ui.reply}</p>
        </section>
      </div>

      {films.length > 0 && (
        <section className="section-pad" style={{ background: "#111" }}>
          <div className="container-xl">
            <h2 className="svc__h2">{ui.work}</h2>
            <WorkGrid items={films} row playLabel={films[0].play} closeLabel={films[0].close} soundLabel={films[0].sound} />
            <p className="mt-6"><a className="svc__more" href={`${base}/portfolio`}>{ui.portfolio}</a></p>
          </div>
        </section>
      )}

      <nav className="container-xl svc__links" aria-label={ui.related}>
        <div>
          <h2 className="svc__h2">{ui.related}</h2>
          <ul>
            {RELATED_SERVICES[slug].map((item) => (
              <li key={item}><a href={`${base}/services/${item}`}>{SERVICE_COPY[locale][item].t}</a></li>
            ))}
          </ul>
        </div>
        {posts.length > 0 && (
          <div>
            <h2 className="svc__h2">{ui.read}</h2>
            <ul>
              {posts.map((item) => <li key={item}><a href={`${base}/blog/${item}`}>{POST_TITLES[locale][item]}</a></li>)}
            </ul>
          </div>
        )}
      </nav>
    </article>
  );
}
