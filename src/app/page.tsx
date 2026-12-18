"use client";
import HeroSection from "@/components/HeroSection";
import Gallery from "@/components/Gallery";
import { useLanguage } from "@/components/LanguageContext";
import { house } from "@/lib/house";
import { menuData, LocalizedText } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
export default function Home() {
  const { lang, t } = useLanguage(),
    c = house(lang);
  return (
    <main>
      <HeroSection />
      <section className="feature" id="platos">
        <p className="label">{t("preview_eyebrow")}</p>
        <h2>
          {t("preview_title_1")} <em>{t("preview_title_2")}</em>
        </h2>
        <div className="trio">
          {menuData
            .filter((i) => i.featured)
            .map((item) => (
              <Link key={item.id} href={"/carta#" + item.category}>
                <figure>
                  <Image fill src={item.image!} alt="" />
                </figure>
                <span>
                  {item.name[lang as keyof LocalizedText]}
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
        </div>
        <Link className="pill" href="/carta">
          {c.menu}
          <ArrowRight />
        </Link>
      </section>
      <section id="casa" className="story">
        <Gallery />
        <article>
          <p className="label">{c.history} · 1956</p>
          <h2>{c.first}</h2>
          <p>{c.origin}</p>
          <p>{c.today}</p>
          <Link className="pill" href="/vinos">
            {t("tab_wine")}
            <ArrowRight />
          </Link>
        </article>
      </section>
    </main>
  );
}
