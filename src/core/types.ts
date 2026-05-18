/**
 * VideoForge Core Type Definitions
 * Defines all fundamental types used throughout the engine.
 */

/** Supported easing function types */
export type EasingType =
  | 'linear'
  | 'easeIn'
  | 'easeOut'
  | 'easeInOut'
  | 'spring'
  | 'bounce'
  | 'elastic'
  | 'cubicBezier';

/** Color representation - can be a CSS color string or RGBA object */
export interface ColorRGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}

export type Color = string | ColorRGBA;

/** 2D point / vector */
export interface Point {
  x: number;
  y: number;
}

/** Dimensions (width and height) */
export interface Size {
  width: number;
  height: number;
}

/** Rectangle bounds */
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Video configuration for a composition */
export interface VideoConfig {
  /** Width of the video canvas in pixels */
  width: number;
  /** Height of the video canvas in pixels */
  height: number;
  /** Frames per second */
  fps: number;
  /** Total duration in seconds */
  duration: number;
  /** Background color (CSS color string) */
  backgroundColor?: string;
  /** Output format for export */
  outputFormat?: OutputFormat;
  /** Video quality for export (0.0 - 1.0) */
  quality?: number;
}

/** Supported video output formats */
export type OutputFormat = 'webm' | 'mp4';

/** A single frame context passed during rendering */
export interface FrameContext {
  /** Current time in seconds */
  time: number;
  /** Current frame number (0-indexed) */
  frame: number;
  /** Total frames in the composition */
  totalFrames: number;
  /** Video configuration */
  config: VideoConfig;
  /** The canvas 2D rendering context */
  ctx: CanvasRenderingContext2D;
  /** The canvas element */
  canvas: HTMLCanvasElement;
  /** Easing function reference */
  easing: EasingFunction;
}

/** Type definition for an easing function */
export type EasingFunction = (progress: number) => number;

/** Keyframe definition for animations */
export interface Keyframe<T = number> {
  /** Time in seconds when this keyframe occurs */
  time: number;
  /** The value at this keyframe */
  value: T;
  /** Easing function to use from this keyframe to the next */
  easing?: EasingType | EasingFunction;
}

/** Layer properties for z-ordering and visibility */
export interface LayerProps {
  /** Z-index for draw ordering (higher = drawn later = on top) */
  zIndex?: number;
  /** Opacity from 0 to 1 */
  opacity?: number;
  /** Whether this layer is visible */
  visible?: boolean;
  /** Optional name for debugging */
  name?: string;
}

/** Transform properties for positioning and scaling */
export interface TransformProps {
  /** X position offset */
  x?: number;
  /** Y position offset */
  y?: number;
  /** Rotation in degrees */
  rotation?: number;
  /** Scale factor (1 = 100%) */
  scale?: number;
  /** Scale X independently */
  scaleX?: number;
  /** Scale Y independently */
  scaleY?: number;
  /** Origin point for transforms (default: center) */
  transformOrigin?: Point;
}

/** Common props shared by all visual components */
export interface ComponentProps extends LayerProps, TransformProps {
  /** Width of the component */
  width?: number;
  /** Height of the component */
  height?: number;
}

/** Text alignment options */
export type TextAlign = 'left' | 'center' | 'right';

/** Text baseline options */
export type TextBaseline = 'top' | 'middle' | 'bottom' | 'alphabetic';

/** Font weight options */
export type FontWeight = 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';

/** Text component props */
export interface TextProps extends ComponentProps {
  /** Text content to render */
  text: string;
  /** Font family name */
  fontFamily?: string;
  /** Font size in pixels */
  fontSize?: number;
  /** Font weight */
  fontWeight?: FontWeight;
  /** Text color */
  color?: Color;
  /** Text alignment */
  textAlign?: TextAlign;
  /** Text baseline */
  textBaseline?: TextBaseline;
  /** Maximum width for text wrapping */
  maxWidth?: number;
  /** Line height multiplier (default: 1.2) */
  lineHeight?: number;
  /** Letter spacing in pixels */
  letterSpacing?: number;
  /** Text shadow */
  shadow?: TextShadow;
  /** Whether to apply stroke to text */
  stroke?: string;
  /** Stroke width */
  strokeWidth?: number;
}

/** Text shadow definition */
export interface TextShadow {
  color: string;
  offsetX: number;
  offsetY: number;
  blur: number;
}

/** Rectangle component props */
export interface RectProps extends ComponentProps {
  /** Fill color */
  fill?: Color;
  /** Stroke color */
  stroke?: Color;
  /** Stroke width */
  strokeWidth?: number;
  /** Corner radius for rounded rectangles */
  borderRadius?: number;
  /** Gradient fill */
  gradient?: GradientProps;
}

/** Gradient definition */
export interface GradientProps {
  /** Type of gradient */
  type: 'linear' | 'radial';
  /** Start position or angle (for linear: angle in degrees) */
  start?: Point | number;
  /** End position (for linear gradients) */
  end?: Point;
  /** Color stops */
  stops: Array<{ offset: number; color: string }>;
}

/** Circle / Ellipse component props */
export interface CircleProps extends ComponentProps {
  /** Radius (for circle) */
  radius?: number;
  /** Radius X (for ellipse) */
  radiusX?: number;
  /** Radius Y (for ellipse) */
  radiusY?: number;
  /** Fill color */
  fill?: Color;
  /** Stroke color */
  stroke?: Color;
  /** Stroke width */
  strokeWidth?: number;
}

/** Image component props */
export interface ImageProps extends ComponentProps {
  /** Image source URL or path */
  src: string;
  /** How the image should be resized to fit */
  fit?: 'cover' | 'contain' | 'fill' | 'none';
  /** Border radius for clipping */
  borderRadius?: number;
  /** Opacity specifically for the image */
  opacity?: number;
}

/** Audio component props (metadata only - no actual audio playback in core engine) */
export interface AudioProps {
  /** Audio source URL or path */
  src: string;
  /** Start time in seconds */
  startAt?: number;
  /** Volume from 0 to 1 */
  volume?: number;
  /** Whether to loop the audio */
  loop?: boolean;
}

/** Transition types */
export type TransitionType = 'fade' | 'slideLeft' | 'slideRight' | 'slideUp' | 'slideDown' | 'wipe' | 'zoom' | 'dissolve';

/** Transition component props */
export interface TransitionProps {
  /** Type of transition effect */
  type: TransitionType;
  /** Duration of the transition in seconds */
  duration: number;
  /** Start time of the transition */
  startTime: number;
  /** Easing function for the transition */
  easing?: EasingType;
}

/** Subtitle position presets */
export type SubtitlePosition = 'bottom-center' | 'bottom-left' | 'bottom-right' | 'top-center' | 'center';

/** Subtitle component props */
export interface SubtitleProps extends ComponentProps {
  /** Subtitle text content */
  text: string;
  /** Font family */
  fontFamily?: string;
  /** Font size in pixels */
  fontSize?: number;
  /** Text color */
  color?: string;
  /** Background color behind text */
  backgroundColor?: string;
  /** Background opacity */
  backgroundOpacity?: number;
  /** Padding around text */
  padding?: number;
  /** Position preset */
  position?: SubtitlePosition;
  /** Border radius of background */
  borderRadius?: number;
}

/** Progress bar component props */
export interface ProgressBarProps extends ComponentProps {
  /** Current progress value (0 to 1) */
  progress: number;
  /** Bar fill color */
  fillColor?: string;
  /** Bar background color */
  backgroundColor?: string;
  /** Corner radius */
  borderRadius?: number;
  /** Bar height */
  barHeight?: number;
  /** Whether to show a label */
  showLabel?: boolean;
  /** Label text (default: percentage) */
  label?: string;
  /** Label font size */
  labelFontSize?: number;
  /** Label color */
  labelColor?: string;
}

/** Chart type options */
export type ChartType = 'bar' | 'line' | 'pie';

/** Chart component props */
export interface ChartProps extends ComponentProps {
  /** Type of chart to render */
  type: ChartType;
  /** Data points */
  data: Array<{ label: string; value: number; color?: string }>;
  /** Chart title */
  title?: string;
  /** Whether to animate the chart */
  animated?: boolean;
  /** Animation duration in seconds */
  animationDuration?: number;
  /** Colors for data series */
  colors?: string[];
  /** Show grid lines */
  showGrid?: boolean;
  /** Show labels */
  showLabels?: boolean;
  /** Show values on data points */
  showValues?: boolean;
}

/** Animated number component props */
export interface AnimatedNumberProps extends ComponentProps {
  /** Target number value */
  value: number;
  /** Starting number value */
  from?: number;
  /** Number of decimal places */
  decimals?: number;
  /** Prefix string (e.g., "$") */
  prefix?: string;
  /** Suffix string (e.g., "%") */
  suffix?: string;
  /** Font family */
  fontFamily?: string;
  /** Font size in pixels */
  fontSize?: number;
  /** Font weight */
  fontWeight?: FontWeight;
  /** Text color */
  color?: string;
  /** Text alignment */
  textAlign?: TextAlign;
}

/** Scene definition */
export interface SceneDefinition {
  /** Unique scene identifier */
  id: string;
  /** Display name */
  name?: string;
  /** Start time in seconds */
  startTime: number;
  /** End time in seconds */
  endTime: number;
  /** Duration in seconds (computed) */
  duration: number;
  /** Layers within this scene */
  layers: ComponentNode[];
  /** Background color override for this scene */
  backgroundColor?: string;
  /** Transition into this scene */
  transitionIn?: TransitionProps;
  /** Transition out of this scene */
  transitionOut?: TransitionProps;
}

/** A node in the component tree */
export interface ComponentNode {
  /** Component type identifier */
  type: string;
  /** Component properties */
  props: Record<string, any>;
  /** Child components */
  children?: ComponentNode[];
}

/** Export options */
export interface ExportOptions {
  /** Output file name */
  fileName?: string;
  /** Output directory */
  outputDir?: string;
  /** Output format */
  format?: OutputFormat;
  /** Video quality (0.0 - 1.0) */
  quality?: number;
  /** Frame rate override */
  fps?: number;
  /** Whether to show a progress callback */
  onProgress?: (progress: number) => void;
  /** Callback when export is complete */
  onComplete?: (blob: Blob) => void;
  /** Callback on error */
  onError?: (error: Error) => void;
}

/** Render result from the exporter */
export interface ExportResult {
  /** The exported video as a Blob */
  blob: Blob;
  /** URL to the blob (for download) */
  url: string;
  /** Duration of the exported video in seconds */
  duration: number;
  /** File size in bytes */
  size: number;
  /** MIME type */
  mimeType: string;
}

/** Parsed data from CSV or JSON sources */
export interface ParsedData {
  /** Column headers (for CSV) or keys (for JSON objects) */
  headers: string[];
  /** Array of row objects */
  rows: Record<string, string | number>[];
  /** Total number of rows */
  rowCount: number;
}

/** Video format preset */
export interface FormatPreset {
  /** Preset name */
  name: string;
  /** Display name */
  label: string;
  /** Description */
  description: string;
  /** Video configuration */
  config: VideoConfig;
  /** Typical use case */
  useCase: string;
}

/** Spring animation config */
export interface SpringConfig {
  /** Stiffness of the spring (default: 100) */
  stiffness?: number;
  /** Damping ratio (default: 10) */
  damping?: number;
  /** Mass of the object (default: 1) */
  mass?: number;
}
