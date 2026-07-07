"use client";

import * as React from "react";
import type { Language } from "@/lib/types";

// ---------------------------------------------------------------------------
// Theme (light/dark) — toggles the `.dark` class on <html>, persists choice.
// ---------------------------------------------------------------------------
type Theme = "light" | "dark";
interface ThemeCtx {
  theme: Theme;
  toggleTheme: () => void;
}
const ThemeContext = React.createContext<ThemeCtx | null>(null);

// ---------------------------------------------------------------------------
// Language (tr/en) — simple dictionary i18n.
// ---------------------------------------------------------------------------
interface LangCtx {
  lang: Language;
  setLang: (l: Language) => void;
}
const LangContext = React.createContext<LangCtx | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<Theme>("light");
  const [lang, setLangState] = React.useState<Language>("tr");

  React.useEffect(() => {
    const storedTheme = (localStorage.getItem("theme") as Theme) || "light";
    const storedLang = (localStorage.getItem("lang") as Language) || "tr";
    setTheme(storedTheme);
    setLangState(storedLang);
  }, []);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = React.useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    []
  );

  const setLang = React.useCallback((l: Language) => {
    setLangState(l);
    localStorage.setItem("lang", l);
    document.documentElement.lang = l;
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <LangContext.Provider value={{ lang, setLang }}>
        {children}
      </LangContext.Provider>
    </ThemeContext.Provider>
  );
}

// Degrade gracefully instead of throwing: if a component ever renders outside
// the provider (route-group boundaries, prefetch, standalone bundling), fall
// back to sane defaults rather than crashing the whole page.
const THEME_FALLBACK: ThemeCtx = { theme: "light", toggleTheme: () => {} };
const LANG_FALLBACK: LangCtx = { lang: "tr", setLang: () => {} };

export function useTheme() {
  return React.useContext(ThemeContext) ?? THEME_FALLBACK;
}

export function useLang() {
  return React.useContext(LangContext) ?? LANG_FALLBACK;
}
