"use client";
import { useLanguage } from "./LanguageContext";
import { Brand } from "./Navbar";
import { house, mapUrl } from "@/lib/house";
import Link from "next/link";
export default function Footer() {
  const { lang, t } = useLanguage(),
    c = house(lang);
  return (
    <footer id="contacto">
      <div>
        <Brand />
        <a href="https://www.instagram.com/latuchosantander/">Instagram ↗</a>
      </div>
      <div>
        <Link href="/reservas">{c.book} ↗</Link>
        <a href="tel:+34942336177">+34 942 33 61 77</a>
      </div>
      <div>
        <a href="tel:+34673752220">{t("footer_takeaway")} · 673 75 22 20</a>
        {t("footer_takeaway_hours")}
      </div>
      <div>
        <a href={mapUrl}>{c.directions} ↗</a>Bº Corbán, 12 · Santander
      </div>
    </footer>
  );
}
