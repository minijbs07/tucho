"use client";

import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { db } from "@/lib/firebase";
import { cn } from "@/lib/utils";

export default function AvailabilityCalendar() {
  const { lang, t } = useLanguage();
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [availability, setAvailability] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => onSnapshot(doc(db, "disponibilidad", "calendario"), (snapshot) => {
    setAvailability(snapshot.exists() ? snapshot.data() as Record<string, string> : {});
    setLoading(false);
  }, () => setLoading(false)), []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const days: Array<{ day: number; isoDate: string } | null> = Array.from({ length: startOffset }, () => null);
  for (let day = 1; day <= daysInMonth; day += 1) days.push({ day, isoDate: `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` });
  const locale = lang === "en" ? "en-US" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : "es-ES";
  const today = new Date().toLocaleDateString("sv-SE");
  const monthName = currentDate.toLocaleString(locale, { month: "long" });

  return (
    <div className="rounded-[1.5rem] bg-[#faf8f3] p-5 text-[#102c2a] shadow-[0_28px_70px_rgba(2,22,21,.15)] sm:p-8">
      <div className="mb-7 flex items-center justify-between">
        <button type="button" aria-label={t("calendar_prev_month")} onClick={() => setCurrentDate(new Date(year, month - 1))} className="grid h-11 w-11 place-items-center rounded-full border border-[#102c2a]/15 transition hover:bg-[#102c2a] hover:text-white"><ChevronLeft className="h-5 w-5" /></button>
        <div className="text-center"><p className="text-[.58rem] font-bold uppercase tracking-[.16em] text-[#d95137]">{t("calendar_kicker")}</p><h3 className="mt-1 font-serif text-2xl capitalize">{monthName} {year}</h3></div>
        <button type="button" aria-label={t("calendar_next_month")} onClick={() => setCurrentDate(new Date(year, month + 1))} className="grid h-11 w-11 place-items-center rounded-full border border-[#102c2a]/15 transition hover:bg-[#102c2a] hover:text-white"><ChevronRight className="h-5 w-5" /></button>
      </div>
      <div className="grid grid-cols-7 text-center text-[.6rem] font-bold uppercase tracking-[.08em] text-[#102c2a]/45"><span>{t("day_mon")}</span><span>{t("day_tue")}</span><span>{t("day_wed")}</span><span>{t("day_thu")}</span><span>{t("day_fri")}</span><span>{t("day_sat")}</span><span>{t("day_sun")}</span></div>
      <div key={year+"-"+month} className="dates mt-3 grid grid-cols-7 gap-1 sm:gap-2">
        {days.map((item, index) => <div key={item?.isoDate ?? `empty-${index}`} className="relative grid aspect-square place-items-center rounded-full text-sm sm:text-base">{item && <><span className={cn("relative z-10", item.isoDate === today && "font-bold text-[#d95137]")}>{item.day}</span>{item.isoDate === today && <span className="absolute inset-1 rounded-full border border-[#d95137]/35" />}{availability[item.isoDate] && <span aria-label={availability[item.isoDate] === "green" ? t("legend_high") : availability[item.isoDate] === "orange" ? t("legend_low") : t("legend_full")} className={cn("absolute bottom-1 h-1.5 w-1.5 rounded-full", availability[item.isoDate] === "green" ? "bg-emerald-500" : availability[item.isoDate] === "orange" ? "bg-amber-500" : "bg-[#d95137]")} />}</>}</div>)}
      </div>
      {loading ? <p className="mt-7 text-center text-xs text-[#102c2a]/45">{t("calendar_loading")}</p> : <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-[#102c2a]/10 pt-5 text-[.65rem] text-[#102c2a]/60"><span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-emerald-500" />{t("legend_high")}</span><span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-amber-500" />{t("legend_low")}</span><span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-[#d95137]" />{t("legend_full")}</span></div>}
      <p className="mt-5 text-center text-[.65rem] leading-relaxed text-[#102c2a]/45">{t("calendar_note")}</p>
    </div>
  );
}
