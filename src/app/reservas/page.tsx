"use client";

import Image from "next/image";
import { Clock3, MapPin, Phone, ShoppingBag } from "lucide-react";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageContext";

export default function ReservasPage() {
  const { t } = useLanguage();
  return (
    <main className="page-enter bg-[#f3efe6] text-[#102c2a]">
      <section className="relative overflow-hidden bg-[#102c2a] pb-20 pt-32 text-white md:pb-28 md:pt-44">
        <Image src="/tucho/images/restaurant/space-5.jpg" alt="Mesa preparada en La Tucho" fill preload sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102c2a] via-[#102c2a]/85 to-[#102c2a]/45" />
        <div className="container-shell relative grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <div><p className="eyebrow mb-7 text-[#f1c994]">{t("booking_eyebrow")}</p><h1 className="display-title">{t("booking_title_1")}<br /><em className="font-normal text-[#e7684f]">{t("booking_title_2")}</em></h1><p className="mt-8 max-w-lg text-base leading-relaxed text-white/65">{t("booking_desc")}</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <a href="tel:+34942336177" className="group rounded-[1.5rem] bg-[#e7684f] p-6 transition hover:-translate-y-1"><Phone className="mb-10 h-6 w-6" /><p className="text-[.6rem] font-bold uppercase tracking-[.16em] text-[#102c2a]/65">{t("tab_home") === "Inicio" ? "Reservas" : t("tab_home") === "Start" ? "Reservierungen" : t("tab_home") === "Home" ? "Reservations" : "Réservations"}</p><p className="mt-2 font-serif text-3xl">942 33 61 77</p><span className="mt-5 block text-xs font-bold uppercase tracking-[.12em]">{t("booking_call_now")}</span></a>
            <a href="tel:+34673752220" className="group rounded-[1.5rem] border border-white/20 bg-white/5 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/10"><ShoppingBag className="mb-10 h-6 w-6 text-[#f1c994]" /><p className="text-[.6rem] font-bold uppercase tracking-[.16em] text-white/45">{t("booking_takeaway")}</p><p className="mt-2 font-serif text-3xl">673 75 22 20</p><span className="mt-5 block text-xs text-white/60">{t("booking_takeaway_note")}</span></a>
          </div>
        </div>
      </section>

      <section className="paper-grain py-20 md:py-28">
        <div className="container-shell grid gap-14 lg:grid-cols-[.75fr_1.25fr] lg:items-start lg:gap-20">
          <div><p className="eyebrow mb-6 text-[#d95137]">{t("booking_info_eyebrow")}</p><h2 className="section-title">{t("booking_info_title_1")}<br /><em className="font-normal text-[#174c49]">{t("booking_info_title_2")}</em></h2><p className="mt-7 max-w-md text-sm leading-7 text-[#102c2a]/65">{t("booking_info_desc")}</p><div className="mt-10 grid gap-5 border-t border-[#102c2a]/15 pt-7 text-sm"><div className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-[#d95137]" /><p><strong className="block">Corbán, Santander</strong><span className="text-[#102c2a]/55">C/ San Román, 12 · 39012</span></p></div><div className="flex gap-3"><Clock3 className="h-5 w-5 shrink-0 text-[#d95137]" /><p><strong className="block">{t("booking_hours_title")}</strong><span className="text-[#102c2a]/55">{t("booking_hours_desc")}</span></p></div></div></div>
          <AvailabilityCalendar />
        </div>
      </section>
      <Footer />
    </main>
  );
}
