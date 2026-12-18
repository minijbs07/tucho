"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { house } from "@/lib/house";
import { useLanguage } from "./LanguageContext";
export default function Gallery() {
  const { lang } = useLanguage(),
    c = house(lang);
  const slides = [
    ["restaurant/space-1", "La Tucho · Corbán"],
    ["restaurant/space-2", c.clams],
    [
      "instagram/rabas",
      lang === "es"
        ? "Rabas de magano"
        : lang === "en"
          ? "Fried squid"
          : lang === "fr"
            ? "Calamars frits"
            : "Frittierter Tintenfisch",
    ],
    ["restaurant/space-4", c.crabs],
    ["restaurant/space-5", c.room],
    ["instagram/tarta-chocolate", c.cake],
  ];
  const [current, set] = useState(0),
    start = useRef(0);
  function move(n: number) {
    set((i) => (i + n + slides.length) % slides.length);
  }
  return (
    <div
      className="gallery"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = start.current - e.changedTouches[0].clientX;
        if (Math.abs(d) > 55) move(Math.sign(d));
      }}
    >
      <div className="photos">
        {slides.map(([src, title], i) => (
          <Image
            key={src}
            fill
            loading="lazy"
            alt={title}
            aria-hidden={i !== current}
            className={i === current ? "shown" : ""}
            src={"/tucho/images/" + src + ".jpg"}
          />
        ))}
      </div>
      <div className="controls">
        <div aria-live="polite">
          0{current + 1}
          <i />0{slides.length}
          <em>{slides[current][1]}</em>
        </div>
        <button aria-label={c.prev} onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <button aria-label={c.next} onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
