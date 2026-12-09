"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const nextTheme =
      root.dataset.theme === "branddark" ? "brandlight" : "branddark";

    root.dataset.theme = nextTheme;

    try {
      localStorage.setItem("site-theme", nextTheme);
    } catch {
      // The theme can still change for the current page.
    }
  }

  return (
    <button
      type="button"
      className="btn btn-outline btn-sm rounded-full"
      onClick={toggleTheme}
    >
      <Moon size={16} aria-hidden="true" className="dark:hidden" />
      <Sun size={16} aria-hidden="true" className="hidden dark:inline-block" />
      <span className="dark:hidden">dark mode</span>
      <span className="hidden dark:inline">light mode</span>
    </button>
  );
}