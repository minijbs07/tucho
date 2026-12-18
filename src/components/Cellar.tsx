"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageContext";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
const kinds = ["red", "white", "spark"];
const names = {
  es: ["Tinto", "Blanco", "Espumoso"],
  en: ["Red", "White", "Sparkling"],
  fr: ["Rouge", "Blanc", "Effervescent"],
  de: ["Rotwein", "Weißwein", "Schaumwein"],
};
export function Cellar({
  home = false,
  onJump,
}: {
  home?: boolean;
  onJump?: () => void;
}) {
  const { lang, t } = useLanguage(),
    [index, set] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current!;
    let release: (() => void) | undefined,
      closed = false;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        observer.disconnect();
        import("@/lib/glass")
          .then(({ mountGlass }) => {
            if (
              closed ||
              !node.getContext("webgl2", { alpha: true, antialias: true })
            )
              return;
            release = mountGlass(node);
            node.dataset.ready = "true";
          })
          .catch(() => {
            node.dataset.ready = "false";
          });
      },
      { rootMargin: "450px" },
    );
    observer.observe(node);
    return () => {
      closed = true;
      observer.disconnect();
      release?.();
    };
  }, []);
  const group = ["riojas", "blancos", "burbujas"][index];
  return (
    <div className={"cellar " + (home ? "teaser" : "")} data-tone={index}>
      <div
        className="winePhoto"
        key={index}
        style={{
          backgroundImage:
            "url(/tucho/images/wine/" +
            ["pour", "blancos", "burbujas"][index] +
            ".webp)",
        }}
      />
      <div className="wineText">
        <p className="label">{t("wine_eyebrow")}</p>
        {home ? (
          <h2>
            {t("wine_title_1")} <em>{t("wine_title_2")}</em>
          </h2>
        ) : (
          <h1>
            {t("wine_title_1")} <em>{t("wine_title_2")}</em>
          </h1>
        )}
        <div className="choices">
          {names[lang as keyof typeof names].map((n, i) => (
            <button
              type="button"
              aria-pressed={i === index}
              key={n}
              onClick={() => set(i)}
            >
              {n}
            </button>
          ))}
        </div>
        <Link
          onClick={onJump}
          className="pill"
          href={(home ? "/vinos" : "") + "#" + group}
        >
          {home ? t("tab_wine") : ["Rioja", "Albariño", "Cava"][index]}{" "}
          <ArrowRight size={17} />
        </Link>
      </div>
      <div className="glassBox">
        <canvas data-wine={kinds[index]} ref={canvas} aria-hidden="true" />
        <div
          className="backup"
          style={{
            backgroundImage: "url(/tucho/images/wine/" + group + ".webp)",
          }}
        />
      </div>
    </div>
  );
}
