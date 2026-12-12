"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

export type Lang = "en" | "id";

const STORAGE_KEY = "portfolio:lang";
let currentLang: Lang = "en";
let initialized = false;
const listeners = new Set<() => void>();

function ensureInit() {
  if (initialized || typeof window === "undefined") return;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "id") {
      currentLang = saved;
    }
  } catch {
    /* storage blocked */
  }
  initialized = true;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Lang {
  ensureInit();
  return currentLang;
}

function getServerSnapshot(): Lang {
  return "en";
}

function updateLang(next: Lang) {
  currentLang = next;
  initialized = true;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const toggleLang = () => updateLang(lang === "en" ? "id" : "en");

  return (
    <LanguageContext.Provider value={{ lang, setLang: updateLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center rounded-md border border-border/70 bg-background/60 backdrop-blur-sm p-0.5 text-xs font-mono",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={cn(
          "px-2 py-1 rounded-sm transition-colors cursor-can-hover",
          lang === "en"
            ? "bg-primary text-primary-foreground font-semibold"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("id")}
        className={cn(
          "px-2 py-1 rounded-sm transition-colors cursor-can-hover",
          lang === "id"
            ? "bg-primary text-primary-foreground font-semibold"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        ID
      </button>
    </div>
  );
}
