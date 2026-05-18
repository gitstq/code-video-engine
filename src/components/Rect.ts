/**
 * Rect Component
 * Renders rectangles with fill, stroke, border-radius, and opacity support.
 */

import { ComponentNode, RectProps, GradientProps } from '../core/types';

/**
 * Create a Rect component node.
 * Renders a rectangle on the canvas with customizable styling.
 * @param props - Rectangle properties
 * @returns Component node for the Rect
 *
 * @example
 * // Simple filled rectangle
 * Rect({ x: 100, y: 100, width: 200, height: 150, fill: '#FF0000' })
 *
 * // Rounded rectangle with gradient
 * Rect({
 *   x: 50, y: 50, width: 300, height: 200,
 *   borderRadius: 16,
 *   gradient: {
 *     type: 'linear',
 *     start: 0,
 *     stops: [
 *       { offset: 0, color: '#FF6B6B' },
 *       { offset: 1, color: '#4ECDC4' },
 *     ],
 *   },
 * })
 */
export function Rect(props: RectProps): ComponentNode {
  return {
    type: 'Rect',
    props: {
      width: 100,
      height: 100,
      x: 0,
      y: 0,
      borderRadius: 0,
      strokeWidth: 0,
      ...props,
    },
  };
}
