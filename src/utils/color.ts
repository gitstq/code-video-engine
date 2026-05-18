/**
 * VideoForge Color Utilities
 * Functions for parsing, converting, and manipulating colors.
 */

import { ColorRGBA } from '../core/types';
import { clamp, roundTo } from './math';

/**
 * Convert a hex color string to an RGBA object.
 * Supports 3-digit (#RGB), 6-digit (#RRGGBB), and 8-digit (#RRGGBBAA) formats.
 * @param hex - Hex color string (with or without #)
 * @returns RGBA color object
 */
export function hexToRgba(hex: string): ColorRGBA {
  // Remove # prefix if present
  let cleanHex = hex.replace(/^#/, '');

  // Handle 3-digit hex
  if (cleanHex.length === 3) {
    cleanHex = cleanHex
      .split('')
      .map((c) => c + c)
      .join('');
  }

  // Handle 8-digit hex (with alpha)
  if (cleanHex.length === 8) {
    return {
      r: parseInt(cleanHex.substring(0, 2), 16),
      g: parseInt(cleanHex.substring(2, 4), 16),
      b: parseInt(cleanHex.substring(4, 6), 16),
      a: parseInt(cleanHex.substring(6, 8), 16) / 255,
    };
  }

  // Handle 6-digit hex
  if (cleanHex.length === 6) {
    return {
      r: parseInt(cleanHex.substring(0, 2), 16),
      g: parseInt(cleanHex.substring(2, 4), 16),
      b: parseInt(cleanHex.substring(4, 6), 16),
      a: 1,
    };
  }

  throw new Error(`Invalid hex color format: ${hex}`);
}

/**
 * Convert an RGBA object to a hex color string.
 * @param rgba - RGBA color object
 * @returns Hex color string (6-digit or 8-digit if alpha < 1)
 */
export function rgbaToHex(rgba: ColorRGBA): string {
  const r = clamp(Math.round(rgba.r), 0, 255).toString(16).padStart(2, '0');
  const g = clamp(Math.round(rgba.g), 0, 255).toString(16).padStart(2, '0');
  const b = clamp(Math.round(rgba.b), 0, 255).toString(16).padStart(2, '0');

  if (rgba.a < 1) {
    const a = clamp(Math.round(rgba.a * 255), 0, 255).toString(16).padStart(2, '0');
    return `#${r}${g}${b}${a}`;
  }

  return `#${r}${g}${b}`;
}

/**
 * Convert RGB values to a hex color string.
 * @param r - Red (0-255)
 * @param g - Green (0-255)
 * @param b - Blue (0-255)
 * @returns Hex color string
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return rgbaToHex({ r, g, b, a: 1 });
}

/**
 * Convert a hex color string to RGB values.
 * @param hex - Hex color string
 * @returns Object with r, g, b values (0-255)
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const rgba = hexToRgba(hex);
  return { r: rgba.r, g: rgba.g, b: rgba.b };
}

/**
 * Add alpha to a color, returning an rgba() CSS string.
 * @param color - CSS color string
 * @param alpha - Alpha value (0-1)
 * @returns rgba() CSS string
 */
export function withAlpha(color: string, alpha: number): string {
  try {
    const rgba = parseColor(color);
    rgba.a = clamp(alpha, 0, 1);
    return `rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, ${rgba.a})`;
  } catch {
    return color;
  }
}

/**
 * Linearly interpolate between two colors.
 * @param color1 - First color (CSS string)
 * @param color2 - Second color (CSS string)
 * @param t - Interpolation factor (0-1)
 * @returns rgba() CSS string of the interpolated color
 */
export function lerpColor(color1: string, color2: string, t: number): string {
  const c1 = parseColor(color1);
  const c2 = parseColor(color2);
  const factor = clamp(t, 0, 1);

  const r = Math.round(c1.r + (c2.r - c1.r) * factor);
  const g = Math.round(c1.g + (c2.g - c1.g) * factor);
  const b = Math.round(c1.b + (c2.b - c1.b) * factor);
  const a = c1.a + (c2.a - c1.a) * factor;

  return `rgba(${r}, ${g}, ${b}, ${roundTo(a, 3)})`;
}

/**
 * Parse any CSS color string into an RGBA object.
 * Supports hex, rgb(), rgba(), and named colors.
 * @param color - CSS color string
 * @returns RGBA color object
 */
export function parseColor(color: string): ColorRGBA {
  // Handle hex colors
  if (color.startsWith('#')) {
    return hexToRgba(color);
  }

  // Handle rgb() and rgba()
  const rgbMatch = color.match(
    /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/
  );
  if (rgbMatch) {
    return {
      r: parseInt(rgbMatch[1], 10),
      g: parseInt(rgbMatch[2], 10),
      b: parseInt(rgbMatch[3], 10),
      a: rgbMatch[4] !== undefined ? parseFloat(rgbMatch[4]) : 1,
    };
  }

  // Handle named colors by using a temporary canvas
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a: a / 255 };
  }

  // Fallback to black
  return { r: 0, g: 0, b: 0, a: 1 };
}

/**
 * Lighten a color by a given amount.
 * @param color - CSS color string
 * @param amount - Amount to lighten (0-1)
 * @returns rgba() CSS string
 */
export function lighten(color: string, amount: number): string {
  const rgba = parseColor(color);
  const factor = clamp(amount, 0, 1);

  return `rgba(${Math.round(rgba.r + (255 - rgba.r) * factor)}, ${Math.round(rgba.g + (255 - rgba.g) * factor)}, ${Math.round(rgba.b + (255 - rgba.b) * factor)}, ${rgba.a})`;
}

/**
 * Darken a color by a given amount.
 * @param color - CSS color string
 * @param amount - Amount to darken (0-1)
 * @returns rgba() CSS string
 */
export function darken(color: string, amount: number): string {
  const rgba = parseColor(color);
  const factor = clamp(amount, 0, 1);

  return `rgba(${Math.round(rgba.r * (1 - factor))}, ${Math.round(rgba.g * (1 - factor))}, ${Math.round(rgba.b * (1 - factor))}, ${rgba.a})`;
}

/**
 * Convert RGB to HSL.
 * @param r - Red (0-255)
 * @param g - Green (0-255)
 * @param b - Blue (0-255)
 * @returns HSL values (h: 0-360, s: 0-1, l: 0-1)
 */
export function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h = 0;
  switch (max) {
    case r:
      h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      break;
    case g:
      h = ((b - r) / d + 2) / 6;
      break;
    case b:
      h = ((r - g) / d + 4) / 6;
      break;
  }

  return { h: h * 360, s, l };
}

/**
 * Convert HSL to RGB.
 * @param h - Hue (0-360)
 * @param s - Saturation (0-1)
 * @param l - Lightness (0-1)
 * @returns RGB values (0-255 each)
 */
export function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  if (s === 0) {
    const val = Math.round(l * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, t: number): number => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hue2rgb(p, q, h / 360 + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h / 360) * 255),
    b: Math.round(hue2rgb(p, q, h / 360 - 1 / 3) * 255),
  };
}
