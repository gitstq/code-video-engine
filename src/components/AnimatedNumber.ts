/**
 * AnimatedNumber Component
 * Smoothly animates between numeric values with optional prefix/suffix.
 */

import { ComponentNode, AnimatedNumberProps, TextAlign } from '../core/types';

/**
 * Create an AnimatedNumber component node.
 * Renders a number that smoothly animates from a start value to a target value.
 * @param value - Target number value
 * @param props - Animated number properties
 * @returns Component node for the AnimatedNumber
 *
 * @example
 * // Simple animated counter
 * AnimatedNumber(1000, { x: 500, y: 300, fontSize: 72 })
 *
 * // Animated percentage
 * AnimatedNumber(95.5, {
 *   from: 0,
 *   decimals: 1,
 *   suffix: '%',
 *   fontSize: 48,
 *   color: '#4CAF50',
 * })
 *
 * // Animated currency
 * AnimatedNumber(99999, {
 *   from: 0,
 *   prefix: '$',
 *   decimals: 0,
 *   fontSize: 64,
 * })
 */
export function AnimatedNumber(
  value: number,
  props: Partial<AnimatedNumberProps> = {}
): ComponentNode {
  return {
    type: 'AnimatedNumber',
    props: {
      value,
      from: 0,
      decimals: 0,
      prefix: '',
      suffix: '',
      fontSize: 48,
      fontFamily: 'sans-serif',
      color: '#ffffff',
      textAlign: 'center' as TextAlign,
      x: 0,
      y: 0,
      ...props,
    },
  };
}
