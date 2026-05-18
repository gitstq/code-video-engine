/**
 * Video Component
 * Root component that holds the video composition configuration.
 * All other components should be descendants of a Video component.
 */

import { ComponentNode, VideoConfig } from '../core/types';

/**
 * Create a Video root component node.
 * This is the top-level container for a video composition.
 * @param config - Video configuration
 * @param children - Child component nodes
 * @returns Component node for the Video
 */
export function Video(
  config: VideoConfig,
  children: ComponentNode[] = []
): ComponentNode {
  return {
    type: 'Video',
    props: {
      width: config.width,
      height: config.height,
      fps: config.fps,
      duration: config.duration,
      backgroundColor: config.backgroundColor || '#000000',
    },
    children,
  };
}
