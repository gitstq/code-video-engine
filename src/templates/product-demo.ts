/**
 * Product Demo Video Template
 * 16:9 horizontal format for product demonstrations.
 * Features feature highlights, transitions, and call-to-action screens.
 */

import { VideoComposition } from '../core/composition';
import { Scene } from '../core/scene';
import { Text } from '../components/Text';
import { Rect } from '../components/Rect';
import { Circle } from '../components/Circle';
import { Subtitle } from '../components/Subtitle';
import { Transition } from '../components/Transition';

/** Configuration for the product demo template */
export interface ProductDemoTemplateConfig {
  /** Product name */
  productName: string;
  /** Product tagline */
  tagline?: string;
  /** Array of features to highlight */
  features: Array<{
    /** Feature title */
    title: string;
    /** Feature description */
    description: string;
    /** Optional icon/emoji */
    icon?: string;
    /** Accent color for this feature */
    color?: string;
  }>;
  /** Call to action text */
  callToAction?: string;
  /** Call to action URL or subtitle */
  callToActionSubtext?: string;
  /** Total duration in seconds (default: 20) */
  duration?: number;
  /** Font family */
  fontFamily?: string;
}

/**
 * Create a product demo video composition (16:9 horizontal format).
 * @param config - Template configuration
 * @returns A VideoComposition ready for rendering
 *
 * @example
 * const composition = productDemoTemplate({
 *   productName: 'VideoForge',
 *   tagline: 'Create videos with code',
 *   features: [
 *     { title: 'Fast Rendering', description: 'Render frames at 60fps using Canvas API', icon: '\u26A1', color: '#FFD700' },
 *     { title: 'No FFmpeg', description: 'Zero dependencies, runs in the browser', icon: '\uD83D\uDD27', color: '#4ECDC4' },
 *   ],
 *   callToAction: 'Get Started Today',
 *   callToActionSubtext: 'videoforge.dev',
 * });
 */
export function productDemoTemplate(
  config: ProductDemoTemplateConfig
): VideoComposition {
  const duration = config.duration || 20;
  const fontFamily = config.fontFamily || 'sans-serif';
  const sceneCount = 2 + config.features.length; // intro + features + CTA
  const sceneDuration = duration / sceneCount;

  // Create composition with 16:9 format (1920x1080)
  const composition = new VideoComposition({
    width: 1920,
    height: 1080,
    fps: 30,
    duration,
    backgroundColor: '#0a0a0a',
  });

  // Scene 1: Product intro
  const introScene = new Scene('intro', 0, sceneDuration, 'Product Intro');
  introScene.setBackground('#0a0a0a');

  introScene.addLayer({
    type: 'AbsoluteFill',
    props: {},
    children: [
      // Dark gradient background
      Rect({
        x: 0,
        y: 0,
        width: 1920,
        height: 1080,
        gradient: {
          type: 'radial',
          stops: [
            { offset: 0, color: '#1a1a2e' },
            { offset: 1, color: '#0a0a0a' },
          ],
        },
      }),
      // Decorative glow
      Circle({
        x: 960,
        y: 540,
        radius: 300,
        fill: 'rgba(78, 205, 196, 0.05)',
      }),
      // Product name
      Text(config.productName, {
        x: 960,
        y: 440,
        fontSize: 80,
        fontFamily,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
      }),
      // Tagline
      ...(config.tagline
        ? [
            Text(config.tagline, {
              x: 960,
              y: 560,
              fontSize: 32,
              fontFamily,
              color: 'rgba(255, 255, 255, 0.5)',
              textAlign: 'center',
            }),
          ]
        : []),
      // Decorative line
      Rect({
        x: 860,
        y: 640,
        width: 200,
        height: 3,
        fill: '#4ECDC4',
        borderRadius: 2,
      }),
    ],
  });

  composition.addScene(introScene);

  // Feature scenes
  config.features.forEach((feature, index) => {
    const startTime = sceneDuration * (index + 1);
    const featureScene = new Scene(
      `feature-${index}`,
      startTime,
      startTime + sceneDuration,
      feature.title
    );

    const accentColor = feature.color || '#4ECDC4';

    featureScene.addLayer({
      type: 'AbsoluteFill',
      props: {},
      children: [
        // Background
        Rect({
          x: 0,
          y: 0,
          width: 1920,
          height: 1080,
          gradient: {
            type: 'linear',
            start: 135,
            stops: [
              { offset: 0, color: '#0a0a0a' },
              { offset: 0.5, color: '#111128' },
              { offset: 1, color: '#0a0a0a' },
            ],
          },
        }),
        // Feature number badge
        Circle({
          x: 960,
          y: 300,
          radius: 60,
          fill: accentColor,
        }),
        Text(`${index + 1}`, {
          x: 960,
          y: 300,
          fontSize: 40,
          fontWeight: 'bold',
          color: '#0a0a0a',
          textAlign: 'center',
        }),
        // Icon
        ...(feature.icon
          ? [
              Text(feature.icon, {
                x: 960,
                y: 420,
                fontSize: 80,
                textAlign: 'center',
              }),
            ]
          : []),
        // Feature title
        Text(feature.title, {
          x: 960,
          y: 540,
          fontSize: 56,
          fontFamily,
          fontWeight: 'bold',
          color: '#ffffff',
          textAlign: 'center',
        }),
        // Feature description
        Text(feature.description, {
          x: 960,
          y: 640,
          fontSize: 28,
          fontFamily,
          color: 'rgba(255, 255, 255, 0.7)',
          textAlign: 'center',
          maxWidth: 1200,
          lineHeight: 1.5,
        }),
        // Accent underline
        Rect({
          x: 860,
          y: 740,
          width: 200,
          height: 3,
          fill: accentColor,
          borderRadius: 2,
        }),
      ],
    });

    composition.addScene(featureScene);
  });

  // CTA scene
  const ctaStartTime = sceneDuration * (config.features.length + 1);
  const ctaScene = new Scene('cta', ctaStartTime, duration, 'Call to Action');
  ctaScene.setBackground('#0a0a0a');

  ctaScene.addLayer({
    type: 'AbsoluteFill',
    props: {},
    children: [
      // Background with radial gradient
      Rect({
        x: 0,
        y: 0,
        width: 1920,
        height: 1080,
        gradient: {
          type: 'radial',
          stops: [
            { offset: 0, color: '#1a1a3e' },
            { offset: 0.7, color: '#0f0f23' },
            { offset: 1, color: '#0a0a0a' },
          ],
        },
      }),
      // CTA button background
      Rect({
        x: 660,
        y: 420,
        width: 600,
        height: 80,
        fill: '#4ECDC4',
        borderRadius: 40,
      }),
      // CTA text
      Text(config.callToAction || 'Get Started', {
        x: 960,
        y: 460,
        fontSize: 32,
        fontFamily,
        fontWeight: 'bold',
        color: '#0a0a0a',
        textAlign: 'center',
      }),
      // Subtext
      ...(config.callToActionSubtext
        ? [
            Text(config.callToActionSubtext, {
              x: 960,
              y: 560,
              fontSize: 24,
              fontFamily,
              color: 'rgba(255, 255, 255, 0.5)',
              textAlign: 'center',
            }),
          ]
        : []),
    ],
  });

  composition.addScene(ctaScene);

  return composition;
}
