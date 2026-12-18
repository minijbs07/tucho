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
  ["plate", 98, 50, 82, 0, 50, 69, 0],
  ["four", 21, 24, 61, -12, 32, 63, -26],
  ["piece1", 22, 46, 61, 8, 49, 61, 23],
  ["six", 21, 67, 60, 25, 62, 61, 30],
  ["piece7", 20, 84, 55, -19, 72, 65, -12],
  ["five", 20, 35, 51, -13, 40, 67, 13],
  ["two", 17, 75, 46, 74, 63, 67, 65],
  ["piece3", 21, 54, 49, 50, 53, 70, 8],
  ["three", 19, 12, 44, -39, 28, 69, 33],
  ["piece2", 21, 27, 39, -12, 37, 61, -11],
  ["one", 17, 63, 34, 72, 55, 64, 107],
  ["piece0", 19, 43, 36, 22, 47, 63, 26],
  ["piece8", 21, 88, 38, 77, 66, 60, -17],
  ["curl", 21, 15, 25, -25, 40, 59, 54],
  ["piece4", 17, 77, 24, 16, 56, 59, 25],
  ["arc", 18, 33, 22, -18, 35, 54, 8],
  ["piece6", 18, 52, 23, -29, 47, 53, 27],
  ["strip", 20, 57, 8, 41, 54, 55, 18],
  ["piece5", 20, 36, 7, -4, 45, 54, 27],
  ["leaf", 16, 17, 10, -16, 35, 51, 6],
  ["lemon", 23, 71, 8, 52, 69, 69, 4],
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
                scaleY: ["one", "two", "three", "four", "five", "six"].includes(
                  name,
                )
                  ? 0.69
                  : 1,
                duration: 0.52,
                ease: "power1.inOut",
              },
              i * 0.024,
            );
          });
          timeline
            .to(".hint,.seal", { autoAlpha: 0, y: -30, duration: 0.2 }, 0)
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
              { opacity: 0.52, color: "#9fd2ed", yPercent: 9, duration: 0.64 },
              0.18,
            )
            .fromTo(
              ".served",
              { yPercent: 36, autoAlpha: 0 },
              { yPercent: 0, autoAlpha: 1, duration: 0.28 },
              0.405,
            )
            .to(".stage", { scale: 1.09, yPercent: 3, duration: 0.5 }, 0)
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
        <Coast />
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
