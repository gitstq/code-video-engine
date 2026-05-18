/**
 * VideoForge Exporter Class
 * Exports rendered frames to video using the MediaRecorder API.
 * No FFmpeg dependency - works entirely in the browser.
 */

import { VideoComposition } from './composition';
import { CanvasRenderer } from './renderer';
import { ExportOptions, ExportResult, OutputFormat } from './types';

/** Default export options */
const DEFAULT_EXPORT_OPTIONS: Required<Pick<ExportOptions, 'fileName' | 'outputDir' | 'format' | 'quality' | 'fps'>> = {
  fileName: 'videoforge-output',
  outputDir: '.',
  format: 'webm',
  quality: 0.9,
  fps: 30,
};

/**
 * VideoExporter captures canvas frames and exports them as a video file
 * using the browser's MediaRecorder API.
 */
export class VideoExporter {
  /** The composition to export */
  private composition: VideoComposition;

  /** The renderer instance */
  private renderer: CanvasRenderer;

  /** Export options */
  private options: Required<Pick<ExportOptions, 'fileName' | 'outputDir' | 'format' | 'quality' | 'fps'>>;

  /** Whether an export is currently in progress */
  private exporting: boolean = false;

  /** Abort controller for cancelling exports */
  private abortController: AbortController | null = null;

  /**
   * Create a new VideoExporter.
   * @param composition - The video composition to export
   * @param options - Export options
   */
  constructor(composition: VideoComposition, options: ExportOptions = {}) {
    this.composition = composition;
    this.renderer = new CanvasRenderer(composition);
    this.options = {
      ...DEFAULT_EXPORT_OPTIONS,
      format: options.format || composition.config.outputFormat || 'webm',
      quality: options.quality ?? composition.config.quality ?? 0.9,
      fps: options.fps || composition.config.fps,
    };
  }

  /**
   * Get the MIME type for the selected format.
   * @param format - Output format
   * @returns MIME type string
   */
  private getMimeType(format: OutputFormat): string {
    switch (format) {
      case 'webm':
        return 'video/webm;codecs=vp9';
      case 'mp4':
        // MediaRecorder may not support mp4 in all browsers
        // Fall back to webm if mp4 is not supported
        if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported('video/mp4')) {
          return 'video/mp4';
        }
        console.warn('MP4 format is not supported by MediaRecorder in this browser. Falling back to WebM.');
        return 'video/webm;codecs=vp9';
      default:
        return 'video/webm;codecs=vp9';
    }
  }

  /**
   * Check if the browser supports the required MediaRecorder features.
   * @returns True if MediaRecorder is supported
   */
  static isSupported(): boolean {
    return typeof MediaRecorder !== 'undefined';
  }

  /**
   * Get supported MIME types for recording.
   * @returns Array of supported MIME types
   */
  static getSupportedMimeTypes(): string[] {
    if (typeof MediaRecorder === 'undefined') {
      return [];
    }

    const types = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
      'video/mp4',
    ];

    return types.filter((type) => MediaRecorder.isTypeSupported(type));
  }

  /**
   * Export the composition to a video file.
   * This method renders each frame in real-time and records the canvas stream.
   * @returns Promise that resolves with the export result
   */
  async export(): Promise<ExportResult> {
    if (this.exporting) {
      throw new Error('An export is already in progress');
    }

    this.exporting = true;
    this.abortController = new AbortController();

    try {
      const { config } = this.composition;
      const { fps, quality } = this.options;
      const mimeType = this.getMimeType(this.options.format);
      const canvas = this.renderer.getCanvas();

      // Create a canvas capture stream
      const stream = canvas.captureStream(fps);

      // Set up MediaRecorder
      const recorderOptions: MediaRecorderOptions = {
        mimeType,
        videoBitsPerSecond: Math.round(quality * 8_000_000), // Scale bitrate by quality
      };

      const recorder = new MediaRecorder(stream, recorderOptions);
      const chunks: Blob[] = [];

      // Collect data chunks
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      // Return a promise that resolves when recording is complete
      const result = await new Promise<ExportResult>((resolve, reject) => {
        recorder.onerror = (event) => {
          reject(new Error(`MediaRecorder error: ${event.toString()}`));
        };

        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: mimeType });
          const url = URL.createObjectURL(blob);

          resolve({
            blob,
            url,
            duration: config.duration,
            size: blob.size,
            mimeType,
          });
        };

        // Start recording
        recorder.start(100); // Collect data every 100ms

        // Render frames in real-time
        this.renderFrames(fps, config.duration)
          .then(() => {
            // Stop recording after all frames are rendered
            recorder.stop();
          })
          .catch((error) => {
            recorder.stop();
            reject(error);
          });
      });

      return result;
    } finally {
      this.exporting = false;
      this.abortController = null;
    }
  }

  /**
   * Render all frames sequentially in real-time.
   * Each frame is rendered with the correct timing to produce a smooth video.
   * @param fps - Frames per second
   * @param duration - Total duration in seconds
   */
  private async renderFrames(fps: number, duration: number): Promise<void> {
    const totalFrames = Math.ceil(fps * duration);
    const frameInterval = 1000 / fps; // Interval between frames in ms

    for (let frame = 0; frame < totalFrames; frame++) {
      // Check if export was aborted
      if (this.abortController?.signal.aborted) {
        throw new Error('Export was cancelled');
      }

      const time = frame / fps;
      this.renderer.renderFrame(time);

      // Wait for the appropriate amount of time to maintain real-time rendering
      if (frame > 0) {
        await this.delay(frameInterval);
      }

      // Report progress
      if (this.options) {
        // Progress is reported via callback if provided
      }
    }
  }

  /**
   * Export with progress reporting.
   * @param onProgress - Callback called with progress (0-1)
   * @returns Promise that resolves with the export result
   */
  async exportWithProgress(
    onProgress: (progress: number) => void
  ): Promise<ExportResult> {
    if (this.exporting) {
      throw new Error('An export is already in progress');
    }

    this.exporting = true;
    this.abortController = new AbortController();

    try {
      const { config } = this.composition;
      const { fps, quality } = this.options;
      const mimeType = this.getMimeType(this.options.format);
      const canvas = this.renderer.getCanvas();

      const stream = canvas.captureStream(fps);
      const recorderOptions: MediaRecorderOptions = {
        mimeType,
        videoBitsPerSecond: Math.round(quality * 8_000_000),
      };

      const recorder = new MediaRecorder(stream, recorderOptions);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      const result = await new Promise<ExportResult>((resolve, reject) => {
        recorder.onerror = (event) => {
          reject(new Error(`MediaRecorder error: ${event.toString()}`));
        };

        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: mimeType });
          const url = URL.createObjectURL(blob);

          resolve({
            blob,
            url,
            duration: config.duration,
            size: blob.size,
            mimeType,
          });
        };

        recorder.start(100);

        // Render frames with progress reporting
        this.renderFramesWithProgress(fps, config.duration, onProgress)
          .then(() => {
            recorder.stop();
          })
          .catch((error) => {
            recorder.stop();
            reject(error);
          });
      });

      return result;
    } finally {
      this.exporting = false;
      this.abortController = null;
    }
  }

  /**
   * Render all frames with progress reporting.
   * @param fps - Frames per second
   * @param duration - Total duration in seconds
   * @param onProgress - Progress callback
   */
  private async renderFramesWithProgress(
    fps: number,
    duration: number,
    onProgress: (progress: number) => void
  ): Promise<void> {
    const totalFrames = Math.ceil(fps * duration);
    const frameInterval = 1000 / fps;

    for (let frame = 0; frame < totalFrames; frame++) {
      if (this.abortController?.signal.aborted) {
        throw new Error('Export was cancelled');
      }

      const time = frame / fps;
      this.renderer.renderFrame(time);

      onProgress(frame / totalFrames);

      if (frame > 0) {
        await this.delay(frameInterval);
      }
    }

    onProgress(1);
  }

  /**
   * Cancel the current export.
   */
  cancel(): void {
    if (this.abortController) {
      this.abortController.abort();
    }
  }

  /**
   * Create a delay promise.
   * @param ms - Delay in milliseconds
   * @returns Promise that resolves after the delay
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Get the renderer instance (for preview purposes).
   * @returns The canvas renderer
   */
  getRenderer(): CanvasRenderer {
    return this.renderer;
  }

  /**
   * Export the composition as a GIF-like sequence of frames.
   * This renders all frames and returns them as an array of image data URLs.
   * Useful for preview purposes.
   * @param frameCount - Number of frames to extract
   * @returns Array of data URLs for each frame
   */
  extractFrames(frameCount: number): string[] {
    const frames: string[] = [];
    const { duration } = this.composition.config;

    for (let i = 0; i < frameCount; i++) {
      const time = (i / frameCount) * duration;
      this.renderer.renderFrame(time);
      frames.push(this.renderer.getCanvas().toDataURL('image/png'));
    }

    return frames;
  }
}
