"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Coast, Seal } from "./Art";
import { ArrowRight, ArrowDown, Phone } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { house } from "@/lib/house";
import Link from "next/link";
import { menuData, LocalizedText } from "@/lib/data";

// Coordinates in the square stage, from suspended to plated.
const layers = [
  ["plate", 100, 50, 82, 0, 50, 70, 0],
  ["base", 77, 50, 65, -4, 50, 61, 0],
  ["top", 51, 49, 44, 9, 48, 49, -6],
  ["curl", 25, 22, 32, -35, 32, 49, 13],
  ["strip", 25, 54, 24, 7, 48, 41, 26],
  ["arc", 23, 78, 33, 40, 67, 48, -19],
  ["leaf", 20, 32, 12, -24, 36, 37, -10],
  ["lemon", 28, 63, 7, 40, 64, 59, 5],
] as const;
const hints = {
  es: "Desliza para servir",
  en: "Scroll to serve",
  de: "Zum Servieren scrollen",
  fr: "Défiler pour servir",
};
export default function HeroSection() {
  const { lang, t } = useLanguage(),
    c = house(lang);
  const ref = useRef<HTMLElement>(null);
  const dish = menuData.find((item) => item.id === "rabas")!;
  const key = lang as keyof LocalizedText;
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-height: 661px)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: ref.current,
              start: () => "top " + ref.current!.offsetTop,
              end: "bottom bottom",
              scrub: 0.32,
              invalidateOnRefresh: true,
            },
          });
          const stage = ref.current!.querySelector<HTMLElement>(".stage")!;
          layers.forEach(([name, , fromX, fromY, , x, y, angle], i) => {
            gsap.set("." + name, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
            timeline.to(
              "." + name,
              {
                x: () => (stage.offsetWidth * (x - fromX)) / 100,
                y: () => (stage.offsetHeight * (y - fromY)) / 100,
                rotation: angle,
                duration: 0.52,
                ease: "power2.inOut",
              },
              i * 0.063,
            );
          });
          timeline
            .to(".hint,.seal", { opacity: 0, y: -30, duration: 0.2 }, 0)
            .to(
              ".copy>div",
              {
                autoAlpha: 0,
                yPercent: -24,
                duration: 0.28,
                ease: "power2.in",
              },
              0.14,
            )
            .to(
              ".ink",
              {
                clipPath: "circle(145% at 75% 68%)",
                duration: 0.48,
                ease: "power2.inOut",
              },
              0.18,
            )
            .to(
              ".coast",
              { opacity: 0.18, color: "#fff", xPercent: -15, duration: 0.64 },
              0.18,
            )
            .fromTo(
              ".served",
              { yPercent: 36, autoAlpha: 0 },
              { yPercent: 0, autoAlpha: 1, duration: 0.28 },
              0.405,
            )
            .to(".stage", { scale: 1.17, yPercent: 5, duration: 0.5 }, 0)
            .to(".stage", { scale: 1.04, yPercent: -4, duration: 0.58 }, 0.5)
            .to(
              ".crumb",
              { yPercent: 1400, opacity: 0, stagger: 0.008, duration: 0.42 },
              0.22,
            );
        },
      );
      return () => mm.revert();
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="sequence">
      <div className="hero">
        <div className="ink" />
        <div className="copy">
          <div>
            <p className="label">
              <svg
                viewBox="0 0 42 17"
                width="42"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.8"
              >
                {[3, 8, 13].map((y) => (
                  <path key={y} d={`M1 ${y}q5 -4 10 0t10 0t10 0t10 0`} />
                ))}
              </svg>
              Corbán · Santander
            </p>
            <h1>
              {lang === "de"
                ? "Kantabrien"
                : lang === "en"
                  ? "Cantabria"
                  : lang === "fr"
                    ? "La Cantabrie"
                    : t("hero_title_1")}
              <br />
              <em>{lang === "en" ? "at your table." : t("hero_title_2")}</em>
            </h1>
            <p className="intro">{c.intro}</p>
            <div className="links">
              <Link className="pill" href="/carta">
                {c.menu}
                <ArrowRight size={19} />
              </Link>
              <a className="phone" href="tel:+34942336177">
                <Phone size={17} />
                942 33 61 77
              </a>
            </div>
          </div>
          <article className="served">
            <p className="label">{c.aperitif} · 01</p>
            <h2>{dish.name[key]}</h2>
            <p>
              {dish.desc?.[key]} · {dish.price}
            </p>
            <Link className="pill" href="/carta#starters">
              {c.menu}
              <ArrowRight size={18} />
            </Link>
          </article>
          <Coast />
        </div>

        <div className="plating">
          <div className="stage" role="img" aria-label={dish.name[key]}>
            {layers.map(([name, width, x, y, angle]) => (
              <div
                key={name}
                className={"layer " + name}
                style={{
                  width: width + "%",
                  left: x + "%",
                  top: y + "%",
                  transform: "translate(-50%,-50%) rotate(" + angle + "deg)",
                  backgroundImage: "url(/tucho/images/rabas/" + name + ".webp)",
                }}
              />
            ))}
            {Array.from({ length: 28 }, (_, i) => (
              <i
                key={i}
                className="crumb"
                style={{
                  left: 9 + ((i * 37) % 83) + "%",
                  top: 14 + ((i * 23) % 52) + "%",
                  width: 0.3 + (i % 5) * 0.18 + "%",
                  rotate: i * 43 + "deg",
                }}
              />
            ))}
          </div>
          <Seal since={c.since} />
          <a href="#platos" className="hint">
            <ArrowDown size={16} />
            {hints[key]}
          </a>
        </div>
      </div>
    </section>
  );
}
