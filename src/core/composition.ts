/**
 * VideoForge Composition Class
 * The central class that manages a video composition.
 * A composition contains scenes, configuration, and provides the
 * main interface for building videos programmatically.
 */

import { VideoConfig, SceneDefinition, ComponentNode, OutputFormat } from './types';
import { Scene } from './scene';

/** Default video configuration */
const DEFAULT_CONFIG: VideoConfig = {
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 10,
  backgroundColor: '#000000',
  outputFormat: 'webm',
  quality: 0.9,
};

/**
 * VideoComposition is the main entry point for creating a video.
 * It manages the overall video configuration and contains scenes
 * that define the content of the video.
 */
export class VideoComposition {
  /** Video configuration */
  public config: VideoConfig;

  /** Scenes in this composition */
  public scenes: Scene[];

  /** Global component layers (rendered on top of all scenes) */
  public globalLayers: ComponentNode[];

  /**
   * Create a new VideoComposition.
   * @param config - Video configuration (uses defaults for missing fields)
   */
  constructor(config: Partial<VideoConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };

    // Validate configuration
    this.validateConfig();

    this.scenes = [];
    this.globalLayers = [];
  }

  /**
   * Validate the video configuration.
   * @throws Error if configuration is invalid
   */
  private validateConfig(): void {
    const { width, height, fps, duration } = this.config;

    if (width <= 0 || height <= 0) {
      throw new Error(
        `Invalid dimensions: ${width}x${height}. Both must be positive.`
      );
    }
    if (fps <= 0 || fps > 120) {
      throw new Error(
        `Invalid FPS: ${fps}. Must be between 1 and 120.`
      );
    }
    if (duration <= 0) {
      throw new Error(
        `Invalid duration: ${duration}. Must be positive.`
      );
    }
  }

  /**
   * Get the total number of frames in this composition.
   * @returns Total frame count
   */
  get totalFrames(): number {
    return Math.ceil(this.config.fps * this.config.duration);
  }

  /**
   * Get the frame number for a given time.
   * @param time - Time in seconds
   * @returns Frame number (0-indexed)
   */
  getFrameAtTime(time: number): number {
    return Math.floor(time * this.config.fps);
  }

  /**
   * Get the time for a given frame number.
   * @param frame - Frame number (0-indexed)
   * @returns Time in seconds
   */
  getTimeAtFrame(frame: number): number {
    return frame / this.config.fps;
  }

  /**
   * Add a scene to this composition.
   * @param scene - The scene to add
   * @returns This composition for chaining
   */
  addScene(scene: Scene): this {
    // Validate that the scene fits within the composition duration
    if (scene.endTime > this.config.duration) {
      throw new Error(
        `Scene "${scene.id}" ends at ${scene.endTime}s but composition duration is ${this.config.duration}s`
      );
    }

    // Check for overlapping scenes
    const overlaps = this.scenes.some(
      (s) =>
        s.startTime < scene.endTime && s.endTime > scene.startTime
    );
    if (overlaps) {
      throw new Error(
        `Scene "${scene.id}" overlaps with an existing scene`
      );
    }

    this.scenes.push(scene);
    // Sort scenes by start time
    this.scenes.sort((a, b) => a.startTime - b.startTime);
    return this;
  }

  /**
   * Remove a scene by its ID.
   * @param sceneId - The scene ID to remove
   * @returns True if the scene was found and removed
   */
  removeScene(sceneId: string): boolean {
    const index = this.scenes.findIndex((s) => s.id === sceneId);
    if (index === -1) {
      return false;
    }
    this.scenes.splice(index, 1);
    return true;
  }

  /**
   * Get a scene by its ID.
   * @param sceneId - The scene ID to find
   * @returns The scene or undefined if not found
   */
  getScene(sceneId: string): Scene | undefined {
    return this.scenes.find((s) => s.id === sceneId);
  }

  /**
   * Find the active scene at a given time.
   * @param time - Time in seconds
   * @returns The active scene or undefined if no scene is active
   */
  getSceneAtTime(time: number): Scene | undefined {
    return this.scenes.find((s) => s.containsTime(time));
  }

  /**
   * Add a global layer that renders on top of all scenes.
   * @param layer - The component node to add
   * @returns This composition for chaining
   */
  addGlobalLayer(layer: ComponentNode): this {
    this.globalLayers.push(layer);
    return this;
  }

  /**
   * Get all layers that should be rendered at a given time.
   * Includes scene layers and global layers.
   * @param time - Time in seconds
   * @returns Array of component nodes to render
   */
  getLayersAtTime(time: number): ComponentNode[] {
    const layers: ComponentNode[] = [];

    // Add layers from the active scene
    const activeScene = this.getSceneAtTime(time);
    if (activeScene) {
      layers.push(...activeScene.getSortedLayers());
    }

    // Add global layers
    layers.push(...this.globalLayers);

    return layers;
  }

  /**
   * Update the video configuration.
   * @param config - Partial configuration to merge
   * @returns This composition for chaining
   */
  setConfig(config: Partial<VideoConfig>): this {
    this.config = { ...this.config, ...config };
    this.validateConfig();
    return this;
  }

  /**
   * Set the output format for export.
   * @param format - The desired output format
   * @returns This composition for chaining
   */
  setOutputFormat(format: OutputFormat): this {
    this.config.outputFormat = format;
    return this;
  }

  /**
   * Set the video quality for export.
   * @param quality - Quality value from 0.0 to 1.0
   * @returns This composition for chaining
   */
  setQuality(quality: number): this {
    if (quality < 0 || quality > 1) {
      throw new Error(`Quality must be between 0 and 1, got ${quality}`);
    }
    this.config.quality = quality;
    return this;
  }

  /**
   * Convert this composition to a plain object definition.
   * @returns Object representation of the composition
   */
  toDefinition(): {
    config: VideoConfig;
    scenes: SceneDefinition[];
    globalLayers: ComponentNode[];
  } {
    return {
      config: { ...this.config },
      scenes: this.scenes.map((s) => s.toDefinition()),
      globalLayers: [...this.globalLayers],
    };
  }

  /**
   * Create a composition from a definition object.
   * @param def - The composition definition
   * @returns A new VideoComposition instance
   */
  static fromDefinition(def: {
    config: VideoConfig;
    scenes: SceneDefinition[];
    globalLayers?: ComponentNode[];
  }): VideoComposition {
    const composition = new VideoComposition(def.config);
    def.scenes.forEach((sceneDef) => {
      composition.addScene(Scene.fromDefinition(sceneDef));
    });
    if (def.globalLayers) {
      def.globalLayers.forEach((layer) => {
        composition.addGlobalLayer(layer);
      });
    }
    return composition;
  }

  /**
   * Create a simple composition with a single scene.
   * @param config - Video configuration
   * @param duration - Duration of the single scene (defaults to full composition duration)
   * @returns A new VideoComposition with one scene
   */
  static createSimple(
    config: Partial<VideoConfig> = {},
    duration?: number
  ): VideoComposition {
    const fullDuration = duration || config.duration || DEFAULT_CONFIG.duration;
    const composition = new VideoComposition({
      ...config,
      duration: fullDuration,
    });
    const scene = new Scene('main', 0, fullDuration, 'Main Scene');
    composition.addScene(scene);
    return composition;
  }
}
