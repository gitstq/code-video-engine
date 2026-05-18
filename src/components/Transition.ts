/**
 * Transition Component
 * Provides transition effects between scenes (fade, slide, wipe, etc.).
 */

import { ComponentNode, TransitionProps, TransitionType, EasingType } from '../core/types';

/**
 * Create a Transition component node.
 * Applies a visual transition effect at the specified time.
 * @param type - Type of transition effect
 * @param startTime - When the transition starts (in seconds)
 * @param duration - Duration of the transition (in seconds)
 * @param easing - Optional easing function for the transition
 * @returns Component node for the Transition
 *
 * @example
 * // Fade transition at 2 seconds lasting 1 second
 * Transition('fade', 2, 1)
 *
 * // Slide transition with custom easing
 * Transition('slideLeft', 5, 0.5, 'easeInOut')
 */
export function Transition(
  type: TransitionType,
  startTime: number,
  duration: number,
  easing?: EasingType
): ComponentNode {
  if (duration <= 0) {
    throw new Error(`Transition duration must be positive, got ${duration}`);
  }

  return {
    type: 'Transition',
    props: {
      type,
      startTime,
      duration,
      easing,
    },
  };
}
