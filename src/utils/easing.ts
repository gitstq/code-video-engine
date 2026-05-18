/**
 * VideoForge Easing Functions
 * A collection of easing functions for smooth animations.
 */

import { EasingType, EasingFunction, SpringConfig } from '../core/types';

/**
 * Linear easing - constant speed.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function linear(t: number): number {
  return t;
}

/**
 * Ease-in quadratic - starts slow, accelerates.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeIn(t: number): number {
  return t * t;
}

/**
 * Ease-out quadratic - starts fast, decelerates.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeOut(t: number): number {
  return t * (2 - t);
}

/**
 * Ease-in-out quadratic - slow at both ends, fast in the middle.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

/**
 * Ease-in cubic - starts slow, accelerates more dramatically.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeInCubic(t: number): number {
  return t * t * t;
}

/**
 * Ease-out cubic - starts fast, decelerates more dramatically.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeOutCubic(t: number): number {
  return (--t) * t * t + 1;
}

/**
 * Ease-in-out cubic.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeInOutCubic(t: number): number {
  return t < 0.5
    ? 4 * t * t * t
    : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
}

/**
 * Ease-in quartic.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeInQuart(t: number): number {
  return t * t * t * t;
}

/**
 * Ease-out quartic.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeOutQuart(t: number): number {
  return 1 - (--t) * t * t * t;
}

/**
 * Ease-in-out quartic.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeInOutQuart(t: number): number {
  return t < 0.5
    ? 8 * t * t * t * t
    : 1 - 8 * (--t) * t * t * t;
}

/**
 * Ease-in exponential.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeInExpo(t: number): number {
  return t === 0 ? 0 : Math.pow(2, 10 * (t - 1));
}

/**
 * Ease-out exponential.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/**
 * Ease-in-out exponential.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function easeInOutExpo(t: number): number {
  if (t === 0 || t === 1) return t;
  return t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;
}

/**
 * Bounce easing - simulates a bouncing ball.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function bounce(t: number): number {
  // Ease out bounce
  if (t < 1 / 2.75) {
    return 7.5625 * t * t;
  } else if (t < 2 / 2.75) {
    return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
  } else if (t < 2.5 / 2.75) {
    return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
  } else {
    return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
  }
}

/**
 * Elastic easing - overshoots and oscillates around the target.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function elastic(t: number): number {
  if (t === 0 || t === 1) return t;

  const p = 0.3;
  const s = p / 4;
  return Math.pow(2, -10 * t) * Math.sin(((t - s) * (2 * Math.PI)) / p) + 1;
}

/**
 * Spring easing - simulates a spring physics animation.
 * Uses a simple damped spring model.
 * @param t - Progress (0-1)
 * @param config - Spring configuration
 * @returns Eased progress
 */
export function spring(t: number, config: SpringConfig = {}): number {
  const stiffness = config.stiffness ?? 100;
  const damping = config.damping ?? 10;
  const mass = config.mass ?? 1;

  // Simple spring simulation using analytical solution
  const omega = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));

  if (zeta < 1) {
    // Underdamped - oscillates
    const omegaD = omega * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * omega * t) *
      (Math.cos(omegaD * t) + (zeta * omega / omegaD) * Math.sin(omegaD * t));
  } else if (zeta === 1) {
    // Critically damped
    return 1 - (1 + omega * t) * Math.exp(-omega * t);
  } else {
    // Overdamped
    const s1 = -omega * (zeta + Math.sqrt(zeta * zeta - 1));
    const s2 = -omega * (zeta - Math.sqrt(zeta * zeta - 1));
    const c2 = (s1 - 1) / (s1 - s2);
    const c1 = 1 - c2;
    return 1 - c1 * Math.exp(s1 * t) - c2 * Math.exp(s2 * t);
  }
}

/**
 * Back easing - pulls back slightly before moving forward.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function backOut(t: number): number {
  const s = 1.70158;
  return (t = t - 1) * t * ((s + 1) * t + s) + 1;
}

/**
 * Back-in easing.
 * @param t - Progress (0-1)
 * @returns Eased progress
 */
export function backIn(t: number): number {
  const s = 1.70158;
  return t * t * ((s + 1) * t - s);
}

/**
 * Cubic bezier easing.
 * Approximates a cubic bezier curve with the given control points.
 * @param t - Progress (0-1)
 * @param p1x - First control point X (0-1)
 * @param p1y - First control point Y
 * @param p2x - Second control point X (0-1)
 * @param p2y - Second control point Y
 * @returns Eased progress
 */
export function cubicBezier(
  t: number,
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number
): number {
  // Newton-Raphson iteration to find the parametric t for the given x
  let guess = t;
  for (let i = 0; i < 8; i++) {
    const currentX = bezierX(guess, p1x, p2x) - t;
    if (Math.abs(currentX) < 1e-7) break;
    guess -= currentX / bezierXDerivative(guess, p1x, p2x);
  }

  return bezierY(guess, p1y, p2y);
}

/** Helper: compute X value on cubic bezier */
function bezierX(t: number, p1x: number, p2x: number): number {
  return 3 * (1 - t) * (1 - t) * t * p1x + 3 * (1 - t) * t * t * p2x + t * t * t;
}

/** Helper: compute derivative of X on cubic bezier */
function bezierXDerivative(t: number, p1x: number, p2x: number): number {
  return 3 * (1 - t) * (1 - t) * p1x + 6 * (1 - t) * t * (p2x - p1x) + 3 * t * t * (1 - p2x);
}

/** Helper: compute Y value on cubic bezier */
function bezierY(t: number, p1y: number, p2y: number): number {
  return 3 * (1 - t) * (1 - t) * t * p1y + 3 * (1 - t) * t * t * p2y + t * t * t;
}

/**
 * Get an easing function by its type name.
 * @param type - The easing type identifier
 * @returns The corresponding easing function
 */
export function getEasingFunction(type: EasingType | EasingFunction): EasingFunction {
  if (typeof type === 'function') {
    return type;
  }

  switch (type) {
    case 'linear':
      return linear;
    case 'easeIn':
      return easeIn;
    case 'easeOut':
      return easeOut;
    case 'easeInOut':
      return easeInOut;
    case 'spring':
      return (t: number) => spring(t);
    case 'bounce':
      return bounce;
    case 'elastic':
      return elastic;
    case 'cubicBezier':
      // Default to a common cubic bezier (ease-in-out)
      return (t: number) => cubicBezier(t, 0.42, 0, 0.58, 1);
    default:
      console.warn(`Unknown easing type: ${type}, falling back to linear`);
      return linear;
  }
}
