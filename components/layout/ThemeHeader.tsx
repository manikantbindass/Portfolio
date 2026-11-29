"use client";
import { useRef } from "react";
import { useDarkMode, usePortfolioPalette, type PortfolioPalette } from "@/lib/appearance";
import TopBar from "./TopBar";

export default function ThemeHeader() {
  const dark = useDarkMode();
  const palette = usePortfolioPalette();
  const lastBasePalette = useRef<Exclude<PortfolioPalette, "premium">>("warm");

  function toggleMode() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  function setPalette(next: PortfolioPalette) {
    document.documentElement.dataset.palette = next;
    try {
      localStorage.setItem("portfolio-palette", next);
    } catch {}
  }

  function togglePremium() {
    if (palette === "premium") {
      let previousPalette = lastBasePalette.current;
      try {
        const savedBase = localStorage.getItem("portfolio-base-palette");
        if (savedBase === "classic" || savedBase === "warm") previousPalette = savedBase;
      } catch {}
      setPalette(previousPalette);
      return;
    }

    lastBasePalette.current = palette;
    try {
      localStorage.setItem("portfolio-base-palette", palette);
    } catch {}
    setPalette("premium");
  }

  return (
    <TopBar
      dark={dark}
      palette={palette}
      toggleMode={toggleMode}
      togglePalette={() => setPalette(palette === "warm" ? "classic" : "warm")}
      togglePremium={togglePremium}
    />
  );
}
