import { describe, expect, it } from "vitest";
import { contrastRatio, TOKENS_DARK } from "@/utils/contrast";

describe("v2 design token WCAG AA contrast (>= 4.5:1)", () => {
  it("meets AA contrast for primary, muted, lime, and light violet text on dark background", () => {
    expect(contrastRatio(TOKENS_DARK.textPrimary, TOKENS_DARK.bgBase)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(TOKENS_DARK.textMuted, TOKENS_DARK.bgBase)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(TOKENS_DARK.lime, TOKENS_DARK.bgBase)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(TOKENS_DARK.violetText, TOKENS_DARK.bgBase)).toBeGreaterThanOrEqual(4.5);
  });

  it("meets AA contrast for text-on-lime over lime", () => {
    expect(contrastRatio(TOKENS_DARK.textOnLime, TOKENS_DARK.lime)).toBeGreaterThanOrEqual(4.5);
  });

  it("meets AA contrast for white text on both primary CTA gradient stops", () => {
    expect(contrastRatio(TOKENS_DARK.white, TOKENS_DARK.ctaStart)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(TOKENS_DARK.white, TOKENS_DARK.ctaEnd)).toBeGreaterThanOrEqual(4.5);
  });
});
