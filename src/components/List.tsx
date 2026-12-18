"use client";
import ItemViewer, { plate } from "./ItemViewer";
import { Bottle } from "./Pour";
import { Plus } from "lucide-react";
import { Cellar } from "./Cellar";
import Scallops from "./Scallops";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { wineGroups, menuData, LocalizedText } from "@/lib/data";
import { useLanguage } from "./LanguageContext";
import { house } from "@/lib/house";
const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
export default function List({ wine = false }: { wine?: boolean }) {
  const { lang, t } = useLanguage(),
    c = house(lang),
    key = lang as keyof LocalizedText;
  const [query, search] = useState("");
  const [detail, show] = useState<{ id: string; origin: HTMLElement } | null>(
    null,
  );
  const prefix = wine ? "wine" : "menu";
  const groups = wine
    ? wineGroups.map((g) => ({
        id: g.id,
        title: g.title[key],
        items: g.wines.map((w) => ({ ...w, desc: "" })),
        image: "wine/" + g.id,
      }))
    : ["starters", "fish", "meats"].map((id, i) => ({
        id,
        title: t("menu_section_" + id),
        image: [
          "instagram/entrantes",
          "instagram/rodaballo",
          "restaurant/space-3",
        ][i],
        items: menuData
          .filter((m) => m.category === id)
          .map((m) => ({
            id: m.id,
            name: m.name[key],
            price: m.price,
            desc: m.desc?.[key],
          })),
      }));
  const visible = groups
    .map((g) => ({
      ...g,
      items: g.items.filter((i) =>
        normalize([g.title, i.name, i.desc].join(" ")).includes(
          normalize(query.trim()),
        ),
      ),
    }))
    .filter((g) => g.items.length);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = bar.current!;
    const links = Array.from(nav.querySelectorAll("a"));
    const sections = links.map((a) =>
      document.getElementById(a.hash.slice(1))!,
    );
    let last = -1;
    function track() {
      if (!links.length) return;
      let i = 0;
      while (
        i + 1 < sections.length &&
        sections[i + 1].getBoundingClientRect().top < innerHeight * 0.38
      )
        i++;
      if (i === last) return;
      links[last]?.removeAttribute("aria-current");
      links[i].setAttribute("aria-current", "location");
      nav.scrollLeft =
        links[i].offsetLeft - (nav.clientWidth - links[i].offsetWidth) / 2;
      last = i;
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => {
      window.removeEventListener("scroll", track);
      links[last]?.removeAttribute("aria-current");
    };
  }, [query, lang, wine]);
  return (
    <main className={wine ? "winePage" : "menuPage"}>
      {wine ? <Cellar onJump={() => search("")} /> : <Scallops compact />}
      <div className="listing">
        <div className="mast" id="buscar">
          <p className="label">
            {t(prefix + "_title_1")} {t(prefix + "_title_2")} ·{" "}
            {visible.reduce((sum, g) => sum + g.items.length, 0)}
          </p>
          <label>
            <Search size={20} />
            <input
              aria-label={c.search}
              placeholder={c.search}
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {query && (
              <button aria-label={c.clear} onClick={() => search("")}>
                <X size={18} />
              </button>
            )}
          </label>
        </div>
        <nav ref={bar}>
          {visible.map((g) => (
            <a href={"#" + g.id} key={g.id}>
              {g.title}
            </a>
          ))}
        </nav>
        {!visible.length && <p role="status">{c.empty}</p>}
        {visible.map((g) => (
          <section key={g.id} id={g.id}>
            <aside>
              <p className="label">
                0{groups.findIndex((i) => i.id === g.id) + 1} / 0{groups.length}
              </p>
              <h2>{g.title}</h2>
              {g.image && (
                <figure>
                  <Image
                    fill
                    src={"/tucho/images/" + g.image + (wine ? ".webp" : ".jpg")}
                    alt=""
                  />
                </figure>
              )}
            </aside>
            <ul>
              {g.items.map((item) => (
                <li key={item.name}>
                  <button
                    className="dishButton"
                    aria-haspopup="dialog"
                    onClick={(e) =>
                      show({ id: item.id, origin: e.currentTarget })
                    }
                  >
                    {wine ? (
                      <svg
                        className="wineThumb"
                        aria-hidden="true"
                        viewBox="-70 0 140 380"
                      >
                        <Bottle id={item.id} />
                      </svg>
                    ) : (
                      <Image
                        width={92}
                        height={92}
                        src={plate(item.id)}
                        alt=""
                      />
                    )}
                    <span>
                      {item.name}
                      {item.desc && <small>{item.desc}</small>}
                    </span>
                    <b>{item.price}</b>
                    <Plus size={19} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p>{t(wine ? "wine_footer_note" : "menu_footer")}</p>
        {!wine && <p>{t("menu_special_desc")}</p>}
        <div className="links">
          <Link className="pill" href="/reservas">
            {c.book}
            <ArrowRight />
          </Link>
          <Link href={wine ? "/carta" : "/vinos"}>
            {wine ? c.menu : t("menu_discover_cellar")}
          </Link>
        </div>
      </div>
      {detail && (
        <ItemViewer
          wine={wine}
          ids={visible.flatMap((g) => g.items.map((i) => i.id))}
          initial={detail.id}
          origin={detail.origin}
          close={() => show(null)}
        />
      )}
    </main>
  );
}
