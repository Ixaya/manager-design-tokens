/**
 * WCAG 2.2 contrast arithmetic.
 *
 * The formula is the one in WCAG 2.2 relative luminance: sRGB channels are
 * linearised, weighted 0.2126/0.7152/0.0722, and the ratio is
 * (Llight + 0.05) / (Ldark + 0.05).
 */

export function luminance(hex) {
  const clean = hex.replace('#', '');
  const channels = [0, 2, 4].map((offset) => parseInt(clean.slice(offset, offset + 2), 16) / 255);
  const [r, g, b] = channels.map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(foreground, background) {
  const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

export const isHex = (value) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
