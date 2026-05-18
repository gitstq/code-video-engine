/**
 * AbsoluteFill Component
 * A full-screen positioned container that fills the entire video canvas.
 * Useful as a background layer or for positioning children absolutely.
 */

import { ComponentNode } from '../core/types';

/**
 * Create an AbsoluteFill component node.
 * Fills the entire parent container (typically the full video canvas).
 * @param children - Child component nodes
 * @param style - Optional style properties (backgroundColor, etc.)
 * @returns Component node for the AbsoluteFill
 */
export function AbsoluteFill(
  children: ComponentNode[] = [],
  style: Record<string, any> = {}
): ComponentNode {
  return {
    type: 'AbsoluteFill',
    props: {
      style,
    },
    children,
  };
}
