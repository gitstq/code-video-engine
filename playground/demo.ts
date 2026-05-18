/**
 * VideoForge Playground Demo
 * A standalone demo composition for testing the engine.
 * Run with: npx ts-node playground/demo.ts
 *
 * Note: This demo requires a browser environment (DOM/Canvas).
 * Use it with the preview server or in a browser console.
 */

import {
  VideoComposition,
  Scene,
  Text,
  Rect,
  Circle,
  Subtitle,
  ProgressBar,
  AnimatedNumber,
  Chart,
  Transition,
  AbsoluteFill,
  CanvasRenderer,
  VideoExporter,
  getPreset,
  socialMediaTemplate,
  dataReportTemplate,
} from '../src/index';

/**
 * Demo 1: Simple composition with basic shapes and text.
 */
function createSimpleDemo(): VideoComposition {
  const composition = new VideoComposition({
    width: 1920,
    height: 1080,
    fps: 30,
    duration: 5,
    backgroundColor: '#1a1a2e',
  });

  const scene = new Scene('demo', 0, 5, 'Simple Demo');
  scene.setBackground('#1a1a2e');

  scene.addLayer({
    type: 'AbsoluteFill',
    props: {},
    children: [
      // Gradient background
      Rect({
        x: 0,
        y: 0,
        width: 1920,
        height: 1080,
        gradient: {
          type: 'linear',
          start: 135,
          stops: [
            { offset: 0, color: '#1a1a2e' },
            { offset: 1, color: '#16213e' },
          ],
        },
      }),
      // Title
      Text('VideoForge Demo', {
        x: 960,
        y: 200,
        fontSize: 80,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
      }),
      // Decorative circles
      Circle({ x: 300, y: 540, radius: 100, fill: 'rgba(255, 99, 132, 0.3)' }),
      Circle({ x: 960, y: 540, radius: 120, fill: 'rgba(78, 205, 196, 0.3)' }),
      Circle({ x: 1620, y: 540, radius: 100, fill: 'rgba(255, 206, 86, 0.3)' }),
      // Labels
      Text('Shapes', { x: 300, y: 700, fontSize: 24, color: '#FF6384', textAlign: 'center' }),
      Text('Charts', { x: 960, y: 700, fontSize: 24, color: '#4ECDC4', textAlign: 'center' }),
      Text('Text', { x: 1620, y: 700, fontSize: 24, color: '#FFCE56', textAlign: 'center' }),
      // Subtitle
      Subtitle('A lightweight programmatic video engine', {
        position: 'bottom-center',
        fontSize: 28,
      }),
    ],
  });

  composition.addScene(scene);
  return composition;
}

/**
 * Demo 2: Social media template.
 */
function createSocialMediaDemo(): VideoComposition {
  return socialMediaTemplate({
    title: 'VideoForge',
    subtitle: 'Create videos with code',
    slides: [
      {
        heading: 'Zero Dependencies',
        body: 'No FFmpeg required - runs entirely in the browser',
        emoji: '\u26A1',
        gradientColors: ['#667eea', '#764ba2'],
      },
      {
        heading: 'Chinese First',
        body: 'Built-in Chinese fonts and vertical video presets',
        emoji: '\uD83C\uDFE8',
        gradientColors: ['#f093fb', '#f5576c'],
      },
      {
        heading: 'Data Driven',
        body: 'Native CSV/JSON support for data visualization videos',
        emoji: '\uD83D\uDCCA',
        gradientColors: ['#4facfe', '#00f2fe'],
      },
    ],
    duration: 12,
    fontFamily: 'sans-serif',
  });
}

/**
 * Demo 3: Data report template.
 */
function createDataReportDemo(): VideoComposition {
  return dataReportTemplate({
    title: '2024 Annual Report',
    subtitle: 'Performance Summary',
    metrics: [
      { label: 'Revenue', value: 2500000, prefix: '$', color: '#4ECDC4' },
      { label: 'Users', value: 150000, color: '#FF6384' },
      { label: 'Growth', value: 42.5, suffix: '%', color: '#FFCE56' },
    ],
    charts: [
      {
        type: 'bar',
        title: 'Quarterly Revenue',
        data: [
          { label: 'Q1', value: 500000 },
          { label: 'Q2', value: 620000 },
          { label: 'Q3', value: 680000 },
          { label: 'Q4', value: 700000 },
        ],
      },
      {
        type: 'line',
        title: 'User Growth Trend',
        data: [
          { label: 'Jan', value: 80000 },
          { label: 'Mar', value: 95000 },
          { label: 'May', value: 110000 },
          { label: 'Jul', value: 125000 },
          { label: 'Sep', value: 138000 },
          { label: 'Nov', value: 150000 },
        ],
      },
    ],
    duration: 20,
  });
}

/**
 * Demo 4: Using format presets.
 */
function createPresetDemo(): VideoComposition {
  const tiktokPreset = getPreset('tiktok');
  if (!tiktokPreset) {
    throw new Error('TikTok preset not found');
  }

  const composition = new VideoComposition({
    ...tiktokPreset.config,
    duration: 10,
  });

  const scene = new Scene('preset-demo', 0, 10, 'TikTok Format');
  scene.setBackground('#000000');

  scene.addLayer({
    type: 'AbsoluteFill',
    props: {},
    children: [
      Rect({
        x: 0,
        y: 0,
        width: 1080,
        height: 1920,
        gradient: {
          type: 'linear',
          start: 180,
          stops: [
            { offset: 0, color: '#0f0c29' },
            { offset: 0.5, color: '#302b63' },
            { offset: 1, color: '#24243e' },
          ],
        },
      }),
      Text('TikTok Format', {
        x: 540,
        y: 800,
        fontSize: 56,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
      }),
      Text('1080 x 1920', {
        x: 540,
        y: 900,
        fontSize: 28,
        color: 'rgba(255, 255, 255, 0.6)',
        textAlign: 'center',
      }),
      Subtitle('Vertical video for social media', {
        position: 'bottom-center',
      }),
    ],
  });

  composition.addScene(scene);
  return composition;
}

// Export all demos
export const demos = {
  simple: createSimpleDemo,
  socialMedia: createSocialMediaDemo,
  dataReport: createDataReportDemo,
  preset: createPresetDemo,
};

// Default demo composition
export const composition = createSimpleDemo();

// Log demo info
console.log('VideoForge Playground');
console.log('====================');
console.log(`Available demos: ${Object.keys(demos).join(', ')}`);
console.log(`Default demo: simple (${composition.config.width}x${composition.config.height}, ${composition.config.duration}s)`);
console.log('');
console.log('To use in a browser environment:');
console.log('  import { composition, demos } from "./playground/demo"');
console.log('  const renderer = new CanvasRenderer(composition);');
console.log('  renderer.renderFrame(0);');
