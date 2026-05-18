/**
 * VideoForge Core Tests - Timeline
 * Tests for the Timeline class.
 */

import { Timeline } from '../../src/core/timeline';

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

console.log('\n=== Timeline Tests ===\n');

// Test 1: Empty timeline
console.log('-- Empty timeline --');
const empty = new Timeline();
assert(!empty.hasKeyframes(), 'Empty timeline has no keyframes');
assert(empty.keyframeCount === 0, 'Empty timeline count is 0');
assert(empty.getValueAtTime(0) === 0, 'Empty timeline returns 0');
assert(empty.getTimeRange() === null, 'Empty timeline has no time range');

// Test 2: Single keyframe
console.log('-- Single keyframe --');
const single = new Timeline();
single.addKeyframe({ time: 2, value: 100 });
assert(single.hasKeyframes(), 'Single keyframe timeline has keyframes');
assert(single.keyframeCount === 1, 'Single keyframe count is 1');
assert(single.getValueAtTime(0) === 100, 'Before keyframe returns keyframe value');
assert(single.getValueAtTime(2) === 100, 'At keyframe returns keyframe value');
assert(single.getValueAtTime(10) === 100, 'After keyframe returns keyframe value');

// Test 3: Two keyframes (linear interpolation)
console.log('-- Two keyframes linear --');
const linear = new Timeline('linear');
linear.addKeyframe({ time: 0, value: 0 });
linear.addKeyframe({ time: 10, value: 100 });
assertApprox(linear.getValueAtTime(0), 0, 0.01, 'At start: 0');
assertApprox(linear.getValueAtTime(5), 50, 0.01, 'At midpoint: 50');
assertApprox(linear.getValueAtTime(10), 100, 0.01, 'At end: 100');
assertApprox(linear.getValueAtTime(2.5), 25, 0.01, 'At 2.5s: 25');
assertApprox(linear.getValueAtTime(7.5), 75, 0.01, 'At 7.5s: 75');

// Test 4: Multiple keyframes
console.log('-- Multiple keyframes --');
const multi = new Timeline();
multi.addKeyframes([
  { time: 0, value: 0 },
  { time: 3, value: 100 },
  { time: 6, value: 50 },
  { time: 10, value: 200 },
]);
assert(multi.keyframeCount === 4, 'Four keyframes added');
assertApprox(multi.getValueAtTime(0), 0, 0.01, 'At 0s: 0');
assertApprox(multi.getValueAtTime(3), 100, 0.01, 'At 3s: 100');
assertApprox(multi.getValueAtTime(6), 50, 0.01, 'At 6s: 50');
assertApprox(multi.getValueAtTime(10), 200, 0.01, 'At 10s: 200');
assertApprox(multi.getValueAtTime(1.5), 50, 0.01, 'At 1.5s: 50');

// Test 5: Time range
console.log('-- Time range --');
const range = multi.getTimeRange();
assert(range !== null, 'Time range is not null');
assert(range!.start === 0, 'Time range start is 0');
assert(range!.end === 10, 'Time range end is 10');

// Test 6: Clear keyframes
console.log('-- Clear keyframes --');
multi.clear();
assert(!multi.hasKeyframes(), 'Cleared timeline has no keyframes');
assert(multi.keyframeCount === 0, 'Cleared timeline count is 0');

// Test 7: Negative time validation
console.log('-- Negative time validation --');
try {
  const invalid = new Timeline();
  invalid.addKeyframe({ time: -1, value: 100 });
  failed++;
  console.error('  FAIL: Negative time should throw error');
} catch {
  passed++;
  console.log('  PASS: Negative time throws error');
}

// Test 8: Keyframe sorting
console.log('-- Keyframe sorting --');
const unsorted = new Timeline();
unsorted.addKeyframe({ time: 5, value: 50 });
unsorted.addKeyframe({ time: 1, value: 10 });
unsorted.addKeyframe({ time: 3, value: 30 });
const kfs = unsorted.getKeyframes();
assert(kfs[0].time === 1, 'First keyframe at time 1');
assert(kfs[1].time === 3, 'Second keyframe at time 3');
assert(kfs[2].time === 5, 'Third keyframe at time 5');

// Test 9: fromKeyframes factory
console.log('-- fromKeyframes factory --');
const factory = Timeline.fromKeyframes([
  { time: 0, value: 10 },
  { time: 5, value: 20 },
], 'linear');
assert(factory.keyframeCount === 2, 'Factory creates timeline with 2 keyframes');
assertApprox(factory.getValueAtTime(2.5), 15, 0.01, 'Factory timeline interpolates correctly');

// Test 10: createSimple factory
console.log('-- createSimple factory --');
const simple = Timeline.createSimple(0, 100, 0, 5, 'linear');
assert(simple.keyframeCount === 2, 'Simple timeline has 2 keyframes');
assertApprox(simple.getValueAtTime(0), 0, 0.01, 'Simple at start: 0');
assertApprox(simple.getValueAtTime(5), 100, 0.01, 'Simple at end: 100');
assertApprox(simple.getValueAtTime(2.5), 50, 0.01, 'Simple at midpoint: 50');

// Test 11: Default easing
console.log('-- Default easing --');
const eased = new Timeline('easeIn');
eased.addKeyframe({ time: 0, value: 0 });
eased.addKeyframe({ time: 10, value: 100 });
// easeIn at midpoint should be less than 50 (starts slow)
const midValue = eased.getValueAtTime(5);
assert(midValue < 50, `EaseIn at midpoint (${midValue}) is less than 50`);

// Summary
console.log(`\n--- Timeline Tests: ${passed} passed, ${failed} failed ---\n`);
