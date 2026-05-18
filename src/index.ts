/**
 * VideoForge - Main Entry Point
 * Exports all public APIs for the video creation engine.
 */

// Core classes
export { VideoComposition } from './core/composition';
export { Timeline } from './core/timeline';
export { CanvasRenderer } from './core/renderer';
export { VideoExporter } from './core/exporter';
export { Scene } from './core/scene';

// Types
export type {
  VideoConfig,
  FrameContext,
  ComponentNode,
  Keyframe,
  EasingType,
  EasingFunction,
  Color,
  ColorRGBA,
  Point,
  Size,
  Rect as RectBounds,
  LayerProps,
  TransformProps,
  ComponentProps,
  TextProps,
  RectProps,
  CircleProps,
  ImageProps,
  AudioProps,
  TransitionType,
  TransitionProps,
  SubtitlePosition,
  SubtitleProps,
  ProgressBarProps,
  ChartType,
  ChartProps,
  AnimatedNumberProps,
  SceneDefinition,
  ExportOptions,
  ExportResult,
  OutputFormat,
  ParsedData,
  FormatPreset,
  SpringConfig,
  GradientProps,
  TextShadow,
  TextAlign,
  TextBaseline,
  FontWeight,
} from './core/types';

// Components
export {
  Video,
  Sequence,
  AbsoluteFill,
  Text,
  Rect,
  Circle,
  Image,
  Audio,
  Transition,
  Subtitle,
  ProgressBar,
  Chart,
  AnimatedNumber,
} from './components';

// Templates
export {
  socialMediaTemplate,
  dataReportTemplate,
  productDemoTemplate,
  textSlideshowTemplate,
} from './templates';

// Presets
export {
  FORMAT_PRESETS,
  getPreset,
  getAllPresets,
  YOUTUBE_1080P,
  YOUTUBE_4K,
  TIKTOK,
  INSTAGRAM_REELS,
  INSTAGRAM_SQUARE,
  TWITTER,
  WECHAT_MOMENTS,
  BILIBILI,
  GIF_SHORT,
} from './presets';

// Utilities
export {
  // Easing
  linear,
  easeIn,
  easeOut,
  easeInOut,
  easeInCubic,
  easeOutCubic,
  easeInOutCubic,
  bounce,
  elastic,
  spring,
  backOut,
  backIn,
  cubicBezier,
  getEasingFunction,
} from './utils/easing';

export {
  // Interpolation
  interpolate,
  springInterpolate,
  interpolateMulti,
  interpolateColor,
  interpolatePoint,
  timeToFrame,
  frameToTime,
  totalFrames,
  remapProgress,
  repeatProgress,
  pingPong,
} from './utils/interpolate';

export {
  // Color
  hexToRgba,
  rgbaToHex,
  rgbToHex,
  hexToRgb,
  withAlpha,
  lerpColor,
  parseColor,
  lighten,
  darken,
  rgbToHsl,
  hslToRgb,
} from './utils/color';

export {
  // Math
  clamp,
  lerp,
  degToRad,
  radToDeg,
  roundTo,
  mapRange,
  distance,
  normalize,
  wrap,
  approximatelyEqual,
  randomRange,
  randomInt,
} from './utils/math';

export {
  // Font loading
  loadFont,
  loadChineseFont,
  loadDefaultChineseFont,
  isFontLoaded,
  isFontAvailable,
  getAvailableChineseFonts,
  waitForFont,
} from './utils/font-loader';
export type { FontLoadResult, ChineseFontName } from './utils/font-loader';

export {
  // Data parsing
  parseCSV,
  parseJSON,
  loadCSV,
  loadJSON,
  filterData,
  sortData,
  getDataSummary,
} from './utils/data-parser';
