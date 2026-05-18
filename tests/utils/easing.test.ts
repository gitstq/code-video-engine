/**
 * VideoForge Utility Tests - Easing Functions
 * Tests for all easing functions.
 */

import {
  linear,
  easeIn,
  easeOut,
  easeInOut,
  easeInCubic,
  easeOutCubic,
  easeInOutCubic,
  bounce,
  elastic,
  spring,
  backOut,
  backIn,
  getEasingFunction,
} from '../../src/utils/easing';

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

console.log('\n=== Easing Tests ===\n');

// Test 1: Linear
console.log('-- Linear easing --');
assertApprox(linear(0), 0, 0.001, 'linear(0) = 0');
assertApprox(linear(0.5), 0.5, 0.001, 'linear(0.5) = 0.5');
assertApprox(linear(1), 1, 0.001, 'linear(1) = 1');

// Test 2: EaseIn
console.log('-- EaseIn easing --');
assertApprox(easeIn(0), 0, 0.001, 'easeIn(0) = 0');
assertApprox(easeIn(1), 1, 0.001, 'easeIn(1) = 1');
assert(easeIn(0.5) < 0.5, 'easeIn(0.5) < 0.5 (starts slow)');

// Test 3: EaseOut
console.log('-- EaseOut easing --');
assertApprox(easeOut(0), 0, 0.001, 'easeOut(0) = 0');
assertApprox(easeOut(1), 1, 0.001, 'easeOut(1) = 1');
assert(easeOut(0.5) > 0.5, 'easeOut(0.5) > 0.5 (starts fast)');

// Test 4: EaseInOut
console.log('-- EaseInOut easing --');
assertApprox(easeInOut(0), 0, 0.001, 'easeInOut(0) = 0');
assertApprox(easeInOut(1), 1, 0.001, 'easeInOut(1) = 1');
assertApprox(easeInOut(0.5), 0.5, 0.01, 'easeInOut(0.5) ~ 0.5');

// Test 5: Cubic variants
console.log('-- Cubic easing --');
assertApprox(easeInCubic(0), 0, 0.001, 'easeInCubic(0) = 0');
assertApprox(easeInCubic(1), 1, 0.001, 'easeInCubic(1) = 1');
assertApprox(easeOutCubic(0), 0, 0.001, 'easeOutCubic(0) = 0');
assertApprox(easeOutCubic(1), 1, 0.001, 'easeOutCubic(1) = 1');
assertApprox(easeInOutCubic(0), 0, 0.001, 'easeInOutCubic(0) = 0');
assertApprox(easeInOutCubic(1), 1, 0.001, 'easeInOutCubic(1) = 1');

// Test 6: Bounce
console.log('-- Bounce easing --');
assertApprox(bounce(0), 0, 0.001, 'bounce(0) = 0');
assertApprox(bounce(1), 1, 0.001, 'bounce(1) = 1');
assert(bounce(0.5) > 0 && bounce(0.5) < 1, 'bounce(0.5) is between 0 and 1');

// Test 7: Elastic
console.log('-- Elastic easing --');
assertApprox(elastic(0), 0, 0.001, 'elastic(0) = 0');
assertApprox(elastic(1), 1, 0.001, 'elastic(1) = 1');

// Test 8: Spring
console.log('-- Spring easing --');
assertApprox(spring(0), 0, 0.001, 'spring(0) = 0');
const springEnd = spring(5);
assert(springEnd > 0.9, `spring(5) approaches 1 (got ${springEnd})`);

// Test 9: Back
console.log('-- Back easing --');
assertApprox(backOut(0), 0, 0.001, 'backOut(0) = 0');
assertApprox(backOut(1), 1, 0.001, 'backOut(1) = 1');
assertApprox(backIn(0), 0, 0.001, 'backIn(0) = 0');
assertApprox(backIn(1), 1, 0.001, 'backIn(1) = 1');

// Test 10: getEasingFunction
console.log('-- getEasingFunction --');
assert(getEasingFunction('linear') === linear, 'getEasingFunction("linear") returns linear');
assert(getEasingFunction('easeIn') === easeIn, 'getEasingFunction("easeIn") returns easeIn');
assert(getEasingFunction('easeOut') === easeOut, 'getEasingFunction("easeOut") returns easeOut');
assert(getEasingFunction('easeInOut') === easeInOut, 'getEasingFunction("easeInOut") returns easeInOut');

// Test 11: Custom easing function
console.log('-- Custom easing function --');
const custom = (t: number) => t * t;
assert(getEasingFunction(custom) === custom, 'getEasingFunction accepts custom function');

// Test 12: Monotonicity (values should generally increase)
console.log('-- Monotonicity check --');
let prev = 0;
let isMonotonic = true;
for (let t = 0; t <= 1; t += 0.01) {
  const val = easeOut(t);
  if (val < prev - 0.01) {
    isMonotonic = false;
    break;
  }
  prev = val;
}
assert(isMonotonic, 'easeOut is monotonic (non-decreasing)');

// Summary
console.log(`\n--- Easing Tests: ${passed} passed, ${failed} failed ---\n`);
