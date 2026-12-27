"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

const COPY = {
  en: { call: "Call", whatsapp: "WhatsApp", quote: "Get a quote", href: "/contact", message: "Hi Backyard Studio, I'd like a quote. I was looking at" },
  ar: { call: "اتصال", whatsapp: "واتساب", quote: "اطلب عرض سعر", href: "/ar/contact", message: "مرحباً باكيارد ستوديو، أرغب في عرض سعر. كنت أتصفح" },
  ru: { call: "Звонок", whatsapp: "WhatsApp", quote: "Получить цену", href: "/ru/contact", message: "Здравствуйте, Backyard Studio! Хочу узнать стоимость. Смотрю страницу" },
  zh: { call: "电话", whatsapp: "WhatsApp", quote: "获取报价", href: "/zh/contact", message: "您好 Backyard Studio，我想咨询报价。我正在看" },
} as const;

/**
 * Fixed contact bar for phones and tablets. Most enquiries arrive by WhatsApp,
 * so it stays one thumb-tap away on every page. The message carries the page
 * the visitor was on, which tells the studio what they want before they type.
 * Taps are recorded by ContactIntentTracker, which listens for every wa.me and
 * tel: link, so no handler is needed here.
 */
export default function MobileActionBar({ locale = "en" }: { locale?: keyof typeof COPY }) {
  const pathname = usePathname();
  const t = COPY[locale];
  // The form is already on screen there; a bar over it only covers the fields.
  if (pathname === t.href) return null;

  return (
    <div className="action-bar lg:hidden" role="region" aria-label={t.quote}>
      <a href="tel:+971585882685" className="action-bar__call">
        <Phone size={18} aria-hidden="true" />
        <span>{t.call}</span>
      </a>
      <a
        href={waLink(`${t.message} ${pathname}`)}
        target="_blank"
        rel="noreferrer"
        className="action-bar__wa"
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>{t.whatsapp}</span>
      </a>
      <Link href={t.href} className="action-bar__quote">
        {t.quote}
      </Link>
    </div>
  );
}
