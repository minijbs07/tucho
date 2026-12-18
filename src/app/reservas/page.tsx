"use client";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";
import { useLanguage } from "@/components/LanguageContext";
import { house, mapUrl } from "@/lib/house";
import { Phone, ShoppingBag, MapPin } from "lucide-react";
export default function Booking() {
  const { lang, t } = useLanguage(),
    c = house(lang);
  return (
    <main className="booking">
      <article>
        <div className="dining" aria-hidden="true" />
        <p className="label">{t("booking_eyebrow")}</p>
        <h1>{c.book}</h1>
        <p>{t("booking_desc")}</p>
        <a href="tel:+34942336177">
          <Phone />
          942 33 61 77
        </a>
        <a href="tel:+34673752220">
          <ShoppingBag />
          673 75 22 20
        </a>
        <small>
          {t("booking_takeaway")} · {t("booking_takeaway_note")}
        </small>
        <a href={mapUrl}>
          <MapPin />
          {c.directions} ↗
        </a>
      </article>
      <AvailabilityCalendar />
    </main>
  );
}
