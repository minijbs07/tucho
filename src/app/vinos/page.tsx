"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Grape } from "lucide-react";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageContext";
import { wineGroups } from "@/lib/data";

export default function VinosPage() {
  const { lang, t } = useLanguage();
  return (
    <main className="page-enter bg-[#102c2a] text-white">
      <header className="relative min-h-[72svh] overflow-hidden pt-32 md:pt-44">
        <Image src="/tucho/images/restaurant/space-5.jpg" alt="Mesa preparada en La Tucho" fill preload sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#102c2a_0%,rgba(16,44,42,.76)_52%,rgba(16,44,42,.45)_100%)]" />
        <div className="container-shell relative flex min-h-[52svh] items-end pb-16 md:pb-24">
          <div><p className="eyebrow mb-7 text-[#f1c994]">{t("wine_eyebrow")}</p><h1 className="display-title">{t("wine_title_1")}<br /><em className="font-normal text-[#e7684f]">{t("wine_title_2")}</em></h1><p className="mt-8 max-w-xl text-base leading-relaxed text-white/65">{t("wine_desc")}</p></div>
        </div>
      </header>

      <div className="bg-[#f3efe6] py-20 text-[#102c2a] md:py-28">
        <div className="container-shell">
          {wineGroups.map((group, groupIndex) => (
            <section key={group.id} className="grid gap-8 border-t border-[#102c2a]/15 py-14 md:grid-cols-[.34fr_.66fr] md:py-20">
              <div><div className="flex items-center gap-3 text-[#d95137]"><Grape className="h-4 w-4" /><span className="text-[.6rem] font-bold uppercase tracking-[.16em]">{t("wine_selection")} 0{groupIndex + 1}</span></div><h2 className="mt-5 font-serif text-4xl leading-none md:text-5xl">{group.title[lang as keyof typeof group.title] ?? group.title.es}</h2></div>
              <div className="grid gap-x-10 sm:grid-cols-2">
                {group.wines.map((wine, index) => <motion.div key={`${group.id}-${wine.name}`} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: Math.min(index * .025, .15) }} className="flex items-baseline justify-between gap-5 border-t border-[#102c2a]/12 py-4"><h3 className="font-serif text-xl">{wine.name}</h3><span className="shrink-0 text-xs font-bold tabular-nums text-[#174c49]">{wine.price}</span></motion.div>)}
              </div>
            </section>
          ))}
          <p className="border-t border-[#102c2a]/15 pt-6 text-xs text-[#102c2a]/55">{t("wine_footer_note")}</p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
