/**
 * VideoForge Core Tests - Renderer
 * Tests for the CanvasRenderer class.
 * Note: These tests require a DOM environment (jsdom or browser).
 */

import { VideoComposition } from '../../src/core/composition';
import { Scene } from '../../src/core/scene';
import { CanvasRenderer } from '../../src/core/renderer';

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string): void {
  if (condition) {
    passed++;
    console.log(`  PASS: ${message}`);
  } else {
    failed++;
    console.error(`  FAIL: ${message}`);
  }
}

console.log('\n=== Renderer Tests ===\n');

// Check if we have a DOM environment
const hasDOM = typeof document !== 'undefined' && typeof HTMLCanvasElement !== 'undefined';

if (!hasDOM) {
  console.log('  SKIP: Renderer tests require a DOM environment (browser or jsdom)');
  console.log('  INFO: Run these tests in a browser or with jsdom');
} else {
  // Test 1: Create renderer
  console.log('-- Creating renderer --');
  const comp = new VideoComposition({
    width: 800,
    height: 600,
    fps: 30,
    duration: 5,
    backgroundColor: '#ff0000',
  });

  const scene = new Scene('test', 0, 5, 'Test Scene');
  scene.setBackground('#0000ff');
  comp.addScene(scene);

  const renderer = new CanvasRenderer(comp);
  const canvas = renderer.getCanvas();

  assert(canvas.width === 800, 'Canvas width is 800');
  assert(canvas.height === 600, 'Canvas height is 600');
  assert(renderer.getContext() !== null, 'Context is not null');

  // Test 2: Render frame
  console.log('-- Rendering frames --');
  const result = renderer.renderFrame(0);
  assert(result === canvas, 'Render returns the canvas');
  assert(renderer.getContext() !== null, 'Context still valid after render');

  // Test 3: Render by frame number
  console.log('-- Rendering by frame number --');
  const result2 = renderer.renderFrameByNumber(15);
  assert(result2 === canvas, 'Render by frame number returns canvas');

  // Test 4: Custom canvas
  console.log('-- Custom canvas --');
  const customCanvas = document.createElement('canvas');
  const customRenderer = new CanvasRenderer(comp, customCanvas);
  assert(customRenderer.getCanvas() === customCanvas, 'Uses custom canvas');

  // Test 5: Composition with layers
  console.log('-- Composition with layers --');
  const comp2 = new VideoComposition({
    width: 400,
    height: 300,
    fps: 30,
    duration: 2,
    backgroundColor: '#333333',
  });
  const scene2 = new Scene('layers', 0, 2);
  scene2.addLayer({
    type: 'Rect',
    props: { x: 10, y: 10, width: 100, height: 100, fill: '#ff0000' },
  });
  scene2.addLayer({
    type: 'Rect',
    props: { x: 50, y: 50, width: 100, height: 100, fill: '#00ff00', zIndex: 1 },
  });
  comp2.addScene(scene2);

  const renderer2 = new CanvasRenderer(comp2);
  const canvas2 = renderer2.renderFrame(1);
  assert(canvas2.width === 400, 'Layered canvas width is 400');

  // Test 6: Image cache
  console.log('-- Image cache --');
  CanvasRenderer.clearImageCache();
  assert(true, 'Clear image cache does not throw');
}

// Summary
console.log(`\n--- Renderer Tests: ${passed} passed, ${failed} failed ---\n`);
