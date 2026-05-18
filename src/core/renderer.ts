/**
 * VideoForge Renderer Class
 * Canvas-based frame rendering engine.
 * Takes a composition and renders individual frames to an HTML5 Canvas.
 */

import {
  VideoComposition,
} from './composition';
import {
  FrameContext,
  ComponentNode,
  VideoConfig,
  Color,
  GradientProps,
  TextProps,
  RectProps,
  CircleProps,
  ImageProps,
  SubtitleProps,
  ProgressBarProps,
  ChartProps,
  AnimatedNumberProps,
  TransitionProps,
  TransitionType,
} from './types';
import { clamp, lerp, degToRad } from '../utils/math';
import { getEasingFunction } from '../utils/easing';
import { interpolate } from '../utils/interpolate';
import { hexToRgba, parseColor } from '../utils/color';

/** Cached image elements for reuse across frames */
const imageCache = new Map<string, HTMLImageElement>();

/**
 * CanvasRenderer renders frames of a VideoComposition to an HTML5 Canvas.
 * It traverses the component tree and draws each component using the
 * Canvas 2D API.
 */
export class CanvasRenderer {
  /** The composition being rendered */
  private composition: VideoComposition;

  /** The canvas element */
  private canvas: HTMLCanvasElement;

  /** The 2D rendering context */
  private ctx: CanvasRenderingContext2D;

  /**
   * Create a new CanvasRenderer.
   * @param composition - The video composition to render
   * @param canvas - Optional canvas element (will create one if not provided)
   */
  constructor(composition: VideoComposition, canvas?: HTMLCanvasElement) {
    this.composition = composition;
    const config = composition.config;

    if (canvas) {
      this.canvas = canvas;
    } else {
      this.canvas = document.createElement('canvas');
    }

    this.canvas.width = config.width;
    this.canvas.height = config.height;

    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to get 2D rendering context from canvas');
    }
    this.ctx = ctx;
  }

  /** Get the canvas element */
  getCanvas(): HTMLCanvasElement {
    return this.canvas;
  }

  /** Get the 2D rendering context */
  getContext(): CanvasRenderingContext2D {
    return this.ctx;
  }

  /**
   * Render a single frame at the given time.
   * @param time - Time in seconds
   * @returns The canvas element with the rendered frame
   */
  renderFrame(time: number): HTMLCanvasElement {
    const { config } = this.composition;
    const frame = Math.floor(time * config.fps);

    // Create frame context
    const frameCtx: FrameContext = {
      time,
      frame,
      totalFrames: this.composition.totalFrames,
      config,
      ctx: this.ctx,
      canvas: this.canvas,
      easing: getEasingFunction('linear'),
    };

    // Clear canvas with background color
    this.clearCanvas(frameCtx);

    // Render all layers at this time
    const layers = this.composition.getLayersAtTime(time);
    for (const layer of layers) {
      this.renderComponent(layer, frameCtx);
    }

    return this.canvas;
  }

  /**
   * Render a specific frame by frame number.
   * @param frameNumber - Frame number (0-indexed)
   * @returns The canvas element with the rendered frame
   */
  renderFrameByNumber(frameNumber: number): HTMLCanvasElement {
    const time = frameNumber / this.composition.config.fps;
    return this.renderFrame(time);
  }

  /**
   * Clear the canvas with the background color.
   * @param frameCtx - Current frame context
   */
  private clearCanvas(frameCtx: FrameContext): void {
    const { ctx, config } = frameCtx;

    // Check if the active scene has a background color override
    const activeScene = this.composition.getSceneAtTime(frameCtx.time);
    const bgColor = activeScene?.backgroundColor || config.backgroundColor || '#000000';

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, config.width, config.height);
  }

  /**
   * Render a component node and its children.
   * @param node - The component node to render
   * @param frameCtx - Current frame context
   */
  private renderComponent(node: ComponentNode, frameCtx: FrameContext): void {
    const { ctx } = frameCtx;
    const props = node.props;

    // Check visibility
    if (props.visible === false) {
      return;
    }

    // Save canvas state before rendering this component
    ctx.save();

    // Apply transforms
    this.applyTransforms(props, frameCtx);

    // Apply opacity
    const opacity = props.opacity ?? 1;
    if (opacity < 1) {
      ctx.globalAlpha = opacity;
    }

    // Render based on component type
    switch (node.type) {
      case 'Video':
        // Root component - just render children
        break;
      case 'Sequence':
        // Sequence - render children if within time range
        this.renderSequence(node, frameCtx);
        break;
      case 'AbsoluteFill':
        // Full-screen container - render children
        this.renderAbsoluteFill(node, frameCtx);
        break;
      case 'Text':
        this.renderText(props as TextProps, frameCtx);
        break;
      case 'Rect':
        this.renderRect(props as RectProps, frameCtx);
        break;
      case 'Circle':
        this.renderCircle(props as CircleProps, frameCtx);
        break;
      case 'Image':
        this.renderImage(props as ImageProps, frameCtx);
        break;
      case 'Audio':
        // Audio is metadata-only, nothing to render
        break;
      case 'Transition':
        this.renderTransition(props as TransitionProps, frameCtx);
        break;
      case 'Subtitle':
        this.renderSubtitle(props as SubtitleProps, frameCtx);
        break;
      case 'ProgressBar':
        this.renderProgressBar(props as ProgressBarProps, frameCtx);
        break;
      case 'Chart':
        this.renderChart(props as ChartProps, frameCtx);
        break;
      case 'AnimatedNumber':
        this.renderAnimatedNumber(props as AnimatedNumberProps, frameCtx);
        break;
      default:
        console.warn(`Unknown component type: ${node.type}`);
    }

    // Restore canvas state
    ctx.restore();
  }

  /**
   * Apply transform properties to the canvas context.
   * @param props - Component properties
   * @param frameCtx - Current frame context
   */
  private applyTransforms(props: Record<string, any>, frameCtx: FrameContext): void {
    const { ctx, config } = frameCtx;
    const x = props.x ?? 0;
    const y = props.y ?? 0;
    const rotation = props.rotation ?? 0;
    const scale = props.scale ?? 1;
    const scaleX = props.scaleX ?? scale;
    const scaleY = props.scaleY ?? scale;
    const origin = props.transformOrigin ?? {
      x: config.width / 2,
      y: config.height / 2,
    };

    // Translate to position
    ctx.translate(x, y);

    // Apply rotation around origin
    if (rotation !== 0) {
      ctx.translate(origin.x, origin.y);
      ctx.rotate(degToRad(rotation));
      ctx.translate(-origin.x, -origin.y);
    }

    // Apply scale
    if (scaleX !== 1 || scaleY !== 1) {
      ctx.scale(scaleX, scaleY);
    }
  }

  /**
   * Render a Sequence component (time-range container).
   * @param node - The sequence component node
   * @param frameCtx - Current frame context
   */
  private renderSequence(node: ComponentNode, frameCtx: FrameContext): void {
    const { from, to, ...rest } = node.props;
    const startTime = from ?? 0;
    const endTime = to ?? frameCtx.config.duration;

    // Only render children if within the sequence time range
    if (frameCtx.time >= startTime && frameCtx.time <= endTime) {
      if (node.children) {
        for (const child of node.children) {
          this.renderComponent(child, frameCtx);
        }
      }
    }
  }

  /**
   * Render an AbsoluteFill component (full-screen container).
   * @param node - The absolute fill component node
   * @param frameCtx - Current frame context
   */
  private renderAbsoluteFill(node: ComponentNode, frameCtx: FrameContext): void {
    const { ctx, config } = frameCtx;
    const props = node.props;

    // Optionally fill the background
    if (props.style?.backgroundColor) {
      ctx.fillStyle = props.style.backgroundColor;
      ctx.fillRect(0, 0, config.width, config.height);
    }

    // Render children
    if (node.children) {
      for (const child of node.children) {
        this.renderComponent(child, frameCtx);
      }
    }
  }

  /**
   * Render a Text component.
   * @param props - Text component properties
   * @param frameCtx - Current frame context
   */
  private renderText(props: TextProps, frameCtx: FrameContext): void {
    const { ctx, config } = frameCtx;

    const text = props.text ?? '';
    const fontFamily = props.fontFamily || 'sans-serif';
    const fontSize = props.fontSize || 48;
    const fontWeight = props.fontWeight || 'normal';
    const color = typeof props.color === 'string' ? props.color : '#ffffff';
    const textAlign = props.textAlign || 'left';
    const textBaseline = props.textBaseline || 'top';
    const maxWidth = props.maxWidth;
    const lineHeight = props.lineHeight || 1.2;
    const letterSpacing = props.letterSpacing || 0;

    // Set font
    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    ctx.fillStyle = color;
    ctx.textAlign = textAlign;
    ctx.textBaseline = textBaseline;

    // Apply text shadow
    if (props.shadow) {
      ctx.shadowColor = props.shadow.color;
      ctx.shadowOffsetX = props.shadow.offsetX;
      ctx.shadowOffsetY = props.shadow.offsetY;
      ctx.shadowBlur = props.shadow.blur;
    }

    // Handle text wrapping
    const lines = this.wrapText(text, maxWidth, ctx);
    const lineHeightPx = fontSize * lineHeight;

    const x = props.x ?? 0;
    const y = props.y ?? 0;

    lines.forEach((line, index) => {
      const lineY = y + index * lineHeightPx;

      // Apply letter spacing
      if (letterSpacing !== 0) {
        this.drawTextWithSpacing(ctx, line, x, lineY, letterSpacing);
      } else {
        ctx.fillText(line, x, lineY);
      }
    });

    // Apply stroke if specified
    if (props.stroke) {
      ctx.strokeStyle = props.stroke;
      ctx.lineWidth = props.strokeWidth || 2;
      lines.forEach((line, index) => {
        const lineY = y + index * lineHeightPx;
        ctx.strokeText(line, x, lineY);
      });
    }

    // Reset shadow
    ctx.shadowColor = 'transparent';
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.shadowBlur = 0;
  }

  /**
   * Wrap text into lines based on max width.
   * @param text - The text to wrap
   * @param maxWidth - Maximum width in pixels (undefined = no wrap)
   * @param ctx - Canvas context for measuring text
   * @returns Array of text lines
   */
  private wrapText(
    text: string,
    maxWidth: number | undefined,
    ctx: CanvasRenderingContext2D
  ): string[] {
    if (!maxWidth) {
      // Split by newlines only
      return text.split('\n');
    }

    const paragraphs = text.split('\n');
    const lines: string[] = [];

    for (const paragraph of paragraphs) {
      if (paragraph === '') {
        lines.push('');
        continue;
      }

      const words = paragraph.split(' ');
      let currentLine = '';

      for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const metrics = ctx.measureText(testLine);

        if (metrics.width > maxWidth && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }

      if (currentLine) {
        lines.push(currentLine);
      }
    }

    return lines;
  }

  /**
   * Draw text with letter spacing.
   * @param ctx - Canvas context
   * @param text - Text to draw
   * @param x - X position
   * @param y - Y position
   * @param spacing - Letter spacing in pixels
   */
  private drawTextWithSpacing(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    spacing: number
  ): void {
    const originalAlign = ctx.textAlign;
    ctx.textAlign = 'left';

    let currentX = x;
    for (const char of text) {
      ctx.fillText(char, currentX, y);
      currentX += ctx.measureText(char).width + spacing;
    }

    ctx.textAlign = originalAlign;
  }

  /**
   * Render a Rect component.
   * @param props - Rectangle component properties
   * @param frameCtx - Current frame context
   */
  private renderRect(props: RectProps, frameCtx: FrameContext): void {
    const { ctx } = frameCtx;

    const x = props.x ?? 0;
    const y = props.y ?? 0;
    const width = props.width ?? 100;
    const height = props.height ?? 100;
    const borderRadius = props.borderRadius ?? 0;
    const strokeWidth = props.strokeWidth ?? 0;

    // Create path with optional rounded corners
    ctx.beginPath();
    if (borderRadius > 0) {
      const r = Math.min(borderRadius, width / 2, height / 2);
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + width - r, y);
      ctx.arcTo(x + width, y, x + width, y + r, r);
      ctx.lineTo(x + width, y + height - r);
      ctx.arcTo(x + width, y + height, x + width - r, y + height, r);
      ctx.lineTo(x + r, y + height);
      ctx.arcTo(x, y + height, x, y + height - r, r);
      ctx.lineTo(x, y + r);
      ctx.arcTo(x, y, x + r, y, r);
    } else {
      ctx.rect(x, y, width, height);
    }
    ctx.closePath();

    // Apply gradient fill if specified
    if (props.gradient) {
      const gradient = this.createGradient(props.gradient, x, y, width, height, ctx);
      ctx.fillStyle = gradient;
    } else if (props.fill) {
      ctx.fillStyle = typeof props.fill === 'string' ? props.fill : '#ffffff';
    }

    ctx.fill();

    // Apply stroke
    if (strokeWidth > 0 && props.stroke) {
      ctx.strokeStyle = typeof props.stroke === 'string' ? props.stroke : '#000000';
      ctx.lineWidth = strokeWidth;
      ctx.stroke();
    }
  }

  /**
   * Create a CanvasGradient from gradient props.
   * @param gradient - Gradient configuration
   * @param x - Element x position
   * @param y - Element y position
   * @param width - Element width
   * @param height - Element height
   * @param ctx - Canvas context
   * @returns CanvasGradient
   */
  private createGradient(
    gradient: GradientProps,
    x: number,
    y: number,
    width: number,
    height: number,
    ctx: CanvasRenderingContext2D
  ): CanvasGradient {
    let canvasGradient: CanvasGradient;

    if (gradient.type === 'linear') {
      const angle = (typeof gradient.start === 'number' ? gradient.start : 0) * (Math.PI / 180);
      const cx = x + width / 2;
      const cy = y + height / 2;
      const len = Math.max(width, height) / 2;

      const x1 = cx - Math.cos(angle) * len;
      const y1 = cy - Math.sin(angle) * len;
      const x2 = cx + Math.cos(angle) * len;
      const y2 = cy + Math.sin(angle) * len;

      canvasGradient = ctx.createLinearGradient(x1, y1, x2, y2);
    } else {
      // Radial gradient
      const cx = x + width / 2;
      const cy = y + height / 2;
      const radius = Math.max(width, height) / 2;
      canvasGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    }

    // Add color stops
    for (const stop of gradient.stops) {
      canvasGradient.addColorStop(
        clamp(stop.offset, 0, 1),
        stop.color
      );
    }

    return canvasGradient;
  }

  /**
   * Render a Circle component.
   * @param props - Circle component properties
   * @param frameCtx - Current frame context
   */
  private renderCircle(props: CircleProps, frameCtx: FrameContext): void {
    const { ctx } = frameCtx;

    const x = props.x ?? 0;
    const y = props.y ?? 0;
    const radiusX = props.radiusX ?? props.radius ?? 50;
    const radiusY = props.radiusY ?? props.radius ?? 50;
    const strokeWidth = props.strokeWidth ?? 0;

    ctx.beginPath();
    ctx.ellipse(
      x + (props.width ?? radiusX * 2) / 2,
      y + (props.height ?? radiusY * 2) / 2,
      radiusX,
      radiusY,
      0,
      0,
      Math.PI * 2
    );
    ctx.closePath();

    if (props.fill) {
      ctx.fillStyle = typeof props.fill === 'string' ? props.fill : '#ffffff';
      ctx.fill();
    }

    if (strokeWidth > 0 && props.stroke) {
      ctx.strokeStyle = typeof props.stroke === 'string' ? props.stroke : '#000000';
      ctx.lineWidth = strokeWidth;
      ctx.stroke();
    }
  }

  /**
   * Render an Image component.
   * @param props - Image component properties
   * @param frameCtx - Current frame context
   */
  private renderImage(props: ImageProps, frameCtx: FrameContext): void {
    const { ctx } = frameCtx;

    const x = props.x ?? 0;
    const y = props.y ?? 0;
    const width = props.width ?? 100;
    const height = props.height ?? 100;
    const borderRadius = props.borderRadius ?? 0;
    const imgOpacity = props.opacity ?? 1;

    // Get cached or load image
    const img = imageCache.get(props.src);
    if (!img || !img.complete) {
      // Draw a placeholder rectangle if image is not loaded yet
      ctx.fillStyle = '#333333';
      ctx.fillRect(x, y, width, height);
      ctx.fillStyle = '#666666';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Loading...', x + width / 2, y + height / 2);
      return;
    }

    // Save state for clipping (border radius)
    ctx.save();
    ctx.globalAlpha *= imgOpacity;

    if (borderRadius > 0) {
      ctx.beginPath();
      const r = Math.min(borderRadius, width / 2, height / 2);
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + width - r, y);
      ctx.arcTo(x + width, y, x + width, y + r, r);
      ctx.lineTo(x + width, y + height - r);
      ctx.arcTo(x + width, y + height, x + width - r, y + height, r);
      ctx.lineTo(x + r, y + height);
      ctx.arcTo(x, y + height, x, y + height - r, r);
      ctx.lineTo(x, y + r);
      ctx.arcTo(x, y, x + r, y, r);
      ctx.closePath();
      ctx.clip();
    }

    // Calculate draw dimensions based on fit mode
    const fit = props.fit || 'fill';
    let drawX = x;
    let drawY = y;
    let drawW = width;
    let drawH = height;

    if (fit === 'contain') {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = width / height;
      if (imgRatio > boxRatio) {
        drawH = width / imgRatio;
        drawY = y + (height - drawH) / 2;
      } else {
        drawW = height * imgRatio;
        drawX = x + (width - drawW) / 2;
      }
    } else if (fit === 'cover') {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = width / height;
      if (imgRatio > boxRatio) {
        drawW = height * imgRatio;
        drawX = x + (width - drawW) / 2;
      } else {
        drawH = width / imgRatio;
        drawY = y + (height - drawH) / 2;
      }
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();
  }

  /**
   * Preload an image for later rendering.
   * @param src - Image source URL
   * @returns Promise that resolves when the image is loaded
   */
  static async preloadImage(src: string): Promise<void> {
    if (imageCache.has(src)) {
      return;
    }

    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        imageCache.set(src, img);
        resolve();
      };
      img.onerror = (err) => {
        reject(new Error(`Failed to load image: ${src}`));
      };
      img.src = src;
    });
  }

  /**
   * Clear the image cache.
   */
  static clearImageCache(): void {
    imageCache.clear();
  }

  /**
   * Render a Transition effect.
   * @param props - Transition component properties
   * @param frameCtx - Current frame context
   */
  private renderTransition(props: TransitionProps, frameCtx: FrameContext): void {
    const { ctx, config } = frameCtx;
    const { type, duration, startTime, easing: easingType } = props;

    const elapsed = frameCtx.time - startTime;
    if (elapsed < 0 || elapsed > duration) {
      return;
    }

    const progress = clamp(elapsed / duration, 0, 1);
    const easingFn = easingType
      ? getEasingFunction(easingType)
      : getEasingFunction('easeInOut');
    const easedProgress = easingFn(progress);

    switch (type) {
      case 'fade':
        ctx.fillStyle = `rgba(0, 0, 0, ${1 - easedProgress})`;
        ctx.fillRect(0, 0, config.width, config.height);
        break;

      case 'slideLeft':
        ctx.save();
        ctx.translate(-config.width * easedProgress, 0);
        ctx.restore();
        break;

      case 'slideRight':
        ctx.save();
        ctx.translate(config.width * easedProgress, 0);
        ctx.restore();
        break;

      case 'slideUp':
        ctx.save();
        ctx.translate(0, -config.height * easedProgress);
        ctx.restore();
        break;

      case 'slideDown':
        ctx.save();
        ctx.translate(0, config.height * easedProgress);
        ctx.restore();
        break;

      case 'wipe':
        ctx.fillStyle = `rgba(0, 0, 0, ${1 - easedProgress})`;
        ctx.fillRect(
          0,
          0,
          config.width * (1 - easedProgress),
          config.height
        );
        break;

      case 'zoom':
        ctx.save();
        const scale = 1 + (1 - easedProgress) * 0.5;
        ctx.translate(config.width / 2, config.height / 2);
        ctx.scale(scale, scale);
        ctx.translate(-config.width / 2, -config.height / 2);
        ctx.restore();
        break;

      case 'dissolve':
        // Simulate dissolve with random noise
        ctx.fillStyle = `rgba(0, 0, 0, ${(1 - easedProgress) * 0.5})`;
        ctx.fillRect(0, 0, config.width, config.height);
        break;

      default:
        console.warn(`Unknown transition type: ${type}`);
    }
  }

  /**
   * Render a Subtitle component.
   * @param props - Subtitle component properties
   * @param frameCtx - Current frame context
   */
  private renderSubtitle(props: SubtitleProps, frameCtx: FrameContext): void {
    const { ctx, config } = frameCtx;

    const text = props.text ?? '';
    const fontFamily = props.fontFamily || 'sans-serif';
    const fontSize = props.fontSize || 36;
    const color = props.color || '#ffffff';
    const bgColor = props.backgroundColor || 'rgba(0, 0, 0, 0.7)';
    const bgOpacity = props.backgroundOpacity ?? 0.7;
    const padding = props.padding || 16;
    const borderRadius = props.borderRadius ?? 8;
    const position = props.position || 'bottom-center';

    // Measure text
    ctx.font = `bold ${fontSize}px ${fontFamily}`;
    const textMetrics = ctx.measureText(text);
    const textWidth = textMetrics.width;
    const textHeight = fontSize * 1.2;

    // Calculate position based on preset
    let x: number;
    let y: number;

    switch (position) {
      case 'bottom-center':
        x = (config.width - textWidth) / 2 - padding;
        y = config.height - textHeight - padding * 3;
        break;
      case 'bottom-left':
        x = padding;
        y = config.height - textHeight - padding * 3;
        break;
      case 'bottom-right':
        x = config.width - textWidth - padding * 2;
        y = config.height - textHeight - padding * 3;
        break;
      case 'top-center':
        x = (config.width - textWidth) / 2 - padding;
        y = padding * 2;
        break;
      case 'center':
        x = (config.width - textWidth) / 2 - padding;
        y = (config.height - textHeight) / 2 - padding;
        break;
      default:
        x = (config.width - textWidth) / 2 - padding;
        y = config.height - textHeight - padding * 3;
    }

    const bgWidth = textWidth + padding * 2;
    const bgHeight = textHeight + padding * 2;

    // Draw background
    ctx.save();
    ctx.globalAlpha = bgOpacity;
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    const r = Math.min(borderRadius, bgWidth / 2, bgHeight / 2);
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + bgWidth - r, y);
    ctx.arcTo(x + bgWidth, y, x + bgWidth, y + r, r);
    ctx.lineTo(x + bgWidth, y + bgHeight - r);
    ctx.arcTo(x + bgWidth, y + bgHeight, x + bgWidth - r, y + bgHeight, r);
    ctx.lineTo(x + r, y + bgHeight);
    ctx.arcTo(x, y + bgHeight, x, y + bgHeight - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Draw text
    ctx.fillStyle = color;
    ctx.font = `bold ${fontSize}px ${fontFamily}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(text, x + padding, y + padding);
  }

  /**
   * Render a ProgressBar component.
   * @param props - Progress bar component properties
   * @param frameCtx - Current frame context
   */
  private renderProgressBar(props: ProgressBarProps, frameCtx: FrameContext): void {
    const { ctx } = frameCtx;

    const x = props.x ?? 0;
    const y = props.y ?? 0;
    const width = props.width ?? 400;
    const barHeight = props.barHeight ?? 20;
    const progress = clamp(props.progress ?? 0, 0, 1);
    const fillColor = props.fillColor || '#4CAF50';
    const bgColor = props.backgroundColor || '#333333';
    const borderRadius = props.borderRadius ?? barHeight / 2;

    // Draw background
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    const r = Math.min(borderRadius, barHeight / 2);
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.arcTo(x + width, y, x + width, y + r, r);
    ctx.lineTo(x + width, y + barHeight - r);
    ctx.arcTo(x + width, y + barHeight, x + width - r, y + barHeight, r);
    ctx.lineTo(x + r, y + barHeight);
    ctx.arcTo(x, y + barHeight, x, y + barHeight - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
    ctx.fill();

    // Draw fill
    const fillWidth = Math.max(barHeight, width * progress); // minimum width = height for rounded ends
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    const fr = Math.min(borderRadius, barHeight / 2);
    ctx.moveTo(x + fr, y);
    ctx.lineTo(x + fillWidth - fr, y);
    ctx.arcTo(x + fillWidth, y, x + fillWidth, y + fr, fr);
    ctx.lineTo(x + fillWidth, y + barHeight - fr);
    ctx.arcTo(x + fillWidth, y + barHeight, x + fillWidth - fr, y + barHeight, fr);
    ctx.lineTo(x + fr, y + barHeight);
    ctx.arcTo(x, y + barHeight, x, y + barHeight - fr, fr);
    ctx.lineTo(x, y + fr);
    ctx.arcTo(x, y, x + fr, y, fr);
    ctx.closePath();
    ctx.fill();

    // Draw label
    if (props.showLabel) {
      const label = props.label ?? `${Math.round(progress * 100)}%`;
      const labelFontSize = props.labelFontSize || 14;
      const labelColor = props.labelColor || '#ffffff';

      ctx.fillStyle = labelColor;
      ctx.font = `bold ${labelFontSize}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + width / 2, y + barHeight / 2);
    }
  }

  /**
   * Render a Chart component.
   * @param props - Chart component properties
   * @param frameCtx - Current frame context
   */
  private renderChart(props: ChartProps, frameCtx: FrameContext): void {
    const { ctx } = frameCtx;

    const x = props.x ?? 0;
    const y = props.y ?? 0;
    const width = props.width ?? 600;
    const height = props.height ?? 400;
    const data = props.data || [];
    const type = props.type || 'bar';
    const animated = props.animated ?? true;
    const animDuration = props.animationDuration ?? 1;
    const colors = props.colors || [
      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
      '#FF9F40', '#FF6384', '#C9CBCF', '#7BC8A4', '#E7E9ED',
    ];
    const showGrid = props.showGrid ?? true;
    const showLabels = props.showLabels ?? true;
    const showValues = props.showValues ?? true;

    if (data.length === 0) return;

    // Calculate animation progress
    let animProgress = 1;
    if (animated) {
      const scene = this.composition.getSceneAtTime(frameCtx.time);
      if (scene) {
        const localTime = scene.getLocalTime(frameCtx.time);
        animProgress = clamp(localTime / animDuration, 0, 1);
        const easingFn = getEasingFunction('easeOut');
        animProgress = easingFn(animProgress);
      }
    }

    // Draw title
    if (props.title) {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(props.title, x + width / 2, y);
    }

    const chartY = props.title ? y + 40 : y;
    const chartHeight = props.title ? height - 50 : height;
    const maxValue = Math.max(...data.map((d) => d.value), 1);

    if (type === 'bar') {
      this.renderBarChart(
        ctx, data, x, chartY, width, chartHeight,
        maxValue, animProgress, colors, showGrid, showLabels, showValues
      );
    } else if (type === 'line') {
      this.renderLineChart(
        ctx, data, x, chartY, width, chartHeight,
        maxValue, animProgress, colors, showGrid, showLabels, showValues
      );
    } else if (type === 'pie') {
      this.renderPieChart(
        ctx, data, x, chartY, width, chartHeight,
        animProgress, colors, showLabels, showValues
      );
    }
  }

  /**
   * Render a bar chart.
   */
  private renderBarChart(
    ctx: CanvasRenderingContext2D,
    data: Array<{ label: string; value: number; color?: string }>,
    x: number, y: number, width: number, height: number,
    maxValue: number, animProgress: number, colors: string[],
    showGrid: boolean, showLabels: boolean, showValues: boolean
  ): void {
    const padding = { top: 20, right: 20, bottom: 50, left: 60 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    const barWidth = chartWidth / data.length * 0.7;
    const barGap = chartWidth / data.length * 0.3;

    // Draw grid
    if (showGrid) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 5; i++) {
        const gy = y + padding.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(x + padding.left, gy);
        ctx.lineTo(x + width - padding.right, gy);
        ctx.stroke();

        // Grid labels
        const value = Math.round(maxValue * (1 - i / 5));
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(value), x + padding.left - 10, gy);
      }
    }

    // Draw bars
    data.forEach((item, index) => {
      const barX = x + padding.left + (chartWidth / data.length) * index + barGap / 2;
      const barHeight = (item.value / maxValue) * chartHeight * animProgress;
      const barY = y + padding.top + chartHeight - barHeight;

      // Bar fill
      const color = item.color || colors[index % colors.length];
      ctx.fillStyle = color;
      ctx.fillRect(barX, barY, barWidth, barHeight);

      // Labels
      if (showLabels) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(
          item.label,
          barX + barWidth / 2,
          y + padding.top + chartHeight + 10
        );
      }

      // Values
      if (showValues && animProgress > 0.5) {
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(
          String(item.value),
          barX + barWidth / 2,
          barY - 5
        );
      }
    });
  }

  /**
   * Render a line chart.
   */
  private renderLineChart(
    ctx: CanvasRenderingContext2D,
    data: Array<{ label: string; value: number; color?: string }>,
    x: number, y: number, width: number, height: number,
    maxValue: number, animProgress: number, colors: string[],
    showGrid: boolean, showLabels: boolean, showValues: boolean
  ): void {
    const padding = { top: 20, right: 20, bottom: 50, left: 60 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    // Draw grid
    if (showGrid) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 5; i++) {
        const gy = y + padding.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(x + padding.left, gy);
        ctx.lineTo(x + width - padding.right, gy);
        ctx.stroke();

        const value = Math.round(maxValue * (1 - i / 5));
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(value), x + padding.left - 10, gy);
      }
    }

    // Calculate points
    const points = data.map((item, index) => ({
      x: x + padding.left + (chartWidth / (data.length - 1 || 1)) * index,
      y:
        y +
        padding.top +
        chartHeight -
        (item.value / maxValue) * chartHeight * animProgress,
      value: item.value,
      label: item.label,
      color: item.color || colors[index % colors.length],
    }));

    // Draw line
    const lineColor = colors[0];
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });
    ctx.stroke();

    // Draw area fill
    ctx.fillStyle = lineColor.replace(')', ', 0.1)').replace('rgb', 'rgba');
    ctx.beginPath();
    ctx.moveTo(points[0].x, y + padding.top + chartHeight);
    points.forEach((point) => ctx.lineTo(point.x, point.y));
    ctx.lineTo(points[points.length - 1].x, y + padding.top + chartHeight);
    ctx.closePath();
    ctx.fill();

    // Draw points and labels
    points.forEach((point, index) => {
      // Point dot
      ctx.fillStyle = point.color;
      ctx.beginPath();
      ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
      ctx.fill();

      // Label
      if (showLabels) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(point.label, point.x, y + padding.top + chartHeight + 10);
      }

      // Value
      if (showValues && animProgress > 0.5) {
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(String(point.value), point.x, point.y - 10);
      }
    });
  }

  /**
   * Render a pie chart.
   */
  private renderPieChart(
    ctx: CanvasRenderingContext2D,
    data: Array<{ label: string; value: number; color?: string }>,
    x: number, y: number, width: number, height: number,
    animProgress: number, colors: string[],
    showLabels: boolean, showValues: boolean
  ): void {
    const centerX = x + width / 2;
    const centerY = y + height / 2;
    const radius = Math.min(width, height) / 2 - 40;
    const total = data.reduce((sum, d) => sum + d.value, 0) || 1;

    let startAngle = -Math.PI / 2;

    data.forEach((item, index) => {
      const sliceAngle = (item.value / total) * Math.PI * 2 * animProgress;
      const endAngle = startAngle + sliceAngle;
      const color = item.color || colors[index % colors.length];

      // Draw slice
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fill();

      // Draw label
      if (showLabels && animProgress > 0.5) {
        const midAngle = startAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(midAngle) * (radius + 20);
        const labelY = centerY + Math.sin(midAngle) * (radius + 20);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.label, labelX, labelY);

        if (showValues) {
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText(
            `${Math.round((item.value / total) * 100)}%`,
            labelX,
            labelY + 16
          );
        }
      }

      startAngle = endAngle;
    });
  }

  /**
   * Render an AnimatedNumber component.
   * @param props - Animated number component properties
   * @param frameCtx - Current frame context
   */
  private renderAnimatedNumber(props: AnimatedNumberProps, frameCtx: FrameContext): void {
    const { ctx } = frameCtx;

    const targetValue = props.value ?? 0;
    const fromValue = props.from ?? 0;
    const decimals = props.decimals ?? 0;
    const prefix = props.prefix ?? '';
    const suffix = props.suffix ?? '';
    const fontFamily = props.fontFamily || 'sans-serif';
    const fontSize = props.fontSize || 48;
    const color = props.color || '#ffffff';
    const textAlign = props.textAlign || 'center';

    // Calculate animation progress based on scene time
    let progress = 1;
    const scene = this.composition.getSceneAtTime(frameCtx.time);
    if (scene) {
      progress = scene.getProgress(frameCtx.time);
      const easingFn = getEasingFunction('easeOut');
      progress = easingFn(progress);
    }

    const currentValue = fromValue + (targetValue - fromValue) * progress;
    const displayValue = currentValue.toFixed(decimals);
    const text = `${prefix}${displayValue}${suffix}`;

    const x = props.x ?? 0;
    const y = props.y ?? 0;

    ctx.fillStyle = color;
    ctx.font = `bold ${fontSize}px ${fontFamily}`;
    ctx.textAlign = textAlign;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
  }
}
