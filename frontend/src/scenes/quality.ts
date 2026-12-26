export type QualityTier = "high" | "medium" | "low" | "off";
export type ActiveQualityTier = Exclude<QualityTier, "off">;

export interface TierSetting {
  particles: number;
  helixSteps: number;
  maxDpr: number;
}

export const TIER_SETTINGS: Record<ActiveQualityTier, TierSetting> = {
  high: { particles: 1800, helixSteps: 72, maxDpr: 1.5 },
  medium: { particles: 1000, helixSteps: 56, maxDpr: 1.25 },
  low: { particles: 500, helixSteps: 40, maxDpr: 1 },
};

export interface QualityInput {
  webgl: boolean;
  reducedMotion: boolean;
  userReduced: boolean;
  fps?: number;
}

/**
 * Selects the appropriate rendering quality tier for the current device and
 * user preferences.
 *
 * Returning `"off"` switches the hero to the static SVG fallback.
 */
export function chooseQualityTier({
  webgl,
  reducedMotion,
  userReduced,
  fps,
}: QualityInput): QualityTier {
  if (!webgl || reducedMotion || userReduced) {
    return "off";
  }

  if (fps === undefined) {
    return "high";
  }

  if (fps < 35) {
    return "low";
  }

  if (fps < 50) {
    return "medium";
  }

  return "high";
}

const TIER_ORDER: Record<ActiveQualityTier, number> = {
  low: 0,
  medium: 1,
  high: 2,
};

/**
 * Steps quality down if `candidate` is lower than `current`, never back up.
 * This prevents jarring flicker if frame rate hovers near a threshold.
 */
export function stepDownTier(
  current: ActiveQualityTier,
  candidate: ActiveQualityTier,
): ActiveQualityTier {
  return TIER_ORDER[candidate] < TIER_ORDER[current] ? candidate : current;
}
