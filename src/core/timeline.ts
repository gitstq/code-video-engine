/**
 * VideoForge Timeline Class
 * Manages keyframes and interpolation between keyframes over time.
 * The Timeline is responsible for computing animated values at any given time.
 */

import {
  Keyframe,
  EasingType,
  EasingFunction,
  SpringConfig,
} from './types';
import { getEasingFunction } from '../utils/easing';

/**
 * Timeline manages a collection of keyframes and provides
 * interpolated values at any point in time.
 */
export class Timeline {
  /** Keyframes sorted by time */
  private keyframes: Keyframe[];

  /** Default easing function when none is specified */
  private defaultEasing: EasingType;

  constructor(defaultEasing: EasingType = 'linear') {
    this.keyframes = [];
    this.defaultEasing = defaultEasing;
  }

  /**
   * Add a keyframe to the timeline.
   * Keyframes are automatically sorted by time.
   * @param keyframe - The keyframe to add
   * @returns This timeline for chaining
   */
  addKeyframe(keyframe: Keyframe): this {
    // Validate keyframe time
    if (keyframe.time < 0) {
      throw new Error(`Keyframe time cannot be negative: ${keyframe.time}`);
    }

    this.keyframes.push(keyframe);
    // Sort keyframes by time
    this.keyframes.sort((a, b) => a.time - b.time);
    return this;
  }

  /**
   * Add multiple keyframes at once.
   * @param keyframes - Array of keyframes to add
   * @returns This timeline for chaining
   */
  addKeyframes(keyframes: Keyframe[]): this {
    keyframes.forEach((kf) => this.addKeyframe(kf));
    return this;
  }

  /**
   * Remove all keyframes from the timeline.
   * @returns This timeline for chaining
   */
  clear(): this {
    this.keyframes = [];
    return this;
  }

  /**
   * Get the number of keyframes.
   * @returns Number of keyframes
   */
  get keyframeCount(): number {
    return this.keyframes.length;
  }

  /**
   * Get all keyframes.
   * @returns Copy of the keyframes array
   */
  getKeyframes(): Keyframe[] {
    return [...this.keyframes];
  }

  /**
   * Get the interpolated value at a given time.
   * For numeric values, performs linear interpolation between keyframes.
   * For object values, performs shallow merge interpolation.
   * @param time - The time in seconds
   * @returns The interpolated value
   */
  getValueAtTime(time: number): number {
    if (this.keyframes.length === 0) {
      return 0;
    }

    // If time is before the first keyframe, return the first value
    if (time <= this.keyframes[0].time) {
      return this.keyframes[0].value as number;
    }

    // If time is after the last keyframe, return the last value
    const lastKf = this.keyframes[this.keyframes.length - 1];
    if (time >= lastKf.time) {
      return lastKf.value as number;
    }

    // Find the two keyframes that bracket the current time
    let prevKf = this.keyframes[0];
    let nextKf = this.keyframes[1];

    for (let i = 0; i < this.keyframes.length - 1; i++) {
      if (time >= this.keyframes[i].time && time < this.keyframes[i + 1].time) {
        prevKf = this.keyframes[i];
        nextKf = this.keyframes[i + 1];
        break;
      }
    }

    // Calculate progress between the two keyframes
    const duration = nextKf.time - prevKf.time;
    if (duration === 0) {
      return nextKf.value as number;
    }

    const rawProgress = (time - prevKf.time) / duration;

    // Get the easing function for this segment
    const easingType = prevKf.easing || this.defaultEasing;
    const easingFn = typeof easingType === 'function'
      ? easingType
      : getEasingFunction(easingType);

    // Apply easing to progress
    const easedProgress = easingFn(rawProgress);

    // Interpolate between values
    const prevValue = prevKf.value as number;
    const nextValue = nextKf.value as number;

    return prevValue + (nextValue - prevValue) * easedProgress;
  }

  /**
   * Check if the timeline has any keyframes.
   * @returns True if there are keyframes
   */
  hasKeyframes(): boolean {
    return this.keyframes.length > 0;
  }

  /**
   * Get the time range of all keyframes.
   * @returns Object with start and end times, or null if no keyframes
   */
  getTimeRange(): { start: number; end: number } | null {
    if (this.keyframes.length === 0) {
      return null;
    }
    return {
      start: this.keyframes[0].time,
      end: this.keyframes[this.keyframes.length - 1].time,
    };
  }

  /**
   * Create a timeline from an array of keyframes.
   * @param keyframes - Array of keyframes
   * @param defaultEasing - Default easing function
   * @returns A new Timeline instance
   */
  static fromKeyframes(
    keyframes: Keyframe[],
    defaultEasing: EasingType = 'linear'
  ): Timeline {
    const timeline = new Timeline(defaultEasing);
    timeline.addKeyframes(keyframes);
    return timeline;
  }

  /**
   * Create a simple timeline that goes from one value to another.
   * @param from - Starting value
   * @param to - Ending value
   * @param startTime - Start time in seconds
   * @param endTime - End time in seconds
   * @param easing - Easing function type
   * @returns A new Timeline instance
   */
  static createSimple(
    from: number,
    to: number,
    startTime: number,
    endTime: number,
    easing: EasingType = 'linear'
  ): Timeline {
    return Timeline.fromKeyframes([
      { time: startTime, value: from },
      { time: endTime, value: to, easing },
    ]);
  }
}
