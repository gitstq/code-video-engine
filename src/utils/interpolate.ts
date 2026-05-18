/**
 * VideoForge Interpolation Utilities
 * Functions for smoothly interpolating values over time.
 */

import { clamp } from './math';
import { spring as springEasing } from './easing';
import { SpringConfig } from '../core/types';

/**
 * Interpolate a value from start to end based on progress.
 * @param start - Starting value
 * @param end - Ending value
 * @param progress - Progress factor (0-1), will be clamped
 * @returns Interpolated value
 */
export function interpolate(start: number, end: number, progress: number): number {
  const t = clamp(progress, 0, 1);
  return start + (end - start) * t;
}

/**
 * Interpolate a value using a spring animation.
 * @param start - Starting value
 * @param end - Ending value
 * @param progress - Progress factor (0-1)
 * @param config - Spring configuration
 * @returns Interpolated value with spring easing
 */
export function springInterpolate(
  start: number,
  end: number,
  progress: number,
  config?: SpringConfig
): number {
  const t = clamp(progress, 0, 1);
  const easedT = springEasing(t, config);
  return start + (end - start) * easedT;
}

/**
 * Interpolate between multiple values (multi-stop).
 * Given an array of values and a progress, returns the interpolated value.
 * @param values - Array of values to interpolate between
 * @param progress - Progress factor (0-1)
 * @returns Interpolated value
 */
export function interpolateMulti(values: number[], progress: number): number {
  if (values.length === 0) return 0;
  if (values.length === 1) return values[0];

  const t = clamp(progress, 0, 1);
  const segments = values.length - 1;
  const segment = Math.min(Math.floor(t * segments), segments - 1);
  const segmentProgress = (t * segments) - segment;

  return interpolate(values[segment], values[segment + 1], segmentProgress);
}

/**
 * Interpolate between two colors in RGB space.
 * @param color1 - First color as [r, g, b]
 * @param color2 - Second color as [r, g, b]
 * @param progress - Progress factor (0-1)
 * @returns Interpolated color as [r, g, b]
 */
export function interpolateColor(
  color1: [number, number, number],
  color2: [number, number, number],
  progress: number
): [number, number, number] {
  const t = clamp(progress, 0, 1);
  return [
    Math.round(color1[0] + (color2[0] - color1[0]) * t),
    Math.round(color1[1] + (color2[1] - color1[1]) * t),
    Math.round(color1[2] + (color2[2] - color1[2]) * t),
  ];
}

/**
 * Interpolate between two 2D points.
 * @param p1 - Starting point [x, y]
 * @param p2 - Ending point [x, y]
 * @param progress - Progress factor (0-1)
 * @returns Interpolated point [x, y]
 */
export function interpolatePoint(
  p1: [number, number],
  p2: [number, number],
  progress: number
): [number, number] {
  const t = clamp(progress, 0, 1);
  return [
    p1[0] + (p2[0] - p1[0]) * t,
    p1[1] + (p2[1] - p1[1]) * t,
  ];
}

/**
 * Calculate the frame number for a given time.
 * @param time - Time in seconds
 * @param fps - Frames per second
 * @returns Frame number (0-indexed)
 */
export function timeToFrame(time: number, fps: number): number {
  return Math.floor(time * fps);
}

/**
 * Calculate the time for a given frame number.
 * @param frame - Frame number (0-indexed)
 * @param fps - Frames per second
 * @returns Time in seconds
 */
export function frameToTime(frame: number, fps: number): number {
  return frame / fps;
}

/**
 * Calculate the total number of frames for a given duration and FPS.
 * @param duration - Duration in seconds
 * @param fps - Frames per second
 * @returns Total number of frames
 */
export function totalFrames(duration: number, fps: number): number {
  return Math.ceil(duration * fps);
}

/**
 * Remap a progress value using an easing function.
 * @param progress - Input progress (0-1)
 * @param easingFn - Easing function
 * @returns Eased progress
 */
export function remapProgress(
  progress: number,
  easingFn: (t: number) => number
): number {
  return easingFn(clamp(progress, 0, 1));
}

/**
 * Create a repeating progress that loops.
 * Useful for infinite animations.
 * @param progress - Input progress (0-1)
 * @param cycles - Number of cycles to repeat
 * @returns Progress within the current cycle (0-1)
 */
export function repeatProgress(progress: number, cycles: number = 1): number {
  const t = clamp(progress, 0, 1);
  return (t * cycles) % 1;
}

/**
 * Create a ping-pong (back and forth) progress.
 * @param progress - Input progress (0-1)
 * @returns Ping-ponged progress (0-1)
 */
export function pingPong(progress: number): number {
  const t = clamp(progress, 0, 1);
  const cycle = t * 2;
  return cycle <= 1 ? cycle : 2 - cycle;
}
