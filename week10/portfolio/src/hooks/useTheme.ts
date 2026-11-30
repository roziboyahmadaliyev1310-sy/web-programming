"use client";

import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

function readInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch { /* Use the system preference when storage is unavailable. */ }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const initial = readInitialTheme();
    setTheme(initial);
    try { localStorage.setItem("theme", initial); }
    catch { /* The active page can still use its theme without storage. */ }

    const syncTheme = (event: StorageEvent) => {
      if (event.key === "theme" && (event.newValue === "light" || event.newValue === "dark")) {
        setTheme(event.newValue);
      }
    };
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try { localStorage.setItem("theme", nextTheme); }
    catch { /* The current page theme still works when storage is unavailable. */ }
  }

  return { theme, toggleTheme };
}
