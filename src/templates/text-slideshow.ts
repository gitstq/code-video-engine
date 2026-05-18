/**
 * Text Slideshow Video Template
 * Text-based slideshow with various animation styles.
 * Great for presentations, quotes, or step-by-step guides.
 */

import { VideoComposition } from '../core/composition';
import { Scene } from '../core/scene';
import { Text } from '../components/Text';
import { Rect } from '../components/Rect';
import { Subtitle } from '../components/Subtitle';

/** Animation style for slides */
export type SlideAnimationStyle = 'fadeIn' | 'slideUp' | 'scaleIn' | 'typewriter';

/** Configuration for a single slide */
export interface SlideConfig {
  /** Slide title (optional) */
  title?: string;
  /** Slide body text */
  body: string;
  /** Background color */
  backgroundColor?: string;
  /** Text color */
  textColor?: string;
  /** Animation style */
  animation?: SlideAnimationStyle;
}

/** Configuration for the text slideshow template */
export interface TextSlideshowTemplateConfig {
  /** Array of slides */
  slides: SlideConfig[];
  /** Total duration in seconds (default: calculated from slide count) */
  duration?: number;
  /** Duration per slide in seconds (default: 5) */
  slideDuration?: number;
  /** Font family */
  fontFamily?: string;
  /** Background color for slides without custom background */
  defaultBackgroundColor?: string;
  /** Default text color */
  defaultTextColor?: string;
}

/**
 * Create a text slideshow video composition.
 * @param config - Template configuration
 * @returns A VideoComposition ready for rendering
 *
 * @example
 * const composition = textSlideshowTemplate({
 *   slides: [
 *     { title: 'Step 1', body: 'Open your editor and create a new file.', backgroundColor: '#1a1a2e' },
 *     { title: 'Step 2', body: 'Import VideoForge and start building!', backgroundColor: '#16213e' },
 *     { title: 'Step 3', body: 'Export your video and share it!', backgroundColor: '#0f3460' },
 *   ],
 *   fontFamily: 'Noto Sans SC',
 *   slideDuration: 4,
 * });
 */
export function textSlideshowTemplate(
  config: TextSlideshowTemplateConfig
): VideoComposition {
  const slideDuration = config.slideDuration || 5;
  const duration = config.duration || config.slides.length * slideDuration;
  const fontFamily = config.fontFamily || 'sans-serif';
  const defaultBg = config.defaultBackgroundColor || '#1a1a2e';
  const defaultText = config.defaultTextColor || '#ffffff';

  // Create composition with 16:9 format (1920x1080)
  const composition = new VideoComposition({
    width: 1920,
    height: 1080,
    fps: 30,
    duration,
    backgroundColor: defaultBg,
  });

  config.slides.forEach((slide, index) => {
    const startTime = index * slideDuration;
    const endTime = Math.min(startTime + slideDuration, duration);
    const bgColor = slide.backgroundColor || defaultBg;
    const textColor = slide.textColor || defaultText;

    const scene = new Scene(
      `slide-${index}`,
      startTime,
      endTime,
      slide.title || `Slide ${index + 1}`
    );
    scene.setBackground(bgColor);

    const slideChildren: any[] = [
      // Background
      Rect({
        x: 0,
        y: 0,
        width: 1920,
        height: 1080,
        fill: bgColor,
      }),
    ];

    // Title
    if (slide.title) {
      slideChildren.push(
        // Title underline accent
        Rect({
          x: 860,
          y: 380,
          width: 200,
          height: 4,
          fill: '#4ECDC4',
          borderRadius: 2,
        }),
        Text(slide.title, {
          x: 960,
          y: 300,
          fontSize: 48,
          fontFamily,
          fontWeight: 'bold',
          color: textColor,
          textAlign: 'center',
        })
      );
    }

    // Body text
    const bodyY = slide.title ? 480 : 480;
    slideChildren.push(
      Text(slide.body, {
        x: 960,
        y: bodyY,
        fontSize: slide.title ? 36 : 48,
        fontFamily,
        color: slide.title ? `${textColor}cc` : textColor,
        textAlign: 'center',
        maxWidth: 1400,
        lineHeight: 1.6,
      })
    );

    // Slide number
    slideChildren.push(
      Text(`${index + 1} / ${config.slides.length}`, {
        x: 960,
        y: 1000,
        fontSize: 20,
        color: 'rgba(255, 255, 255, 0.3)',
        textAlign: 'center',
      })
    );

    scene.addLayer({
      type: 'AbsoluteFill',
      props: {},
      children: slideChildren,
    });

    composition.addScene(scene);
  });

  return composition;
}
