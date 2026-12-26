import { describe, expect, it } from "vitest";
import { chooseQualityTier, stepDownTier, TIER_SETTINGS } from "@/scenes/quality";

describe("chooseQualityTier", () => {
  it("returns 'off' when webgl is unavailable even if fps is high", () => {
    expect(
      chooseQualityTier({ webgl: false, reducedMotion: false, userReduced: false, fps: 60 }),
    ).toBe("off");
  });

  it("returns 'off' when reducedMotion is true even if fps is high", () => {
    expect(
      chooseQualityTier({ webgl: true, reducedMotion: true, userReduced: false, fps: 60 }),
    ).toBe("off");
  });

  it("returns 'off' when userReduced is true even if fps is high", () => {
    expect(
      chooseQualityTier({ webgl: true, reducedMotion: false, userReduced: true, fps: 60 }),
    ).toBe("off");
  });

  it("defaults to 'high' when no fps measurement is provided", () => {
    expect(
      chooseQualityTier({ webgl: true, reducedMotion: false, userReduced: false }),
    ).toBe("high");
  });

  it("maps measured fps to low (<35), medium (<50), and high (>=50)", () => {
    expect(
      chooseQualityTier({ webgl: true, reducedMotion: false, userReduced: false, fps: 30 }),
    ).toBe("low");
    expect(
      chooseQualityTier({ webgl: true, reducedMotion: false, userReduced: false, fps: 45 }),
    ).toBe("medium");
    expect(
      chooseQualityTier({ webgl: true, reducedMotion: false, userReduced: false, fps: 60 }),
    ).toBe("high");
  });

  it("defines expected particle, helix, and DPR budgets per tier", () => {
    expect(TIER_SETTINGS.high).toEqual({ particles: 1800, helixSteps: 72, maxDpr: 1.5 });
    expect(TIER_SETTINGS.medium).toEqual({ particles: 1000, helixSteps: 56, maxDpr: 1.25 });
    expect(TIER_SETTINGS.low).toEqual({ particles: 500, helixSteps: 40, maxDpr: 1 });
  });

  it("only steps quality down, never back up", () => {
    expect(stepDownTier("high", "medium")).toBe("medium");
    expect(stepDownTier("medium", "low")).toBe("low");
    expect(stepDownTier("low", "high")).toBe("low");
    expect(stepDownTier("medium", "high")).toBe("medium");
  });
});
