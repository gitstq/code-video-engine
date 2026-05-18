#!/usr/bin/env node

/**
 * VideoForge Test Runner
 * Runs all test files and reports results.
 */

'use strict';

const { execSync } = require('child_process');
const path = require('path');

// Since tests use TypeScript and some need DOM, we run them with ts-node
// and provide a simple summary

const testFiles = [
  'tests/core/composition.test.ts',
  'tests/core/timeline.test.ts',
  'tests/core/renderer.test.ts',
  'tests/utils/easing.test.ts',
  'tests/utils/interpolate.test.ts',
];

console.log('VideoForge Test Runner');
console.log('=====================\n');

// Try to run with ts-node
try {
  for (const file of testFiles) {
    const filePath = path.join(__dirname, '..', file);
    console.log(`Running: ${file}`);
    try {
      execSync(`npx ts-node "${filePath}"`, {
        cwd: path.join(__dirname, '..'),
        stdio: 'inherit',
      });
    } catch (error) {
      console.error(`Error running ${file}: ${error.message}`);
    }
  }
} catch (error) {
  console.log('\nNote: Tests require ts-node to run.');
  console.log('Install it with: npm install -D ts-node');
  console.log('\nThen run: npm test');
}
