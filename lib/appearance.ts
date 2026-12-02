"use client";

import { useSyncExternalStore } from "react";
import { defaultOliveTypography, oliveTypography, oliveTypographyKey, type OliveTypography } from "./olive-typography";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-palette", "data-olive-type"],
  });
  return () => observer.disconnect();
}

export function useDarkMode() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => true,
  );
}

export type PortfolioPalette = "classic" | "warm" | "premium";

function readPalette(): PortfolioPalette {
  const palette = document.documentElement.dataset.palette;
  return palette === "classic" || palette === "premium" ? palette : "warm";
}

export function usePortfolioPalette() {
  return useSyncExternalStore(
    subscribe,
    readPalette,
    (): PortfolioPalette => "warm",
  );
}

export function useOliveTypography() {
  return useSyncExternalStore(
    subscribe,
    () => oliveTypography.find(({ id }) => id === document.documentElement.dataset.oliveType)?.id ?? defaultOliveTypography,
    () => defaultOliveTypography,
  );
}

export function setOliveTypography(typography: OliveTypography) {
  document.documentElement.dataset.oliveType = typography;
  try {
    localStorage.setItem(oliveTypographyKey, typography);
  } catch {}
}
