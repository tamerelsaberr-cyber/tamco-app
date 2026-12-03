"use client";
import React, { createContext, useContext } from "react";

const TamcoLangContext = createContext<{ lang: "ar"; setLang: (l: "ar") => void }>({ lang: "ar", setLang: () => {} });
export const useTamcoLang = () => useContext(TamcoLangContext);

export function TamcoLanguageProvider({ children }: { children: React.ReactNode }) {
  return (
    <TamcoLangContext.Provider value={{ lang: "ar", setLang: () => {} }}>
      {children}
    </TamcoLangContext.Provider>
  );
}

