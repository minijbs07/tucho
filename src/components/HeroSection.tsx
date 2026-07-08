"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, Phone } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#102c2a] text-white">
      <div className="absolute inset-0">
        <Image src="/tucho/images/restaurant/space-1.jpg" alt="Fachada del restaurante La Tucho en Corbán" fill preload sizes="(max-width: 767px) 100vw, 1px" className="object-cover object-[50%_45%] md:hidden" />
        <Image src="/tucho/images/restaurant/exterior.jpg" alt="Fachada del restaurante La Tucho en Corbán" fill preload sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover object-center md:block" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,22,21,.28)_0%,rgba(4,22,21,.22)_35%,rgba(4,22,21,.92)_100%)] md:bg-[linear-gradient(90deg,rgba(4,22,21,.88)_0%,rgba(4,22,21,.48)_48%,rgba(4,22,21,.22)_100%)]" />
      </div>

      <div className="container-shell relative flex min-h-[100svh] flex-col justify-end pb-10 pt-28 md:justify-center md:pb-16 md:pt-32">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="max-w-5xl">
          <p className="eyebrow mb-7 text-[#f1c994]">{t("home_subtitle")}</p>
          <h1 className="display-title max-w-[10ch] text-white">{t("hero_title_1")}<br /><em className="font-normal text-[#f1c994]">{t("hero_title_2")}</em></h1>
          <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-[minmax(0,32rem)_auto] md:items-end md:gap-12">
            <p className="max-w-lg text-base leading-relaxed text-white/78 md:text-lg">{t("hero_desc")}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/carta" className="inline-flex min-h-13 items-center gap-3 rounded-full bg-[#e7684f] px-6 text-xs font-bold uppercase tracking-[.15em] transition hover:bg-white hover:text-[#102c2a]">{t("home_cta")} <ArrowDownRight className="h-4 w-4" /></Link>
              <a href="tel:+34942336177" className="inline-flex min-h-13 items-center gap-3 rounded-full border border-white/35 px-6 text-xs font-bold uppercase tracking-[.15em] backdrop-blur-sm transition hover:bg-white hover:text-[#102c2a]"><Phone className="h-4 w-4" /> {t("book_table")}</a>
            </div>
          </div>
        </motion.div>
        <div className="mt-9 flex items-center justify-between border-t border-white/20 pt-4 text-[.62rem] font-bold uppercase tracking-[.16em] text-white/55 md:absolute md:inset-x-0 md:bottom-7 md:mx-auto md:w-[min(100%-4rem,80rem)]">
          <span>{t("hero_tag_1")}</span><span>{t("hero_tag_2")}</span>
        </div>
      </div>
    </section>
  );
}
