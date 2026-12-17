"use client";

import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function getServerThemeSnapshot(): Theme | null {
  return null;
}

/**
 * Pill-shaped dark/light toggle. The choice is persisted to localStorage
 * (key `vv-theme`) and applied to <html data-theme="...">, which the
 * design-system stylesheet uses to switch palettes. The early
 * `#vv-theme-init` script in the root layout applies the saved theme
 * before first paint.
 */
export default function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const toggle = () => {
    const next: Theme = getThemeSnapshot() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("vv-theme", next);
    } catch {
      /* ignore storage errors (private mode etc.) */
    }
  };

  const title =
    theme === null
      ? "Toggle color theme"
      : theme === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode";

  return (
    <button
      type="button"
      className="vv-toggle"
      onClick={toggle}
      aria-label="Toggle color theme"
      title={title}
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
