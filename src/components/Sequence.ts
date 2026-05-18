/**
 * Sequence Component
 * A time-range container that only renders its children
 * within the specified time range.
 */

import { ComponentNode, EasingType } from '../core/types';

/**
 * Create a Sequence component node.
 * Children are only rendered when the current time is within [from, to].
 * @param from - Start time in seconds
 * @param to - End time in seconds
 * @param children - Child component nodes
 * @param additionalProps - Additional component properties
 * @returns Component node for the Sequence
 */
export function Sequence(
  from: number,
  to: number,
  children: ComponentNode[] = [],
  additionalProps: Record<string, any> = {}
): ComponentNode {
  if (from < 0) {
    throw new Error(`Sequence start time cannot be negative: ${from}`);
  }
  if (to <= from) {
    throw new Error(`Sequence end time (${to}) must be greater than start time (${from})`);
  }

  return {
    type: 'Sequence',
    props: {
      from,
      to,
      name: additionalProps.name,
      ...additionalProps,
    },
    children,
  };
}
