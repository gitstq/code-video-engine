/**
 * Circle Component
 * Renders circles and ellipses with fill, stroke, and opacity support.
 */

import { ComponentNode, CircleProps } from '../core/types';

/**
 * Create a Circle component node.
 * Renders a circle or ellipse on the canvas.
 * @param props - Circle properties
 * @returns Component node for the Circle
 *
 * @example
 * // Simple circle
 * Circle({ x: 200, y: 200, radius: 50, fill: '#00FF00' })
 *
 * // Ellipse
 * Circle({ x: 100, y: 100, radiusX: 80, radiusY: 40, fill: '#0000FF' })
 */
export function Circle(props: CircleProps): ComponentNode {
  return {
    type: 'Circle',
    props: {
      radius: 50,
      x: 0,
      y: 0,
      strokeWidth: 0,
      ...props,
    },
  };
}
