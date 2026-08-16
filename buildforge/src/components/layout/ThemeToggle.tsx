"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("buildforge:theme") as "dark" | "light" | null;
    const initial = stored ?? "dark";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initializing from localStorage on mount
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
    setMounted(true);
     
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("buildforge:theme", next);
  }

  if (!mounted) return <div className="w-[68px] h-8" aria-hidden="true" />;

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="relative w-[68px] h-8 rounded-full border border-[var(--bf-border)] bg-[var(--bf-surface-2)] flex items-center px-1 transition-colors"
    >
      <span
        className="absolute top-1 h-6 w-6 rounded-full bg-[var(--bf-teal)] transition-transform duration-200 flex items-center justify-center text-[11px]"
        style={{ transform: theme === "dark" ? "translateX(0px)" : "translateX(34px)" }}
      >
        {theme === "dark" ? "🌙" : "☀"}
      </span>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
