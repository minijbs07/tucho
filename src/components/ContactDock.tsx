"use client";

import { Phone, ShoppingBag } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function ContactDock() {
  const { t } = useLanguage();
  return (
    <aside aria-label={t("dock_aria_label")} className="fixed inset-x-0 bottom-0 z-[70] grid grid-cols-2 border-t border-white/15 bg-[#102c2a] text-white md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <a href="tel:+34942336177" className="flex min-h-16 items-center justify-center gap-2 border-r border-white/15 px-3 text-xs font-bold uppercase tracking-[.12em]">
        <Phone aria-hidden="true" className="h-4 w-4 text-[#e7684f]" /> {t("tab_home") === "Inicio" ? "Reservar" : t("tab_home") === "Start" ? "Reservieren" : t("tab_home") === "Home" ? "Book" : "Réserver"}
      </a>
      <a href="tel:+34673752220" className="flex min-h-16 items-center justify-center gap-2 px-3 text-xs font-bold uppercase tracking-[.12em]">
        <ShoppingBag aria-hidden="true" className="h-4 w-4 text-[#e7684f]" /> {t("footer_takeaway")}
      </a>
    </aside>
  );
}
