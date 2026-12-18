"use client";
import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { house } from "@/lib/house";
import { menuData, LocalizedText } from "@/lib/data";

export function plate(id: string) {
  return "/tucho/images/dishes/" + id + ".webp";
}
const notes = {
  es: "Imagen orientativa creada con IA. La presentación puede variar.",
  en: "AI illustration. Actual presentation may vary.",
  fr: "Illustration générée par IA. La présentation peut varier.",
  de: "KI-Abbildung. Das Gericht kann anders angerichtet sein.",
};
export default function DishViewer({
  ids,
  initial,
  origin,
  close,
}: {
  ids: string[];
  initial: string;
  origin: HTMLElement;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { lang, t } = useLanguage(),
    c = house(lang),
    key = lang as keyof LocalizedText;
  const [index, select] = useState(ids.indexOf(initial));
  const dish = menuData.find((d) => d.id === ids[index])!;
  const direction = useRef(0),
    start = useRef(0);
  function step(n: number) {
    direction.current = n;
    select((i) => (i + ids.length + n) % ids.length);
  }
  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
      node.close();
      origin.focus({ preventScroll: true });
    };
  }, [origin]);
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const photo = dialog.current!.querySelector("img")!;
    const a = origin.querySelector("img")!.getBoundingClientRect(),
      b = photo.getBoundingClientRect();
    const side = direction.current;
    const transform = side
      ? "translate3d(" +
        side * 75 +
        "%,0,0) rotate(" +
        side * 70 +
        "deg) scale(.5)"
      : "translate3d(" +
        (a.left + a.width / 2 - b.left - b.width / 2) +
        "px," +
        (a.top + a.height / 2 - b.top - b.height / 2) +
        "px,0) rotate(-95deg) scale(" +
        a.width / b.width +
        ")";
    photo.animate(
      [
        { transform, opacity: side ? 0 : 1 },
        { transform: "scale(1.035) rotate(3deg)", opacity: 1, offset: 0.77 },
        { transform: "none" },
      ],
      {
        duration: side ? 490 : 720,
        easing: "cubic-bezier(.18,.73,.19,1)",
        fill: "backwards",
      },
    );
  }, [index, origin]);
  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-labelledby="dishTitle"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <article
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const diff = start.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 60) step(Math.sign(diff));
        }}
      >
        <button className="dismiss" aria-label={c.close} onClick={close}>
          <X />
        </button>
        <div className="dishPhoto">
          <Image
            key={dish.id}
            src={plate(dish.id)}
            width={420}
            height={420}
            loading="eager"
            alt={dish.name[key]}
          />
        </div>
        <div className="dishInfo">
          <div key={dish.id} aria-live="polite">
            <p className="label">
              {t("menu_section_" + dish.category)} · {index + 1} / {ids.length}
            </p>
            <h2 id="dishTitle">{dish.name[key]}</h2>
            {dish.desc && <p>{dish.desc[key]}</p>}
            <strong>{dish.price}</strong>
          </div>
          <div className="dishActions">
            <Link href="/reservas" className="pill" onClick={close}>
              {c.book}
              <ArrowUpRight size={17} />
            </Link>
            {ids.length > 1 && (
              <>
                <button aria-label={c.prev} onClick={() => step(-1)}>
                  <ArrowLeft />
                </button>
                <button aria-label={c.next} onClick={() => step(1)}>
                  <ArrowRight />
                </button>
              </>
            )}
          </div>
          <small>{notes[key]}</small>
        </div>
      </article>
    </dialog>
  );
}
