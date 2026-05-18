/**
 * Subtitle Component
 * Styled subtitle with background, position presets, and Chinese text support.
 */

import { ComponentNode, SubtitleProps, SubtitlePosition } from '../core/types';

/**
 * Create a Subtitle component node.
 * Renders a styled subtitle with background and position presets.
 * @param text - Subtitle text content
 * @param props - Subtitle properties
 * @returns Component node for the Subtitle
 *
 * @example
 * // Simple bottom subtitle
 * Subtitle('Hello World', { position: 'bottom-center' })
 *
 * // Chinese subtitle with custom styling
 * Subtitle('这是中文字幕', {
 *   fontFamily: 'Noto Sans SC',
 *   fontSize: 32,
 *   backgroundColor: 'rgba(0, 0, 0, 0.8)',
 *   position: 'bottom-center',
 * })
 */
export function Subtitle(
  text: string,
  props: Partial<SubtitleProps> = {}
): ComponentNode {
  return {
    type: 'Subtitle',
    props: {
      text,
      fontSize: 36,
      fontFamily: 'sans-serif',
      color: '#ffffff',
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      backgroundOpacity: 0.7,
      padding: 16,
      borderRadius: 8,
      position: 'bottom-center' as SubtitlePosition,
      x: 0,
      y: 0,
      ...props,
    },
  };
}
