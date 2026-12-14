"use client";

import React, { createContext, useContext, useState } from "react";

type Language = "hi" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  setLanguage: (l: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "hi",
  setLang: () => {},
  setLanguage: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("hi");

  const setLang = (l: Language) => setLangState(l);
  const toggleLang = () => setLangState((prev) => (prev === "hi" ? "en" : "hi"));

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, setLanguage: setLang, toggleLang }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}