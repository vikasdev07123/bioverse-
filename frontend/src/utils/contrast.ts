/**
 * WCAG 2.1 relative luminance and contrast ratio helpers.
 * Used in unit tests to guarantee every design token pair meets AA (>= 4.5:1).
 */

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : clean;

  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    throw new Error(`Invalid hex color: "${hex}"`);
  }

  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function channelToLinear(value: number): number {
  const s = value / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channelToLinear(r) + 0.7152 * channelToLinear(g) + 0.0722 * channelToLinear(b);
}

export function contrastRatio(foreground: string, background: string): number {
  const l1 = relativeLuminance(foreground);
  const l2 = relativeLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Core scientific SaaS color constants mirrored in `src/index.css`.
 */
export const TOKENS_DARK = {
  bgBase: "#0C1110",
  bgSurface: "#121917",
  bgSurfaceRaised: "#18211E",
  textPrimary: "#EDF1EF",
  textMuted: "#8FA099",
  lime: "#9FC96B",
  textOnLime: "#0C1110",
  violet: "#9B8EC4",
  violetText: "#B9AFE0",
  cyan: "#67B7C2",
  ctaStart: "#24574A",
  ctaEnd: "#1E4B59",
  white: "#FFFFFF",
} as const;
