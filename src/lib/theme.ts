import { SITE_STORAGE_KEY, type ThemeMode } from "@/contracts/site";

export function parseThemeMode(value: unknown): ThemeMode {
  return value === "dark" ? "dark" : "light";
}

export function readStoredTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "light";
  }

  try {
    return parseThemeMode(window.localStorage.getItem(SITE_STORAGE_KEY));
  } catch {
    return "light";
  }
}

export function applyTheme(mode: ThemeMode): void {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.setAttribute("data-theme", mode);
  document.documentElement.style.colorScheme = mode;
}

export function persistTheme(mode: ThemeMode): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(SITE_STORAGE_KEY, mode);
  } catch {
    // ignore storage access restrictions in private browsing modes
  }
}
