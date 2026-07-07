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

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within AppProviders");
  return ctx;
}

export function useLang() {
  const ctx = React.useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within AppProviders");
  return ctx;
}
