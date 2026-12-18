"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Globe2, ChevronDown, Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { house } from "@/lib/house";
export function Brand() {
  return (
    <Link href="/" className="brand">
      <svg
        viewBox="0 0 90 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M3 22Q29 -6 69 20L86 9 82 22 86 35 69 24Q30 49 3 22ZM18 12Q30 21 18 32M27 9L46 3 51 12M28 34L42 40 48 32M3 22L11 24M24 21Q46 18 69 22" />
        <circle cx="14" cy="19" r="2" fill="currentColor" />
        {[28, 34, 40, 46, 52, 58].map((x, i) => (
          <path
            key={x}
            strokeWidth="1.5"
            d={`M${x} ${12 + i}l5 ${7 - i}m-5 5l5 ${7 - i}`}
          />
        ))}
      </svg>
      La Tucho
    </Link>
  );
}
export default function Navbar() {
  const { lang, t, setLang } = useLanguage(),
    c = house(lang),
    path = usePathname();
  const [open, toggle] = useState(false);
  const links = [
    ["/", t("tab_home")],
    ["/carta", t("tab_menu")],
    ["/vinos", t("tab_wine")],
    ["/#casa", c.story],
    ["#contacto", c.contact],
  ];
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) toggle(false);
      }}
    >
      <Brand />
      <nav className={open ? "open" : ""}>
        {links.map(([href, title]) => (
          <Link
            aria-current={
              (path.replace(/\/$/, "") || "/") === href ? "page" : undefined
            }
            key={href}
            href={href}
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className="actions">
        <label>
          <Globe2 size={17} />
          {lang.toUpperCase()}
          <ChevronDown size={14} />
          <select
            aria-label={t("menu_language")}
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            {Object.entries({
              es: "Español",
              en: "English",
              fr: "Français",
              de: "Deutsch",
            }).map(([v, n]) => (
              <option key={v} value={v}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <Link className="pill" href="/reservas">
          {c.book}
          <ArrowUpRight size={17} />
        </Link>
        <button
          aria-expanded={open}
          aria-label={open ? c.close : "Menu"}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
