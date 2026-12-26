import { useEffect, useState } from "react";

const STORAGE_KEY = "bioverse.reduceEffects";

export function detectPrefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

function readStoredPreference(): boolean | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "true") return true;
    if (raw === "false") return false;
    return null;
  } catch {
    return null;
  }
}

function writeStoredPreference(value: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

/**
 * Manages the user's "Reduce effects" preference with localStorage persistence
 * and safe defaults matching `prefers-reduced-motion`.
 */
export function useReducedEffects() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(detectPrefersReducedMotion);
  const [userReduced, setUserReduced] = useState<boolean>(() => {
    const stored = readStoredPreference();
    if (stored !== null) return stored;
    return detectPrefersReducedMotion();
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  function toggleUserReduced() {
    setUserReduced((prev) => {
      const next = !prev;
      writeStoredPreference(next);
      return next;
    });
  }

  return {
    reducedMotion,
    userReduced,
    toggleUserReduced,
  };
}
