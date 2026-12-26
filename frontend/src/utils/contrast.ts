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

/**
 * Returns the WCAG contrast ratio between two hex colors (range: 1 to 21).
 */
export function contrastRatio(foreground: string, background: string): number {
  const l1 = relativeLuminance(foreground);
  const l2 = relativeLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Core v2 dark theme color constants mirrored in `src/index.css`.
 * Keeping them here lets Vitest verify contrast automatically.
 */
export const TOKENS_DARK = {
  bgBase: "#101014",
  bgSurface: "#16161C",
  bgSurfaceRaised: "#1C1C24",
  textPrimary: "#F2F2F5",
  textMuted: "#A3A3AF",
  lime: "#B7F34A",
  textOnLime: "#101014",
  violet: "#8057FF",
  violetText: "#B7A2FF",
  // Verified for >= 4.5:1 with pure white (#FFFFFF) text across the entire gradient.
  ctaStart: "#5E3CE0",
  ctaEnd: "#BC2E29",
  white: "#FFFFFF",
} as const;
