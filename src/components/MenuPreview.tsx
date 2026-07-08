"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { menuData } from "@/lib/data";
import { useLanguage } from "./LanguageContext";

export default function MenuPreview() {
  const { lang, t } = useLanguage();
  const highlights = ["rabas", "rodaballo", "chuleta"].map((id) => menuData.find((item) => item.id === id)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  return (
    <section className="bg-[#102c2a] py-24 text-white md:py-36">
      <div className="container-shell">
        <div className="mb-12 flex flex-col justify-between gap-7 md:mb-20 md:flex-row md:items-end">
          <div><p className="eyebrow mb-6 text-[#f1c994]">{t("preview_eyebrow")}</p><h2 className="section-title max-w-[9ch]">{t("preview_title_1")}<br /><em className="font-normal text-[#e7684f]">{t("preview_title_2")}</em></h2></div>
          <Link href="/carta" className="group inline-flex w-fit items-center gap-3 border-b border-white/30 pb-2 text-xs font-bold uppercase tracking-[.15em]">{t("preview_cta")} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map((item, index) => (
            <motion.article key={item.id} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-white/5">
                <Image src={item.image!} alt={item.name[lang as keyof typeof item.name] ?? item.name.es} fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071817]/85 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-[#f3efe6] px-3 py-1.5 text-[.6rem] font-bold uppercase tracking-[.13em] text-[#102c2a]">0{index + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-6"><h3 className="text-3xl leading-none">{item.name[lang as keyof typeof item.name] ?? item.name.es}</h3><p className="mt-3 text-sm text-white/65">{item.desc?.[lang as keyof typeof item.name] ?? item.desc?.es}</p><p className="mt-5 text-sm font-bold text-[#f1c994]">{item.price}</p></div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
