/**
 * VideoForge Core Tests - Composition
 * Tests for the VideoComposition class.
 */

import { VideoComposition } from '../../src/core/composition';
import { Scene } from '../../src/core/scene';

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

function assertThrows(fn: () => void, message: string): void {
  try {
    fn();
    failed++;
    console.error(`  FAIL: ${message} (no error thrown)`);
  } catch {
    passed++;
    console.log(`  PASS: ${message}`);
  }
}

console.log('\n=== Composition Tests ===\n');

// Test 1: Create a basic composition
console.log('-- Creating basic composition --');
const comp = new VideoComposition({
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 10,
});
assert(comp.config.width === 1920, 'Width is 1920');
assert(comp.config.height === 1080, 'Height is 1080');
assert(comp.config.fps === 30, 'FPS is 30');
assert(comp.config.duration === 10, 'Duration is 10');
assert(comp.totalFrames === 300, 'Total frames is 300');
assert(comp.scenes.length === 0, 'No scenes initially');

// Test 2: Frame/time conversion
console.log('-- Frame/time conversion --');
assert(comp.getFrameAtTime(0) === 0, 'Frame at time 0 is 0');
assert(comp.getFrameAtTime(1) === 30, 'Frame at time 1 is 30');
assert(comp.getFrameAtTime(0.5) === 15, 'Frame at time 0.5 is 15');
assert(comp.getTimeAtFrame(0) === 0, 'Time at frame 0 is 0');
assert(comp.getTimeAtFrame(30) === 1, 'Time at frame 30 is 1');
assert(comp.getTimeAtFrame(15) === 0.5, 'Time at frame 15 is 0.5');

// Test 3: Add scenes
console.log('-- Adding scenes --');
const scene1 = new Scene('scene1', 0, 5, 'Scene 1');
const scene2 = new Scene('scene2', 5, 10, 'Scene 2');
comp.addScene(scene1);
comp.addScene(scene2);
assert(comp.scenes.length === 2, 'Two scenes added');
assert(comp.scenes[0].id === 'scene1', 'First scene is scene1');
assert(comp.scenes[1].id === 'scene2', 'Second scene is scene2');

// Test 4: Get scene at time
console.log('-- Getting scene at time --');
assert(comp.getSceneAtTime(0)?.id === 'scene1', 'Scene at 0s is scene1');
assert(comp.getSceneAtTime(2.5)?.id === 'scene1', 'Scene at 2.5s is scene1');
assert(comp.getSceneAtTime(5)?.id === 'scene2', 'Scene at 5s is scene2');
assert(comp.getSceneAtTime(7.5)?.id === 'scene2', 'Scene at 7.5s is scene2');
assert(comp.getSceneAtTime(10) === undefined, 'No scene at 10s (end)');

// Test 5: Get scene by ID
console.log('-- Getting scene by ID --');
assert(comp.getScene('scene1')?.name === 'Scene 1', 'Scene1 found by ID');
assert(comp.getScene('nonexistent') === undefined, 'Non-existent scene returns undefined');

// Test 6: Remove scene
console.log('-- Removing scene --');
assert(comp.removeScene('scene1') === true, 'Scene1 removed');
assert(comp.scenes.length === 1, 'One scene remaining');
assert(comp.removeScene('nonexistent') === false, 'Non-existent scene returns false');

// Test 7: Overlapping scenes
console.log('-- Overlapping scene validation --');
const comp2 = new VideoComposition({ width: 100, height: 100, fps: 30, duration: 10 });
comp2.addScene(new Scene('a', 0, 5));
assertThrows(
  () => comp2.addScene(new Scene('b', 3, 8)),
  'Overlapping scenes throw error'
);

// Test 8: Scene exceeding duration
console.log('-- Scene duration validation --');
const comp3 = new VideoComposition({ width: 100, height: 100, fps: 30, duration: 5 });
assertThrows(
  () => comp3.addScene(new Scene('too-long', 0, 10)),
  'Scene exceeding composition duration throws error'
);

// Test 9: Invalid configuration
console.log('-- Invalid configuration --');
assertThrows(
  () => new VideoComposition({ width: 0, height: 100, fps: 30, duration: 1 }),
  'Zero width throws error'
);
assertThrows(
  () => new VideoComposition({ width: 100, height: -1, fps: 30, duration: 1 }),
  'Negative height throws error'
);
assertThrows(
  () => new VideoComposition({ width: 100, height: 100, fps: 0, duration: 1 }),
  'Zero FPS throws error'
);
assertThrows(
  () => new VideoComposition({ width: 100, height: 100, fps: 30, duration: 0 }),
  'Zero duration throws error'
);

// Test 10: Global layers
console.log('-- Global layers --');
const comp4 = new VideoComposition({ width: 100, height: 100, fps: 30, duration: 5 });
comp4.addScene(new Scene('main', 0, 5));
comp4.addGlobalLayer({ type: 'Text', props: { text: 'Global' } });
assert(comp4.globalLayers.length === 1, 'Global layer added');
assert(comp4.getLayersAtTime(2.5).length === 1, 'Global layers included in getLayersAtTime');

// Test 11: Create simple composition
console.log('-- Simple composition factory --');
const simple = VideoComposition.createSimple({ width: 800, height: 600 }, 5);
assert(simple.config.width === 800, 'Simple composition width is 800');
assert(simple.config.height === 600, 'Simple composition height is 600');
assert(simple.config.duration === 5, 'Simple composition duration is 5');
assert(simple.scenes.length === 1, 'Simple composition has one scene');
assert(simple.scenes[0].id === 'main', 'Simple composition scene is "main"');

// Test 12: toDefinition and fromDefinition
console.log('-- Serialization --');
const def = comp.toDefinition();
assert(def.config.width === 1920, 'Definition has correct width');
assert(def.scenes.length === 1, 'Definition has correct scene count');

const restored = VideoComposition.fromDefinition(def);
assert(restored.config.width === 1920, 'Restored composition has correct width');
assert(restored.scenes.length === 1, 'Restored composition has correct scene count');

// Test 13: Set config
console.log('-- Set config --');
comp.setConfig({ fps: 60 });
assert(comp.config.fps === 60, 'FPS updated to 60');
comp.setQuality(0.5);
assert(comp.config.quality === 0.5, 'Quality updated to 0.5');
assertThrows(
  () => comp.setQuality(1.5),
  'Quality > 1 throws error'
);

// Summary
console.log(`\n--- Composition Tests: ${passed} passed, ${failed} failed ---\n`);
