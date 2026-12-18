"use client";
import { useState } from "react";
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
  const prefix = wine ? "wine" : "menu";
  const groups = wine
    ? wineGroups.map((g) => ({
        id: g.id,
        title: g.title[key],
        items: g.wines.map((w) => ({ ...w, desc: "" })),
        image: "",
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
  return (
    <main className="listing">
      <div className="mast">
        <div>
          <p className="label">{t(prefix + "_eyebrow")}</p>
          <h1>
            {t(prefix + "_title_1")} <em>{t(prefix + "_title_2")}</em>
          </h1>
        </div>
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
      <nav>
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
            <h2>{g.title}</h2>
            {g.image && (
              <figure>
                <Image fill src={"/tucho/images/" + g.image + ".jpg"} alt="" />
              </figure>
            )}
          </aside>
          <ul>
            {g.items.map((item) => (
              <li key={item.name}>
                <div>
                  {item.name}
                  {item.desc && <small>{item.desc}</small>}
                </div>
                <b>{item.price}</b>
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
    </main>
  );
}
