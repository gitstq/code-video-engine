/**
 * VideoForge Utility Tests - Interpolation
 * Tests for interpolation utility functions.
 */

import {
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
} from '../../src/utils/interpolate';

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

function assertApprox(actual: number, expected: number, epsilon: number, message: string): void {
  assert(Math.abs(actual - expected) < epsilon, `${message} (expected ~${expected}, got ${actual})`);
}

console.log('\n=== Interpolation Tests ===\n');

// Test 1: Basic interpolate
console.log('-- Basic interpolate --');
assertApprox(interpolate(0, 100, 0), 0, 0.001, 'interpolate(0, 100, 0) = 0');
assertApprox(interpolate(0, 100, 0.5), 50, 0.001, 'interpolate(0, 100, 0.5) = 50');
assertApprox(interpolate(0, 100, 1), 100, 0.001, 'interpolate(0, 100, 1) = 100');
assertApprox(interpolate(50, 150, 0.5), 100, 0.001, 'interpolate(50, 150, 0.5) = 100');

// Test 2: Clamping
console.log('-- Clamping --');
assertApprox(interpolate(0, 100, -0.5), 0, 0.001, 'Negative progress clamped to 0');
assertApprox(interpolate(0, 100, 1.5), 100, 0.001, 'Progress > 1 clamped to 1');

// Test 3: Reverse interpolation
console.log('-- Reverse interpolation --');
assertApprox(interpolate(100, 0, 0), 100, 0.001, 'Reverse: start = 100');
assertApprox(interpolate(100, 0, 1), 0, 0.001, 'Reverse: end = 0');
assertApprox(interpolate(100, 0, 0.5), 50, 0.001, 'Reverse: midpoint = 50');

// Test 4: Spring interpolation
console.log('-- Spring interpolation --');
const springVal = springInterpolate(0, 100, 0.5);
assert(springVal > 0 && springVal < 100, `Spring value is between 0 and 100 (got ${springVal})`);
assertApprox(springInterpolate(0, 100, 0), 0, 0.001, 'Spring at 0 = 0');
assertApprox(springInterpolate(0, 100, 1), 100, 0.001, 'Spring at 1 = 100');

// Test 5: Multi-stop interpolation
console.log('-- Multi-stop interpolation --');
assertApprox(interpolateMulti([0, 50, 100], 0), 0, 0.001, 'Multi at 0 = 0');
assertApprox(interpolateMulti([0, 50, 100], 0.5), 50, 0.001, 'Multi at 0.5 = 50');
assertApprox(interpolateMulti([0, 50, 100], 1), 100, 0.001, 'Multi at 1 = 100');
assertApprox(interpolateMulti([0, 50, 100], 0.25), 25, 0.001, 'Multi at 0.25 = 25');
assertApprox(interpolateMulti([0, 50, 100], 0.75), 75, 0.001, 'Multi at 0.75 = 75');

// Test 6: Empty and single value multi-stop
console.log('-- Edge cases --');
assert(interpolateMulti([], 0.5) === 0, 'Empty array returns 0');
assert(interpolateMulti([42], 0.5) === 42, 'Single value returns that value');

// Test 7: Color interpolation
console.log('-- Color interpolation --');
const black = [0, 0, 0] as [number, number, number];
const white = [255, 255, 255] as [number, number, number];
const midColor = interpolateColor(black, white, 0.5);
assert(midColor[0] === 128, `Midpoint R = 128 (got ${midColor[0]})`);
assert(midColor[1] === 128, `Midpoint G = 128 (got ${midColor[1]})`);
assert(midColor[2] === 128, `Midpoint B = 128 (got ${midColor[2]})`);

const red = [255, 0, 0] as [number, number, number];
const blue = [0, 0, 255] as [number, number, number];
const midRB = interpolateColor(red, blue, 0.5);
assert(midRB[0] === 128, `Red-Blue midpoint R = 128`);
assert(midRB[2] === 128, `Red-Blue midpoint B = 128`);

// Test 8: Point interpolation
console.log('-- Point interpolation --');
const p1: [number, number] = [0, 0];
const p2: [number, number] = [100, 200];
const midPoint = interpolatePoint(p1, p2, 0.5);
assertApprox(midPoint[0], 50, 0.001, 'Midpoint X = 50');
assertApprox(midPoint[1], 100, 0.001, 'Midpoint Y = 100');

// Test 9: Time/frame conversion
console.log('-- Time/frame conversion --');
assert(timeToFrame(0, 30) === 0, 'timeToFrame(0, 30) = 0');
assert(timeToFrame(1, 30) === 30, 'timeToFrame(1, 30) = 30');
assert(timeToFrame(0.5, 30) === 15, 'timeToFrame(0.5, 30) = 15');
assertApprox(frameToTime(0, 30), 0, 0.001, 'frameToTime(0, 30) = 0');
assertApprox(frameToTime(30, 30), 1, 0.001, 'frameToTime(30, 30) = 1');
assertApprox(frameToTime(15, 30), 0.5, 0.001, 'frameToTime(15, 30) = 0.5');

// Test 10: Total frames
console.log('-- Total frames --');
assert(totalFrames(10, 30) === 300, 'totalFrames(10, 30) = 300');
assert(totalFrames(1, 60) === 60, 'totalFrames(1, 60) = 60');
assert(totalFrames(5.5, 24) === 132, 'totalFrames(5.5, 24) = 132');

// Test 11: Repeat progress
console.log('-- Repeat progress --');
assertApprox(repeatProgress(0, 2), 0, 0.001, 'repeatProgress(0, 2) = 0');
assertApprox(repeatProgress(0.25, 2), 0.5, 0.001, 'repeatProgress(0.25, 2) = 0.5');
assertApprox(repeatProgress(0.5, 2), 0, 0.001, 'repeatProgress(0.5, 2) = 0');
assertApprox(repeatProgress(0.75, 2), 0.5, 0.001, 'repeatProgress(0.75, 2) = 0.5');

// Test 12: Ping-pong
console.log('-- Ping-pong --');
assertApprox(pingPong(0), 0, 0.001, 'pingPong(0) = 0');
assertApprox(pingPong(0.25), 0.5, 0.001, 'pingPong(0.25) = 0.5');
assertApprox(pingPong(0.5), 1, 0.001, 'pingPong(0.5) = 1');
assertApprox(pingPong(0.75), 0.5, 0.001, 'pingPong(0.75) = 0.5');
assertApprox(pingPong(1), 0, 0.001, 'pingPong(1) = 0');

// Summary
console.log(`\n--- Interpolation Tests: ${passed} passed, ${failed} failed ---\n`);
