/**
 * VideoForge Scene Class
 * Manages a sequence of frames within a time range.
 * A scene contains layers of components that are rendered together.
 */

import {
  SceneDefinition,
  ComponentNode,
  TransitionProps,
  VideoConfig,
} from './types';

/**
 * Scene represents a segment of a video composition.
 * It has a start time, end time, and contains layers of visual components.
 */
export class Scene {
  /** Unique scene identifier */
  public id: string;

  /** Display name for the scene */
  public name: string;

  /** Start time in seconds */
  public startTime: number;

  /** End time in seconds */
  public endTime: number;

  /** Layers of components in this scene (ordered by z-index) */
  public layers: ComponentNode[];

  /** Background color override for this scene */
  public backgroundColor?: string;

  /** Transition into this scene */
  public transitionIn?: TransitionProps;

  /** Transition out of this scene */
  public transitionOut?: TransitionProps;

  constructor(id: string, startTime: number, endTime: number, name?: string) {
    if (startTime < 0) {
      throw new Error(`Scene start time cannot be negative: ${startTime}`);
    }
    if (endTime <= startTime) {
      throw new Error(
        `Scene end time (${endTime}) must be greater than start time (${startTime})`
      );
    }

    this.id = id;
    this.name = name || id;
    this.startTime = startTime;
    this.endTime = endTime;
    this.layers = [];
  }

  /** Duration of this scene in seconds */
  get duration(): number {
    return this.endTime - this.startTime;
  }

  /**
   * Add a component layer to this scene.
   * @param layer - The component node to add
   * @returns This scene for chaining
   */
  addLayer(layer: ComponentNode): this {
    this.layers.push(layer);
    return this;
  }

  /**
   * Remove a layer by its index.
   * @param index - The index of the layer to remove
   * @returns This scene for chaining
   */
  removeLayer(index: number): this {
    if (index < 0 || index >= this.layers.length) {
      throw new Error(
        `Layer index ${index} is out of bounds (0-${this.layers.length - 1})`
      );
    }
    this.layers.splice(index, 1);
    return this;
  }

  /**
   * Get layers sorted by z-index for rendering order.
   * @returns Layers sorted by zIndex (ascending - lower z-index rendered first)
   */
  getSortedLayers(): ComponentNode[] {
    return [...this.layers].sort((a, b) => {
      const aZ = (a.props as any).zIndex ?? 0;
      const bZ = (b.props as any).zIndex ?? 0;
      return aZ - bZ;
    });
  }

  /**
   * Check if a given time falls within this scene's time range.
   * @param time - Time in seconds
   * @returns True if the time is within the scene range
   */
  containsTime(time: number): boolean {
    return time >= this.startTime && time < this.endTime;
  }

  /**
   * Get the local time within this scene (0 at scene start).
   * @param globalTime - The global time in seconds
   * @returns Local time within the scene
   */
  getLocalTime(globalTime: number): number {
    return globalTime - this.startTime;
  }

  /**
   * Get the progress through this scene as a value from 0 to 1.
   * @param globalTime - The global time in seconds
   * @returns Progress from 0 (start) to 1 (end)
   */
  getProgress(globalTime: number): number {
    if (!this.containsTime(globalTime)) {
      return globalTime < this.startTime ? 0 : 1;
    }
    return this.getLocalTime(globalTime) / this.duration;
  }

  /**
   * Set the background color for this scene.
   * @param color - CSS color string
   * @returns This scene for chaining
   */
  setBackground(color: string): this {
    this.backgroundColor = color;
    return this;
  }

  /**
   * Set the transition into this scene.
   * @param transition - Transition configuration
   * @returns This scene for chaining
   */
  setTransitionIn(transition: TransitionProps): this {
    this.transitionIn = transition;
    return this;
  }

  /**
   * Set the transition out of this scene.
   * @param transition - Transition configuration
   * @returns This scene for chaining
   */
  setTransitionOut(transition: TransitionProps): this {
    this.transitionOut = transition;
    return this;
  }

  /**
   * Convert this scene to a plain object definition.
   * @returns SceneDefinition object
   */
  toDefinition(): SceneDefinition {
    return {
      id: this.id,
      name: this.name,
      startTime: this.startTime,
      endTime: this.endTime,
      duration: this.duration,
      layers: [...this.layers],
      backgroundColor: this.backgroundColor,
      transitionIn: this.transitionIn,
      transitionOut: this.transitionOut,
    };
  }

  /**
   * Create a Scene from a SceneDefinition.
   * @param def - The scene definition
   * @returns A new Scene instance
   */
  static fromDefinition(def: SceneDefinition): Scene {
    const scene = new Scene(def.id, def.startTime, def.endTime, def.name);
    scene.layers = [...def.layers];
    scene.backgroundColor = def.backgroundColor;
    scene.transitionIn = def.transitionIn;
    scene.transitionOut = def.transitionOut;
    return scene;
  }
}
