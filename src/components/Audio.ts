/**
 * Audio Component
 * Metadata-only audio component for specifying audio tracks.
 * Note: The core engine does not play audio during rendering.
 * Audio is handled during export via the MediaRecorder API.
 */

import { ComponentNode, AudioProps } from '../core/types';

/**
 * Create an Audio component node.
 * This is a metadata component that specifies audio properties.
 * It does not render anything visual but provides audio configuration
 * for the export process.
 * @param src - Audio source URL or path
 * @param props - Audio properties
 * @returns Component node for the Audio
 *
 * @example
 * // Background music
 * Audio('background-music.mp3', { startAt: 0, volume: 0.5, loop: true })
 *
 * // Sound effect at 2 seconds
 * Audio('click-sound.wav', { startAt: 2, volume: 0.8 })
 */
export function Audio(
  src: string,
  props: Partial<AudioProps> = {}
): ComponentNode {
  return {
    type: 'Audio',
    props: {
      src,
      startAt: 0,
      volume: 1,
      loop: false,
      ...props,
    },
  };
}
