"use client";

import { useSyncExternalStore } from "react";
import type { ThemeMode } from "@/contracts/site";
import { SITE_STORAGE_KEY } from "@/contracts/site";
import { applyTheme, parseThemeMode, persistTheme } from "@/lib/theme";
import { MoonIcon, SunIcon } from "@/components/ui/icons";

const themeListeners = new Set<() => void>();

function subscribeTheme(onStoreChange: () => void): () => void {
  themeListeners.add(onStoreChange);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === SITE_STORAGE_KEY) {
      applyTheme(parseThemeMode(event.newValue));
      onStoreChange();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    themeListeners.delete(onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getThemeSnapshot(): ThemeMode {
  return parseThemeMode(document.documentElement.getAttribute("data-theme"));
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

function notifyThemeListeners() {
  for (const listener of themeListeners) {
    listener();
  }
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const isDark = theme === "dark";

  function handleToggle() {
    const next: ThemeMode = isDark ? "light" : "dark";
    applyTheme(next);
    persistTheme(next);
    notifyThemeListeners();
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-border bg-surface px-3 py-2 font-sans text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-muted"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
