"use client";

import Link from "next/link";
import { ArrowUpRight, Camera, MapPin, Phone, ShoppingBag } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="paper-grain bg-[#e7684f] px-0 pb-8 pt-20 text-[#102c2a] md:pt-28">
      <div className="container-shell">
        <div className="grid gap-14 border-b border-[#102c2a]/25 pb-16 lg:grid-cols-[1.35fr_.65fr_.65fr]">
          <div><p className="eyebrow mb-6">{t("footer_eyebrow")}</p><h2 className="font-serif text-[clamp(3.8rem,9vw,8rem)] leading-[.78] tracking-[-.055em]">{t("footer_title_1")}<br /><em className="font-normal text-[#f3efe6]">{t("footer_title_2")}</em></h2></div>
          <div>
            <p className="mb-5 text-[.62rem] font-bold uppercase tracking-[.17em]">{t("footer_contact")}</p>
            <a href="tel:+34942336177" className="mb-3 flex items-center gap-3 border-b border-[#102c2a]/20 pb-3 text-sm font-semibold"><Phone className="h-4 w-4" /> {t("tab_home") === "Inicio" ? "Reservas" : t("tab_home") === "Start" ? "Reservierungen" : t("tab_home") === "Home" ? "Reservations" : "Réservations"}<br className="sm:hidden" /> 942 33 61 77</a>
            <a href="tel:+34673752220" className="flex items-center gap-3 border-b border-[#102c2a]/20 pb-3 text-sm font-semibold"><ShoppingBag className="h-4 w-4" /> {t("footer_takeaway")}<br className="sm:hidden" /> 673 75 22 20</a>
            <p className="mt-3 text-xs leading-relaxed text-[#102c2a]/65">{t("footer_takeaway_hours")}</p>
          </div>
          <div>
            <p className="mb-5 text-[.62rem] font-bold uppercase tracking-[.17em]">{t("footer_address")}</p>
            <a href="https://maps.google.com/?q=La+Tucho+Santander" target="_blank" rel="noreferrer" className="flex items-start gap-3 text-sm font-semibold leading-relaxed"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />C/ San Román, 12<br />Bº Corbán · 39012 Santander</a>
            <a href="https://www.instagram.com/latuchosantander/?hl=es" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em]"><Camera className="h-4 w-4" /> @latuchosantander <ArrowUpRight className="h-3.5 w-3.5" /></a>
          </div>
        </div>
        <div className="flex flex-col gap-6 py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} La Tucho · {t("home_subtitle")}</p>
          <nav aria-label={t("footer_nav_aria")} className="flex gap-5 font-bold uppercase tracking-[.1em]">
            <Link href="/carta">{t("tab_menu")}</Link>
            <Link href="/vinos">{t("tab_wine")}</Link>
            <Link href="/reservas">{t("tab_home") === "Inicio" ? "Reservas" : t("tab_home") === "Start" ? "Reservierungen" : t("tab_home") === "Home" ? "Reservations" : "Réservations"}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
