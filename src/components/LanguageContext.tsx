"use client";

import React, {
  createContext,
  useContext,
  useSyncExternalStore,
  useEffect,
  ReactNode,
} from "react";
import { uiTranslations } from "@/lib/i18n";

type LanguageContextType = {
  lang: string;
  setLang: (lang: string) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

let current: string | undefined;
function readLanguage() {
  if (current) return current;
  try {
    const saved = localStorage.getItem("tucho.language");
    if (saved && Object.hasOwn(uiTranslations, saved)) return saved;
  } catch {}
  return "es";
}
function subscribe(notify: () => void) {
  window.addEventListener("tucho-language", notify);
  return () => window.removeEventListener("tucho-language", notify);
}
function setLang(value: string) {
  current = value;
  try {
    localStorage.setItem("tucho.language", value);
  } catch {}
  window.dispatchEvent(new Event("tucho-language"));
}
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const lang = useSyncExternalStore(subscribe, readLanguage, () => "es");
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string) => {
    return uiTranslations[lang]?.[key] || uiTranslations["es"][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
