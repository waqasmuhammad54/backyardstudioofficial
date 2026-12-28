import type { Metadata } from "next";
import { LocalizedLocations } from "@/components/shared/LocalizedSections";

export const metadata: Metadata = {
  title: "Съёмка по всем 7 эмиратам ОАЭ",
  description: "Видео и фотосъёмка по всем 7 эмиратам ОАЭ. Дубай, Абу-Даби, Шарджа, Аджман, РАК, Фуджейра и УАК. Без платы за выезд. Расчёт за 2 часа.",
  alternates: {
    canonical: "https://www.backyardstudioofficial.com/ru/locations",
    languages: {
      "en": "https://www.backyardstudioofficial.com/locations",
      "ar": "https://www.backyardstudioofficial.com/ar/locations",
      "ru": "https://www.backyardstudioofficial.com/ru/locations",
      "zh": "https://www.backyardstudioofficial.com/zh/locations",
      "x-default": "https://www.backyardstudioofficial.com/locations",
    },
  },
  openGraph: {
    title: "Видеосъёмка по всем 7 эмиратам ОАЭ | Backyard Studio Official",
    description: "Профессиональная видео и фотосъёмка в Дубае, Абу-Даби, Шардже, Аджмане, РАК, Фуджейре и УАК. Без платы за выезд. Расчёт за 2 часа.",
    url: "https://www.backyardstudioofficial.com/ru/locations",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Видеосъёмка в ОАЭ — Backyard Studio Official" }],
  },
};

const LOCATIONS_FAQS = [
  { q: "Работает ли Backyard Studio во всех 7 эмиратах?", a: "Да. Backyard Studio Official предоставляет профессиональные услуги видео и фотосъёмки по всем 7 эмиратам ОАЭ: Дубай, Абу-Даби, Шарджа, Аджман, Рас-эль-Хайма, Фуджейра и Умм-эль-Кайвайн. Мы можем развернуть съёмочную группу в любом эмирате за 24–48 часов." },
  { q: "Есть ли дополнительная плата за выезд за пределы Дубая?", a: "Backyard Studio Official не взимает плату за выезд на съёмки в пределах ОАЭ. Будь то Дубай, Абу-Даби или Рас-эль-Хайма — транспортные расходы включены в стоимость производства." },
 { q: "Какие виды съёмки доступны по всему ОАЭ?", a: "Мы предлагаем полный спектр производственных услуг по всем эмиратам: видеосъёмка мероприятий, свадебная фотография, DVC (цифровые рекламные ролики), Instagram Reels и TikTok, корпоративные фильмы, аэросъёмка дроном (аэросъёмка), видеоотзывы и рекламная съёмка." },
];

export default function RuLocationsPage() {
  return (
    <LocalizedLocations
      locale="ru"
      title="Фото- и видеосъёмка во всех эмиратах ОАЭ"
      intro="Снимаем во всех семи эмиратах по одинаковым стартовым ценам. База находится в Аль-Барше в Дубае, выезжаем в Абу-Даби, Аль-Айн, Шарджу, Аджман, Рас-эль-Хайму, Фуджейру и Умм-эль-Кайвайн. У каждого эмирата свои места и правила, ниже главное, что нужно знать до съёмки."
      faqs={LOCATIONS_FAQS}
    />
  );
}
