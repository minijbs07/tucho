"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { cn } from "@/lib/utils";

const languages = [{ code: "es", label: "ES" }, { code: "en", label: "EN" }, { code: "de", label: "DE" }, { code: "fr", label: "FR" }];

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const isHome = pathname === "/" || pathname === "/tucho" || pathname === "/tucho/";
  const light = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-[60] transition-all duration-500", menuOpen ? "bg-transparent text-white" : light ? "bg-transparent text-white" : "border-b border-[#102c2a]/10 bg-[#f3efe6]/95 text-[#102c2a] backdrop-blur-xl")}>
      <div className="container-shell flex h-[var(--nav-height)] items-center justify-between">
        <Link href="/" onClick={close} className="relative z-[62] flex items-baseline gap-2" aria-label="La Tucho, inicio">
          <span className="font-serif text-[1.65rem] font-semibold leading-none tracking-[-.03em]">La Tucho</span>
          <span className={cn("hidden text-[.58rem] font-bold uppercase tracking-[.18em] sm:block", light ? "text-white/60" : "text-[#d95137]")}>Santander</span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          <Link href="/carta" className="text-xs font-bold uppercase tracking-[.15em] transition-colors hover:text-[#d95137]">{t("tab_menu")}</Link>
          <Link href="/vinos" className="text-xs font-bold uppercase tracking-[.15em] transition-colors hover:text-[#d95137]">{t("tab_wine")}</Link>
          <Link href="/reservas" className={cn("inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[.13em] transition", light ? "bg-white text-[#102c2a] hover:bg-[#e7684f] hover:text-white" : "bg-[#102c2a] text-white hover:bg-[#d95137]")}>
            <Phone className="h-3.5 w-3.5" /> {t("book_table")}
          </Link>
          <div className="relative">
            <button type="button" aria-label="Cambiar idioma" aria-expanded={langOpen} onClick={() => setLangOpen((value) => !value)} className="flex items-center gap-1 text-xs font-bold uppercase tracking-[.15em]">
              {lang}<ChevronDown className="h-3.5 w-3.5" />
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute right-0 top-8 grid min-w-20 overflow-hidden rounded-xl border border-[#102c2a]/10 bg-[#faf8f3] p-1 text-[#102c2a] shadow-xl">
                  {languages.map((language) => <button key={language.code} onClick={() => { setLang(language.code); setLangOpen(false); }} className={cn("rounded-lg px-3 py-2 text-left text-xs font-bold", lang === language.code ? "bg-[#102c2a] text-white" : "hover:bg-[#102c2a]/5")}>{language.label}</button>)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <button type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)} className="relative z-[62] grid h-11 w-11 place-items-center rounded-full border border-current/20 md:hidden">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: .55, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 z-[59] flex min-h-[100svh] flex-col bg-[#102c2a] px-6 pb-24 pt-28 text-white">
            <nav aria-label="Navegación móvil" className="grid gap-1">
              {[["/", t("tab_home")], ["/carta", t("tab_menu")], ["/vinos", t("tab_wine")], ["/reservas", t("book_table")]].map(([href, label], index) => (
                <motion.div key={href} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .12 + index * .06 }}>
                  <Link href={href} onClick={close} className="flex items-center justify-between border-b border-white/15 py-4 font-serif text-[clamp(2.2rem,12vw,4rem)] leading-none">
                    {label}<span className="font-sans text-xs text-[#e7684f]">0{index + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto flex items-end justify-between gap-4 pt-10">
              <div><p className="mb-3 text-[.62rem] font-bold uppercase tracking-[.18em] text-white/45">{t("menu_language")}</p><div className="flex gap-2">{languages.map((language) => <button key={language.code} onClick={() => setLang(language.code)} className={cn("h-10 w-10 rounded-full border text-xs font-bold", lang === language.code ? "border-[#e7684f] bg-[#e7684f]" : "border-white/20")}>{language.label}</button>)}</div></div>
              <p className="text-right text-xs leading-relaxed text-white/55">San Román, 12<br />Corbán · Santander</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
