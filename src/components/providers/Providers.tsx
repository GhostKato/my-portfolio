"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { DICTIONARY, Locale } from "@/data/profile";

interface LocaleContextType {
  locale: Locale;
  setLocale: (lang: Locale) => void;
  t: (typeof DICTIONARY)[Locale];
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

const emptySubscribe = () => () => {};

export function Providers({ children }: { children: React.ReactNode }) {
  const [overrideLocale, setOverrideLocale] = useState<Locale | null>(null);

  const savedLocale = useSyncExternalStore(
    emptySubscribe,
    (): Locale => {
      const saved = localStorage.getItem("portfolio-locale");
      return saved === "ua" ? "ua" : "en";
    },
    (): Locale => "en",
  );

  const locale: Locale = overrideLocale ?? savedLocale;

  useEffect(() => {
    document.documentElement.lang = locale === "ua" ? "uk" : "en";
  }, [locale]);

  const setLocale = (lang: Locale) => {
    setOverrideLocale(lang);
    localStorage.setItem("portfolio-locale", lang);
  };

  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem>
      <LocaleContext.Provider
        value={{
          locale,
          setLocale,
          t: DICTIONARY[locale],
        }}
      >
        {children}
      </LocaleContext.Provider>
    </NextThemesProvider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within Providers");
  }
  return context;
}
