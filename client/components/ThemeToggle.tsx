"use client";

import { useEffect, useState } from "react";

function applyTheme(isDark: boolean) {
  const el = document.documentElement;
  el.classList.toggle("dark", isDark);
  el.setAttribute("data-theme", isDark ? "dark" : "light");
  el.style.colorScheme = isDark ? "dark" : "light";
}

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = saved ? saved === "dark" : prefersDark;
    applyTheme(nextDark);
    const id = window.setTimeout(() => setIsDark(nextDark), 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleToggle = () => {
    const next = !isDark;
    setIsDark(next);
    applyTheme(next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isDark}
      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
    >
      {isDark ? "Light" : "Dark"}
    </button>
  );
}
