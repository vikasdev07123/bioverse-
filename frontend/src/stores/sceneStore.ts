import { create } from "zustand";
import type { QualityTier } from "@/scenes/quality";

export const DIVE_TIMEOUT_MS = 900;

export type DiveRunner = () => Promise<void>;

interface SceneState {
  tier: QualityTier;
  ready: boolean;
  reducedMotion: boolean;
  isDiving: boolean;
  overlayOpacity: number;
  diveRunner: DiveRunner | null;

  setTier: (tier: QualityTier) => void;
  setReady: (ready: boolean) => void;
  setReducedMotion: (reducedMotion: boolean) => void;
  setOverlayOpacity: (opacity: number) => void;
  registerDiveRunner: (runner: DiveRunner | null) => void;
  resetDive: () => void;
  dive: () => Promise<void>;
}

/**
 * Coordinates the optional camera "dive" animation between the 3D landing scene
 * and navigation controls (search box and example gene chips).
 */
export const useSceneStore = create<SceneState>((set, get) => ({
  tier: "off",
  ready: false,
  reducedMotion: false,
  isDiving: false,
  overlayOpacity: 0,
  diveRunner: null,

  setTier: (tier) => set({ tier }),
  setReady: (ready) => set({ ready }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setOverlayOpacity: (overlayOpacity) => set({ overlayOpacity }),
  registerDiveRunner: (diveRunner) => set({ diveRunner }),
  resetDive: () => set({ isDiving: false, overlayOpacity: 0 }),

  dive: () => {
    const { tier, ready, reducedMotion, isDiving, diveRunner } = get();

    // Ignore duplicate calls while a dive is already running.
    if (isDiving) {
      return Promise.resolve();
    }

    // Skip immediately when 3D is off, not ready, or user prefers reduced motion.
    if (tier === "off" || !ready || reducedMotion || !diveRunner) {
      return Promise.resolve();
    }

    set({ isDiving: true });

    return new Promise<void>((resolve) => {
      let settled = false;

      const finish = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timerId);
        resolve();
      };

      // Hard safety timeout so search navigation can never get stuck.
      const timerId = window.setTimeout(finish, DIVE_TIMEOUT_MS);

      Promise.resolve()
        .then(() => diveRunner())
        .then(finish, finish);
    });
  },
}));
