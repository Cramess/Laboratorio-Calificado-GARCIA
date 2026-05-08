import React, { useEffect, useState } from "react";

function ThemeToggle() {
  const [mode, setMode] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    const root = document.documentElement;
    const isDark = mode === "dark";
    root.classList.toggle("dark", isDark);
    localStorage.setItem("theme", mode);
  }, [mode]);

  return (
    <button
      type="button"
      onClick={() => setMode((current) => (current === "light" ? "dark" : "light"))}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
      aria-label="Alternar tema"
    >
      {mode === "dark" ? "☀️" : "🌙"}
    </button>
  );
}

export default ThemeToggle;
