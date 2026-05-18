/**
 * ProgressBar Component
 * Animated progress bar with customizable colors and optional label.
 */

import { ComponentNode, ProgressBarProps } from '../core/types';

/**
 * Create a ProgressBar component node.
 * Renders an animated progress bar with customizable appearance.
 * @param progress - Current progress value (0 to 1)
 * @param props - Progress bar properties
 * @returns Component node for the ProgressBar
 *
 * @example
 * // Simple progress bar
 * ProgressBar(0.75, { x: 100, y: 500, width: 600 })
 *
 * // Custom styled progress bar with label
 * ProgressBar(0.5, {
 *   x: 50, y: 300, width: 400,
 *   fillColor: '#4CAF50',
 *   backgroundColor: '#333333',
 *   borderRadius: 10,
 *   showLabel: true,
 * })
 */
export function ProgressBar(
  progress: number,
  props: Partial<ProgressBarProps> = {}
): ComponentNode {
  return {
    type: 'ProgressBar',
    props: {
      progress: Math.max(0, Math.min(1, progress)),
      width: 400,
      barHeight: 20,
      fillColor: '#4CAF50',
      backgroundColor: '#333333',
      borderRadius: 10,
      showLabel: false,
      labelFontSize: 14,
      labelColor: '#ffffff',
      x: 0,
      y: 0,
      ...props,
    },
  };
}
