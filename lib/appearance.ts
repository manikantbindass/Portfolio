"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-palette"],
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
