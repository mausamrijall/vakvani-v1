"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

/**
 * Pill-shaped dark/light toggle. The choice is persisted to localStorage
 * (key `vv-theme`) and applied to <html data-theme="...">, which the
 * design-system stylesheet uses to switch palettes. The early
 * `#vv-theme-init` script in the root layout applies the saved theme
 * before first paint.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document === "undefined") return "dark";
    const saved = document.documentElement.getAttribute("data-theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("vv-theme", theme);
    } catch {
      /* ignore storage errors (private mode etc.) */
    }
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <button
      type="button"
      className="vv-toggle"
      onClick={toggle}
      aria-label="Toggle color theme"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="vv-toggle__thumb" />
      <span className="vv-toggle__icon">
        <i className="fa-solid fa-sun" />
      </span>
      <span className="vv-toggle__icon">
        <i className="fa-solid fa-moon" />
      </span>
    </button>
  );
}
