"use client";

import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Beef, Fish, Phone, Sparkles } from "lucide-react";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageContext";
import { menuData, type MenuItem } from "@/lib/data";

type MenuSectionProps = { title: string; kicker: string; items: MenuItem[]; icon: ComponentType<{ className?: string }> };

function MenuSection({ title, kicker, items, icon: Icon }: MenuSectionProps) {
  const { lang } = useLanguage();
  return (
    <section className="scroll-mt-24 border-t border-[#102c2a]/15 py-16 md:py-24">
      <div className="mb-10 grid gap-4 md:grid-cols-[.35fr_.65fr] md:items-end md:gap-12">
        <div className="flex items-center gap-3 text-[#d95137]"><Icon className="h-5 w-5" /><span className="text-[.62rem] font-bold uppercase tracking-[.17em]">{kicker}</span></div>
        <h2 className="section-title">{title}</h2>
      </div>
      <div className="grid gap-x-12 md:grid-cols-2">
        {items.map((item, index) => (
          <motion.article key={item.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: Math.min(index * .025, .18) }} className="group grid grid-cols-[1fr_auto] gap-5 border-t border-[#102c2a]/12 py-5">
            <div><h3 className="font-serif text-[1.55rem] leading-[1.05] transition-colors group-hover:text-[#d95137]">{item.name[lang as keyof typeof item.name] ?? item.name.es}</h3>{item.desc && <p className="mt-2 text-xs leading-relaxed text-[#102c2a]/55">{item.desc[lang as keyof typeof item.desc] ?? item.desc.es}</p>}</div>
            <p className="pt-1 text-sm font-bold tabular-nums text-[#174c49]">{item.price}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default function CartaPage() {
  const { t } = useLanguage();
  const starters = menuData.filter((item) => item.category === "starters");
  const fish = menuData.filter((item) => item.category === "fish");
  const meats = menuData.filter((item) => item.category === "meats");
  return (
    <main className="page-enter bg-[#f3efe6] text-[#102c2a]">
      <header className="paper-grain pt-32 md:pt-44">
        <div className="container-shell grid gap-10 pb-16 md:grid-cols-[1fr_.68fr] md:items-end md:pb-24">
          <div><p className="eyebrow mb-7 text-[#d95137]">{t("menu_eyebrow")}</p><h1 className="display-title">{t("menu_title_1")}<br /><em className="font-normal text-[#174c49]">{t("menu_title_2")}</em></h1></div>
          <div><p className="max-w-xl text-lg leading-relaxed text-[#102c2a]/65">{t("menu_desc")}</p><div className="mt-7 flex flex-wrap gap-2 text-[.6rem] font-bold uppercase tracking-[.12em]"><a href="#picar" className="rounded-full border border-[#102c2a]/20 px-4 py-2">{t("menu_section_starters")}</a><a href="#pescados" className="rounded-full border border-[#102c2a]/20 px-4 py-2">{t("menu_section_fish")}</a><a href="#carnes" className="rounded-full border border-[#102c2a]/20 px-4 py-2">{t("menu_section_meats")}</a></div></div>
        </div>
      </header>

      <div className="overflow-hidden border-y border-[#102c2a]/15 bg-[#e7684f] py-3 text-[.65rem] font-bold uppercase tracking-[.18em]"><div className="marquee-track flex gap-12"><span>{t("menu_marquee")}</span><span aria-hidden="true">{t("menu_marquee")}</span></div></div>

      <div className="container-shell">
        <div id="picar"><MenuSection title={t("menu_section_starters")} kicker={t("menu_kicker_starters")} items={starters} icon={Sparkles} /></div>
        <figure className="relative aspect-[16/8] overflow-hidden rounded-[1.5rem] md:aspect-[16/6]"><Image src="/tucho/images/instagram/rabas.jpg" alt="Rabas de magano de La Tucho" fill sizes="100vw" className="object-cover object-center" /><figcaption className="absolute bottom-4 left-4 rounded-full bg-[#f3efe6] px-4 py-2 text-[.62rem] font-bold uppercase tracking-[.12em]">{t("menu_fig_rabas")}</figcaption></figure>
        <div id="pescados"><MenuSection title={t("menu_section_fish")} kicker={t("menu_kicker_fish")} items={fish} icon={Fish} /></div>
        <figure className="relative aspect-[16/8] overflow-hidden rounded-[1.5rem] md:aspect-[16/6]"><Image src="/tucho/images/instagram/rodaballo.jpg" alt="Rodaballo del Cantábrico a la plancha" fill sizes="100vw" className="object-cover object-center" /><figcaption className="absolute bottom-4 left-4 rounded-full bg-[#f3efe6] px-4 py-2 text-[.62rem] font-bold uppercase tracking-[.12em]">{t("menu_fig_rodaballo")}</figcaption></figure>
        <div id="carnes"><MenuSection title={t("menu_section_meats")} kicker={t("menu_kicker_meats")} items={meats} icon={Beef} /></div>
        <div className="mb-24 grid gap-8 rounded-[1.5rem] bg-[#102c2a] p-7 text-white md:grid-cols-[1fr_auto] md:items-center md:p-12"><div><p className="eyebrow mb-4 text-[#f1c994]">{t("menu_special_eyebrow")}</p><h2 className="font-serif text-4xl leading-none md:text-6xl">{t("menu_special_title_1")}<br />{t("menu_special_title_2")}</h2><p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65">{t("menu_special_desc")}</p></div><a href="tel:+34942336177" className="inline-flex min-h-14 w-fit items-center gap-3 rounded-full bg-[#e7684f] px-6 text-xs font-bold uppercase tracking-[.13em]"><Phone className="h-4 w-4" /> {t("menu_special_cta")}</a></div>
        <div className="mb-20 flex flex-col justify-between gap-4 border-t border-[#102c2a]/15 pt-6 text-xs text-[#102c2a]/55 sm:flex-row"><p>{t("menu_footer")}</p><Link href="/vinos" className="font-bold uppercase tracking-[.12em] text-[#102c2a]">{t("menu_discover_cellar")}</Link></div>
      </div>
      <Footer />
    </main>
  );
}
