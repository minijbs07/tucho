"use client";
import { useLayoutEffect, useRef } from "react";
import { animatePlating } from "@/lib/plating";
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
  useLayoutEffect(() => animatePlating(ref.current!, layers), []);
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
            <div className="dust">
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
