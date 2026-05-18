#!/usr/bin/env node

/**
 * VideoForge CLI Entry Point
 * This file is the executable entry point for the `videoforge` command.
 */

'use strict';

// Set up the require path for the compiled CLI
const path = require('path');

// Try to use the compiled version first, fall back to source with ts-node
try {
  require(path.join(__dirname, '..', 'dist', 'cli', 'index.js'));
} catch (error) {
  // If compiled version doesn't exist, try ts-node
  try {
    require('ts-node').register({
      transpileOnly: true,
      project: path.join(__dirname, '..', 'tsconfig.json'),
    });
    require(path.join(__dirname, '..', 'src', 'cli', 'index.js'));
  } catch (tsNodeError) {
    console.error('VideoForge CLI Error:');
    console.error('Please build the project first: npm run build');
    console.error('Or install ts-node: npm install -D ts-node');
    process.exit(1);
  }
}
