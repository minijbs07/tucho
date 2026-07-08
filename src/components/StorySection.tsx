"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

export default function StorySection() {
  const { t } = useLanguage();
  return (
    <section className="paper-grain overflow-hidden bg-[#f3efe6] py-24 text-[#102c2a] md:py-36">
      <div className="container-shell grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-24">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: .7 }}>
          <p className="eyebrow mb-7 text-[#d95137]">{t("story_eyebrow")}</p>
          <h2 className="section-title">{t("story_title_1")}<br /><em className="font-normal text-[#174c49]">{t("story_title_2")}</em></h2>
          <div className="mt-8 grid gap-5 text-[.98rem] leading-7 text-[#102c2a]/70 sm:grid-cols-2">
            <p>{t("story_desc_1")}</p>
            <p>{t("story_desc_2")}</p>
          </div>
          <dl className="mt-12 grid grid-cols-3 border-y border-[#102c2a]/15 py-6">
            <div><dt className="font-serif text-4xl text-[#d95137]">55+</dt><dd className="mt-1 text-[.58rem] font-bold uppercase tracking-[.13em] text-[#102c2a]/55">{t("story_stat_1")}</dd></div>
            <div><dt className="font-serif text-4xl text-[#d95137]">Km 0</dt><dd className="mt-1 text-[.58rem] font-bold uppercase tracking-[.13em] text-[#102c2a]/55">{t("story_stat_2")}</dd></div>
            <div><dt className="font-serif text-4xl text-[#d95137]">2</dt><dd className="mt-1 text-[.58rem] font-bold uppercase tracking-[.13em] text-[#102c2a]/55">{t("story_stat_3")}</dd></div>
          </dl>
        </motion.div>

        <div className="relative min-h-[34rem] md:min-h-[46rem]">
          <motion.div initial={{ opacity: 0, scale: .96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="absolute inset-y-0 left-0 w-[82%] overflow-hidden rounded-[1.5rem]">
            <Image src="/tucho/images/restaurant/space-5.jpg" alt="Mesa preparada en el comedor de La Tucho" fill sizes="(max-width: 1024px) 80vw, 40vw" className="object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .18 }} className="absolute bottom-8 right-0 h-[44%] w-[48%] overflow-hidden rounded-[1.25rem] border-[8px] border-[#f3efe6] shadow-2xl">
            <Image src="/tucho/images/instagram/entrantes.jpg" alt="Selección de entrantes de La Tucho" fill sizes="(max-width: 1024px) 48vw, 23vw" className="object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
