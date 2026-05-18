/**
 * My Video Composition
 * A simple VideoForge composition demonstrating basic features.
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
} from 'videoforge';

/**
 * Create the main video composition.
 * This is a demo composition that showcases various VideoForge features.
 */
const composition = new VideoComposition({
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 10,
  backgroundColor: '#0f0f23',
});

// Scene 1: Title (0-3s)
const titleScene = new Scene('title', 0, 3, 'Title Card');
titleScene.setBackground('#0f0f23');

titleScene.addLayer({
  type: 'AbsoluteFill',
  props: {},
  children: [
    // Background gradient
    Rect({
      x: 0,
      y: 0,
      width: 1920,
      height: 1080,
      gradient: {
        type: 'linear',
        start: 135,
        stops: [
          { offset: 0, color: '#0f0f23' },
          { offset: 0.5, color: '#1a1a3e' },
          { offset: 1, color: '#0f0f23' },
        ],
      },
    }),
    // Decorative circle
    Circle({
      x: 960,
      y: 540,
      radius: 200,
      fill: 'rgba(78, 205, 196, 0.1)',
    }),
    // Title text
    Text('Hello, VideoForge!', {
      x: 960,
      y: 440,
      fontSize: 72,
      fontWeight: 'bold',
      color: '#ffffff',
      textAlign: 'center',
    }),
    // Subtitle
    Text('Create videos with TypeScript', {
      x: 960,
      y: 560,
      fontSize: 32,
      color: 'rgba(255, 255, 255, 0.6)',
      textAlign: 'center',
    }),
    // Accent line
    Rect({
      x: 860,
      y: 640,
      width: 200,
      height: 4,
      fill: '#4ECDC4',
      borderRadius: 2,
    }),
  ],
});

composition.addScene(titleScene);

// Scene 2: Content (3-7s)
const contentScene = new Scene('content', 3, 7, 'Content');
contentScene.setBackground('#1a1a3e');

contentScene.addLayer({
  type: 'AbsoluteFill',
  props: {},
  children: [
    // Background
    Rect({
      x: 0,
      y: 0,
      width: 1920,
      height: 1080,
      fill: '#1a1a3e',
    }),
    // Section title
    Text('Features', {
      x: 960,
      y: 100,
      fontSize: 48,
      fontWeight: 'bold',
      color: '#ffffff',
      textAlign: 'center',
    }),
    // Animated number
    AnimatedNumber(100, {
      x: 480,
      y: 400,
      fontSize: 64,
      color: '#4ECDC4',
      textAlign: 'center',
      suffix: '%',
    }),
    Text('TypeScript', {
      x: 480,
      y: 480,
      fontSize: 24,
      color: 'rgba(255, 255, 255, 0.6)',
      textAlign: 'center',
    }),
    // Progress bar
    ProgressBar(0.85, {
      x: 760,
      y: 380,
      width: 400,
      barHeight: 24,
      fillColor: '#FF6384',
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderRadius: 12,
      showLabel: true,
      label: 'Performance',
    }),
    // Chart
    Chart('bar', [
      { label: 'Mon', value: 65 },
      { label: 'Tue', value: 59 },
      { label: 'Wed', value: 80 },
      { label: 'Thu', value: 81 },
      { label: 'Fri', value: 56 },
    ], {
      x: 1300,
      y: 200,
      width: 500,
      height: 400,
      title: 'Weekly Stats',
      animated: true,
      animationDuration: 2,
    }),
  ],
});

composition.addScene(contentScene);

// Scene 3: Outro (7-10s)
const outroScene = new Scene('outro', 7, 10, 'Outro');
outroScene.setBackground('#0f0f23');

outroScene.addLayer({
  type: 'AbsoluteFill',
  props: {},
  children: [
    Rect({
      x: 0,
      y: 0,
      width: 1920,
      height: 1080,
      gradient: {
        type: 'radial',
        stops: [
          { offset: 0, color: '#1a1a3e' },
          { offset: 1, color: '#0f0f23' },
        ],
      },
    }),
    Text('Thank You!', {
      x: 960,
      y: 460,
      fontSize: 72,
      fontWeight: 'bold',
      color: '#ffffff',
      textAlign: 'center',
    }),
    Text('Made with VideoForge', {
      x: 960,
      y: 580,
      fontSize: 28,
      color: 'rgba(255, 255, 255, 0.5)',
      textAlign: 'center',
    }),
    Subtitle('Start creating your own videos today!', {
      position: 'bottom-center',
      fontSize: 28,
    }),
  ],
});

composition.addScene(outroScene);

export { composition };
