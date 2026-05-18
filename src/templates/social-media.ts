/**
 * Social Media Video Template
 * 9:16 vertical video format optimized for TikTok, Instagram Reels, Douyin, etc.
 * Features text animations, gradient backgrounds, and emoji support.
 */

import { VideoComposition } from '../core/composition';
import { Scene } from '../core/scene';
import { ComponentNode } from '../core/types';
import { Text } from '../components/Text';
import { Rect } from '../components/Rect';
import { Subtitle } from '../components/Subtitle';
import { Transition } from '../components/Transition';
import { Circle } from '../components/Circle';

/** Configuration for the social media template */
export interface SocialMediaTemplateConfig {
  /** Title text */
  title: string;
  /** Subtitle or description text */
  subtitle?: string;
  /** Array of content slides */
  slides: Array<{
    /** Slide heading */
    heading: string;
    /** Slide body text */
    body?: string;
    /** Optional emoji/icon */
    emoji?: string;
    /** Background gradient colors */
    gradientColors?: [string, string];
  }>;
  /** Total duration in seconds (default: 15) */
  duration?: number;
  /** Font family (default: 'Noto Sans SC' for Chinese support) */
  fontFamily?: string;
}

/**
 * Create a social media video composition (9:16 vertical format).
 * @param config - Template configuration
 * @returns A VideoComposition ready for rendering
 *
 * @example
 * const composition = socialMediaTemplate({
 *   title: '5 Tips for Better Sleep',
 *   slides: [
 *     { heading: 'Tip 1', body: 'Go to bed at the same time', emoji: '\uD83D\uDE34', gradientColors: ['#667eea', '#764ba2'] },
 *     { heading: 'Tip 2', body: 'Avoid screens before bed', emoji: '\uD83D\uDCF1', gradientColors: ['#f093fb', '#f5576c'] },
 *   ],
 *   fontFamily: 'Noto Sans SC',
 * });
 */
export function socialMediaTemplate(
  config: SocialMediaTemplateConfig
): VideoComposition {
  const duration = config.duration || 15;
  const slideDuration = duration / (config.slides.length + 1); // +1 for title slide
  const fontFamily = config.fontFamily || 'Noto Sans SC';

  // Create composition with 9:16 vertical format (1080x1920)
  const composition = new VideoComposition({
    width: 1080,
    height: 1920,
    fps: 30,
    duration,
    backgroundColor: '#000000',
  });

  // Scene 1: Title slide
  const titleScene = new Scene('title', 0, slideDuration, 'Title');
  titleScene.setBackground('#1a1a2e');

  titleScene.addLayer({
    type: 'AbsoluteFill',
    props: {
      style: {
        backgroundColor: '#1a1a2e',
      },
    },
    children: [
      // Decorative circles
      Circle({ x: -100, y: -100, radius: 200, fill: 'rgba(102, 126, 234, 0.3)' }),
      Circle({ x: 980, y: 1720, radius: 250, fill: 'rgba(118, 75, 162, 0.3)' }),
      // Title text
      Text(config.title, {
        x: 540,
        y: 800,
        fontSize: 64,
        fontFamily,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
        maxWidth: 900,
      }),
      // Subtitle
      ...(config.subtitle
        ? [
            Text(config.subtitle, {
              x: 540,
              y: 920,
              fontSize: 32,
              fontFamily,
              color: 'rgba(255, 255, 255, 0.7)',
              textAlign: 'center',
              maxWidth: 800,
            }),
          ]
        : []),
    ],
  });

  composition.addScene(titleScene);

  // Create content slides
  config.slides.forEach((slide, index) => {
    const startTime = slideDuration * (index + 1);
    const endTime = startTime + slideDuration;
    const sceneName = `slide-${index + 1}`;

    const scene = new Scene(sceneName, startTime, endTime, slide.heading);
    const colors = slide.gradientColors || ['#667eea', '#764ba2'];

    scene.addLayer({
      type: 'AbsoluteFill',
      props: {
        style: {
          backgroundColor: colors[0],
        },
      },
      children: [
        // Gradient background rectangle
        Rect({
          x: 0,
          y: 0,
          width: 1080,
          height: 1920,
          gradient: {
            type: 'linear',
            start: 180,
            stops: [
              { offset: 0, color: colors[0] },
              { offset: 1, color: colors[1] },
            ],
          },
        }),
        // Emoji
        ...(slide.emoji
          ? [
              Text(slide.emoji, {
                x: 540,
                y: 600,
                fontSize: 120,
                textAlign: 'center',
              }),
            ]
          : []),
        // Heading
        Text(slide.heading, {
          x: 540,
          y: 820,
          fontSize: 56,
          fontFamily,
          fontWeight: 'bold',
          color: '#ffffff',
          textAlign: 'center',
          maxWidth: 900,
        }),
        // Body text
        ...(slide.body
          ? [
              Text(slide.body, {
                x: 540,
                y: 940,
                fontSize: 32,
                fontFamily,
                color: 'rgba(255, 255, 255, 0.85)',
                textAlign: 'center',
                maxWidth: 800,
                lineHeight: 1.5,
              }),
            ]
          : []),
        // Slide number indicator
        Text(`${index + 1} / ${config.slides.length}`, {
          x: 540,
          y: 1800,
          fontSize: 24,
          color: 'rgba(255, 255, 255, 0.5)',
          textAlign: 'center',
        }),
      ],
    });

    composition.addScene(scene);
  });

  return composition;
}
