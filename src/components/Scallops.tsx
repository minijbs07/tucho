"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./LanguageContext";
import { house } from "@/lib/house";
import { menuData, LocalizedText } from "@/lib/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
const dish = menuData.find((d) => d.id === "zamburinas")!;
export default function Scallops({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion:no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline(
          compact
            ? { defaults: { duration: 0.85 } }
            : {
                scrollTrigger: {
                  trigger: ref.current,
                  start: "top 92%",
                  end: "center 44%",
                  scrub: 0.38,
                },
              },
        );
        tl.from(
          ".ceramic",
          { rotation: -95, scale: 0.5, opacity: 0, duration: 1.2 },
          0,
        )
          .from(
            ".fan",
            {
              xPercent: (i) => 165 * Math.sin((i * Math.PI) / 4),
              yPercent: (i) =>
                i === 8 ? -120 : -165 * Math.cos((i * Math.PI) / 4),
              rotation: (i) => (i % 2 ? 70 : -65),
              scale: 1.26,
              opacity: 0,
              stagger: 0.085,
              duration: 0.75,
              ease: "power2.out",
            },
            0.16,
          )
          .from(
            ".shellText>*",
            { y: 32, opacity: 0, stagger: 0.07, duration: 0.62 },
            0.12,
          );
      }, ref);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [compact]);
  return (
    <div ref={ref} className={"shellScene " + (compact ? "compact" : "")}>
      <div className="shellText">
        <p className="label">
          {compact ? t("menu_eyebrow") : "02 / " + t("menu_section_starters")}
        </p>
        {compact ? (
          <h1>
            {t("menu_title_1")} <em>{t("menu_title_2")}</em>
          </h1>
        ) : (
          <>
            <h2>{dish.name[lang as keyof LocalizedText]}</h2>
            <p>{dish.price}</p>
            <Link className="pill" href="/carta#starters">
              {house(lang).menu}
              <ArrowRight />
            </Link>
          </>
        )}
      </div>
      <div className="ceramic" aria-hidden="true">
        {[0, 5, 2, 7, 3, 6, 1, 8, 4].map((id, i) => {
          const a = (i * Math.PI) / 4,
            distance = [32, 31, 32, 31, 32, 31, 32, 31, 0][i];
          return (
            <div
              key={id}
              className="fan"
              style={{
                width: [28, 29, 27, 27, 29, 28, 27, 28, 33][i] + "%",
                left: 50 + distance * Math.sin(a) + "%",
                top: 50 - distance * Math.cos(a) + "%",
                rotate: 45 * i + [5, -4, 9, -3, 6, -6, -5, 2, 22][i] + "deg",
                backgroundImage: "url(/tucho/images/shells/" + id + ".webp)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
