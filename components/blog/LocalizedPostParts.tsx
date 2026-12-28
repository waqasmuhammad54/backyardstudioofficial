import Image from "next/image";
import FaqList from "@/components/shared/FaqList";
import { POST_EXTRAS } from "@/content/postExtras";
import { PACKAGE_AMOUNTS, PACKAGE_TEXT, packagesFor } from "@/content/postExtras/prices";
import { POST_TITLES } from "@/content/postTitles";
import { SERVICE_COPY } from "@/content/services";
import type { Locale } from "@/lib/hreflang";
import { faqSchema } from "@/lib/structuredData";

/** Blocks shared by every Arabic, Russian and Chinese article. */
const UI = {
  ar: { prices: "الأسعار المنشورة", from: "من", currency: (n: string) => `${n} درهم`, note: "الأسعار دون ضريبة القيمة المضافة. التفاصيل الكاملة في", pricing: "صفحة الأسعار", faq: "أسئلة شائعة", next: "صفحات مفيدة", areas: "التغطية في الإمارات السبع", contact: "اطلب عرض سعر" },
  ru: { prices: "Наши цены", from: "от", currency: (n: string) => `${n.replace(/,/g, " ")} AED`, note: "Цены без НДС. Полный состав пакетов на", pricing: "странице цен", faq: "Частые вопросы", next: "Что посмотреть дальше", areas: "Работа во всех эмиратах", contact: "Получить расчёт" },
  zh: { prices: "公开价格", from: "", currency: (n: string) => `${n} 迪拉姆起`, note: "价格不含增值税。完整套餐请看", pricing: "价格页", faq: "常见问题", next: "相关页面", areas: "七个酋长国服务范围", contact: "获取报价" },
} as const;

type Props = { locale: Locale; slug: string };

/** Opening picture, taken from the studio's own films. */
export function PostHero({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="post-hero">
      <Image src={src} alt={alt} fill priority sizes="(max-width: 900px) 100vw, 860px" quality={65} />
    </div>
  );
}

export function PostPrices({ locale, slug }: Props) {
  const ui = UI[locale];
  return (
    <div className="post-prices">
      <ul>
        {packagesFor(slug).map((key) => {
          const [name, detail] = PACKAGE_TEXT[locale][key];
          return (
            <li key={key}>
              <span><strong>{name}</strong><small>{detail}</small></span>
              <b>{ui.from} {ui.currency(PACKAGE_AMOUNTS[key].toLocaleString("en-US"))}</b>
            </li>
          );
        })}
      </ul>
      <p>{ui.note} <a href={`/${locale}/pricing`}>{ui.pricing}</a>{locale === "zh" ? "。" : "."}</p>
    </div>
  );
}

/** Two extra sections, questions with FAQ schema, and links to what comes next. */
export function PostExtras({ locale, slug, kept = [], prices = false }: Props & { kept?: { q: string; a: string }[]; prices?: boolean }) {
  const ui = UI[locale];
  const extra = POST_EXTRAS[locale][slug];
  const faqs = [
    ...extra.q.map(([question, answer]) => ({ question, answer })),
    ...kept.map(({ q, a }) => ({ question: q, answer: a })),
  ];
  return (
    <div className="post-extra">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      {extra.s.map(([heading, text]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
      {prices && (
        <section>
          <h2>{ui.prices}</h2>
          <PostPrices locale={locale} slug={slug} />
        </section>
      )}
      <section>
        <h2>{ui.faq}</h2>
        <FaqList items={faqs} />
      </section>
      <nav aria-label={ui.next}>
        <h2>{ui.next}</h2>
        <ul>
          {extra.svc.map((item) => <li key={item}><a href={`/${locale}/services/${item}`}>{SERVICE_COPY[locale][item].t}</a></li>)}
          {extra.more.map((item) => <li key={item}><a href={`/${locale}/blog/${item}`}>{POST_TITLES[locale][item]}</a></li>)}
          <li><a href={`/${locale}/locations`}>{ui.areas}</a></li>
          <li><a href={`/${locale}/contact`}>{ui.contact}</a></li>
        </ul>
      </nav>
    </div>
  );
}
