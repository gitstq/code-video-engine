/**
 * Text Component
 * Renders text with font, size, color, alignment support.
 * Includes built-in Chinese font support.
 */

import { ComponentNode, TextProps, TextAlign, TextBaseline, FontWeight, TextShadow } from '../core/types';

/**
 * Create a Text component node.
 * Renders text on the canvas with customizable styling.
 * @param text - The text content to render
 * @param props - Text styling properties (optional, text can be passed as first arg)
 * @returns Component node for the Text
 *
 * @example
 * // Simple usage
 * Text('Hello World', { x: 100, y: 100, fontSize: 48 })
 *
 * // Chinese text with custom font
 * Text('你好世界', { fontFamily: 'Noto Sans SC', fontSize: 36, color: '#ffffff' })
 */
export function Text(
  textOrProps: string | TextProps,
  props?: Partial<TextProps>
): ComponentNode {
  let textProps: TextProps;

  if (typeof textOrProps === 'string') {
    textProps = { text: textOrProps, ...props };
  } else {
    textProps = textOrProps;
  }

  return {
    type: 'Text',
    props: {
      fontSize: 48,
      fontFamily: 'sans-serif',
      fontWeight: 'normal' as FontWeight,
      color: '#ffffff',
      textAlign: 'left' as TextAlign,
      textBaseline: 'top' as TextBaseline,
      lineHeight: 1.2,
      letterSpacing: 0,
      x: 0,
      y: 0,
      ...textProps,
    },
  };
}
