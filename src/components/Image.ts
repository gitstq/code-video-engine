/**
 * Image Component
 * Loads and renders images with fit modes and border radius support.
 */

import { ComponentNode, ImageProps } from '../core/types';

/**
 * Create an Image component node.
 * Renders an image on the canvas with customizable sizing and fit mode.
 * @param src - Image source URL or path
 * @param props - Image properties
 * @returns Component node for the Image
 *
 * @example
 * // Simple image
 * Image('https://example.com/photo.jpg', { x: 100, y: 100, width: 400, height: 300 })
 *
 * // Cover-fit image with rounded corners
 * Image('photo.jpg', {
 *   x: 0, y: 0, width: 1080, height: 1920,
 *   fit: 'cover',
 *   borderRadius: 24,
 * })
 */
export function Image(
  src: string,
  props: Partial<ImageProps> = {}
): ComponentNode {
  return {
    type: 'Image',
    props: {
      src,
      width: 400,
      height: 300,
      fit: 'fill',
      borderRadius: 0,
      opacity: 1,
      x: 0,
      y: 0,
      ...props,
    },
  };
}
