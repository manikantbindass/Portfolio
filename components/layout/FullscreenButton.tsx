"use client";

import { useState, useSyncExternalStore } from "react";
import { Maximize, Minimize } from "lucide-react";

function subscribe(onChange: () => void) {
  document.addEventListener("fullscreenchange", onChange);
  return () => document.removeEventListener("fullscreenchange", onChange);
}

function readFullscreen() {
  if (document.fullscreenElement === document.documentElement) return "active";
  return document.fullscreenEnabled && typeof document.documentElement.requestFullscreen === "function"
    ? "available"
    : "unavailable";
}

export default function FullscreenButton() {
  const fullscreen = useSyncExternalStore(subscribe, readFullscreen, () => "unavailable");
  const [error, setError] = useState(false);

  if (fullscreen === "unavailable") return null;

  const active = fullscreen === "active";
  const label = active ? "Exit fullscreen" : "Enter fullscreen";

  async function toggleFullscreen() {
    setError(false);
    try {
      if (document.fullscreenElement === document.documentElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen({ navigationUI: "hide" });
      }
    } catch {
      setError(true);
    }
  }

  return (
    <>
      <button
        type="button"
        className="icon-button fullscreen-toggle"
        aria-label={label}
        title={active ? `${label} (Esc)` : label}
        onClick={toggleFullscreen}
      >
        {active ? <Minimize size={18} aria-hidden="true" /> : <Maximize size={18} aria-hidden="true" />}
      </button>
      {error && <span className="fullscreen-status" role="status">Fullscreen could not be changed. Please try again.</span>}
    </>
  );
}
