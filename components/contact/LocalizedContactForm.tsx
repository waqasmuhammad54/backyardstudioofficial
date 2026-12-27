"use client";

import { useState } from "react";
import { leadOrigin } from "@/lib/contactForm";
import { waLink } from "@/lib/whatsapp";

type Locale = "ar" | "ru" | "zh";

const COPY = {
  ar: {
    font: "Cairo, sans-serif",
    fields: { name: "الاسم الكامل", email: "البريد الإلكتروني", phone: "رقم الهاتف / واتساب", service: "نوع الخدمة", message: "تفاصيل المشروع" },
    placeholders: { name: "اسمك الكامل", email: "بريدك الإلكتروني", phone: "+971 5X XXX XXXX", message: "أخبرنا عن مشروعك — التاريخ، الموقع، المخرجات المطلوبة..." },
    choose: "اختر الخدمة",
    services: ["تصوير الأعراس", "تصوير الفعاليات", "محتوى السوشيال ميديا", "ريلز", "إعلانات DVC", "أفلام مؤسسية", "تصوير جوي", "تصوير المنتجات", "تصوير العقارات", "خدمات أخرى"],
    either: "أضف رقم هاتف أو بريداً إلكترونياً لنتمكن من الرد. أحدهما يكفي.", whatsapp: "أرسل عبر واتساب", submit: "إرسال الموجز", sending: "جارٍ الإرسال...", success: "شكراً — تم استلام موجزك وسيتواصل معك فريقنا قريباً.", error: "تعذر إرسال الموجز. حاول مرة أخرى أو تواصل معنا عبر واتساب.",
  },
  ru: {
    font: "Inter, sans-serif",
    fields: { name: "Полное имя", email: "Электронная почта", phone: "Телефон / WhatsApp", service: "Тип услуги", message: "Детали проекта" },
    placeholders: { name: "Ваше полное имя", email: "Ваш email", phone: "+971 5X XXX XXXX", message: "Расскажите о проекте — дата, локация, желаемые материалы..." },
    choose: "Выберите услугу",
    services: ["Свадебная съёмка", "Съёмка мероприятий", "Контент для соцсетей", "Reels / TikTok", "DVC реклама", "Корпоративные фильмы", "Аэросъёмка", "Съёмка продуктов", "Съёмка недвижимости", "Другое"],
    either: "Укажите телефон или email, чтобы мы могли ответить. Достаточно одного.", whatsapp: "Отправить в WhatsApp", submit: "Отправить бриф", sending: "Отправка...", success: "Спасибо — бриф получен. Наша команда скоро свяжется с вами.", error: "Не удалось отправить бриф. Попробуйте ещё раз или напишите нам в WhatsApp.",
  },
  zh: {
    font: "'Noto Sans SC', sans-serif",
    fields: { name: "姓名", email: "电子邮箱", phone: "电话 / WhatsApp", service: "服务类型", message: "项目详情" },
    placeholders: { name: "您的姓名", email: "您的邮箱地址", phone: "+971 5X XXX XXXX", message: "告诉我们您的项目——日期、地点、所需交付物..." },
    choose: "选择服务",
    services: ["婚礼摄影", "活动摄影", "社交媒体内容", "Reels / TikTok", "DVC广告", "企业影片", "无人机航拍", "产品摄影", "房产摄影", "其他服务"],
    either: "请填写电话或邮箱，方便我们回复，填一项即可。", whatsapp: "通过 WhatsApp 发送", submit: "提交简报", sending: "正在提交...", success: "谢谢——我们已收到您的项目简报，团队将尽快与您联系。", error: "提交失败。请重试或通过 WhatsApp 联系我们。",
  },
} as const;

const FIELD_STYLE = {
  width: "100%", background: "#111", border: "1px solid #4a4a4a", color: "var(--cream)",
  padding: "0.75rem 1rem", fontSize: "1rem", minHeight: "50px", borderRadius: "2px", boxSizing: "border-box",
} as const;

export default function LocalizedContactForm({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "", company_website: "" });
  const [missing, setMissing] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");

  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.email.trim() && form.phone.replace(/\D/g, "").length < 7) {
      setMissing(true);
      return;
    }
    setMissing(false);
    setState("sending");
    window.gtag?.("event", "lead_submit_attempt", {
      form_name: `website_contact_form_${locale}`,
      page_path: window.location.pathname,
    });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, budget: "", page: window.location.pathname, origin: leadOrigin() }),
      });
      if (!response.ok) throw new Error("Lead submission failed");

      const result = await response.json().catch(() => ({}));
      if (result.counted !== false) {
        window.gtag?.("event", "generate_lead", {
          lead_source: `website_contact_form_${locale}`,
          service: form.service || "not_selected",
          page_path: window.location.pathname,
        });
      }
      setState("success");
    } catch {
      window.gtag?.("event", "lead_submit_error", {
        form_name: `website_contact_form_${locale}`,
        page_path: window.location.pathname,
      });
      setState("error");
    }
  };

  if (state === "success") {
    return <p role="status" style={{ color: "#4ade80", lineHeight: 1.8, fontFamily: copy.font }}>{copy.success}</p>;
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {(["name", "phone", "email"] as const).map((field) => (
        <div key={field}>
          <label htmlFor={`${locale}-${field}`} style={{ display: "block", fontFamily: copy.font, color: "var(--cream)", fontSize: "0.9rem", marginBottom: "0.4rem" }}>{copy.fields[field]}</label>
          <input id={`${locale}-${field}`} name={field} type={field === "email" ? "email" : field === "phone" ? "tel" : "text"} required={field === "name"} value={form[field]} onChange={(e) => update(field, e.target.value)} placeholder={copy.placeholders[field]} style={{ ...FIELD_STYLE, fontFamily: copy.font }} />
        </div>
      ))}
      <div>
        <label htmlFor={`${locale}-service`} style={{ display: "block", fontFamily: copy.font, color: "var(--cream)", fontSize: "0.9rem", marginBottom: "0.4rem" }}>{copy.fields.service}</label>
        <select id={`${locale}-service`} name="service" value={form.service} onChange={(e) => update("service", e.target.value)} style={{ ...FIELD_STYLE, fontFamily: copy.font }}>
          <option value="">{copy.choose}</option>
          {copy.services.map((service) => <option key={service} value={service}>{service}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor={`${locale}-message`} style={{ display: "block", fontFamily: copy.font, color: "var(--cream)", fontSize: "0.9rem", marginBottom: "0.4rem" }}>{copy.fields.message}</label>
        <textarea id={`${locale}-message`} name="message" rows={5} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder={copy.placeholders.message} style={{ ...FIELD_STYLE, fontFamily: copy.font, resize: "vertical" }} />
      </div>
      <div className="trap" aria-hidden="true">
        <label>Leave this empty<input name="company_website" type="text" tabIndex={-1} autoComplete="off" value={form.company_website} onChange={(e) => update("company_website", e.target.value)} /></label>
      </div>
      <p role={missing ? "alert" : undefined} style={{ margin: 0, fontFamily: copy.font, fontSize: "0.9rem", lineHeight: 1.6, color: missing ? "#fca5a5" : "#a8a8a8" }}>{copy.either}</p>
      <button type="submit" disabled={state === "sending"} style={{ background: "var(--gold)", color: "#000", padding: "0.9rem 2rem", fontFamily: copy.font, fontWeight: 700, fontSize: "0.9rem", border: "none", borderRadius: "2px", cursor: state === "sending" ? "wait" : "pointer", opacity: state === "sending" ? 0.7 : 1 }}>
        {state === "sending" ? copy.sending : copy.submit}
      </button>
      {state === "error" && (
        <div role="alert" style={{ fontFamily: copy.font }}>
          <p style={{ color: "#fca5a5", margin: "0 0 0.75rem", lineHeight: 1.6 }}>{copy.error}</p>
          <a href={waLink([form.name, form.phone, form.email, form.service, form.message].filter(Boolean).join("\n"))} target="_blank" rel="noreferrer" className="btn-outline"><span>{copy.whatsapp}</span></a>
        </div>
      )}
    </form>
  );
}
