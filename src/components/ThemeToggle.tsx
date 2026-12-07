"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "cortelo-theme";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted contexts.
    }
    setIsDark(nextDark);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="fixed right-2.5 top-1/2 z-50 -translate-y-1/2 sm:right-3.5 flex flex-col items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--glass)] px-2 py-2.5 text-[var(--text)] shadow-md backdrop-blur-xl transition-[transform,border-color,background-color,color] duration-200 hover:scale-105 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
    >
      {mounted && isDark ? (
        <Sun className="h-4 w-4 text-[var(--accent)]" />
      ) : (
        <Moon className="h-4 w-4 text-[var(--accent)]" />
      )}
      <span className="font-mono text-[9px] uppercase tracking-[0.16em] [writing-mode:vertical-rl]">
        {mounted && isDark ? "Light" : "Dark"}
      </span>
    </button>
  );
}
