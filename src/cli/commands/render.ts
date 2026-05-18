/**
 * Render Command
 * Renders a video composition to a video file.
 */

import * as path from 'path';
import * as fs from 'fs';
import { Command } from 'commander';
import { logger } from '../utils/logger';
import { loadConfig, findProjectRoot } from '../utils/config';

/**
 * Register the render command with the CLI program.
 * @param program - Commander program instance
 */
export function registerRenderCommand(program: Command): void {
  program
    .command('render')
    .description('Render the video composition to a file')
    .option('-e, --entry <entry>', 'Entry point file', undefined)
    .option('-o, --output <output>', 'Output file name', undefined)
    .option('-f, --format <format>', 'Output format (webm or mp4)', 'webm')
    .option('-q, --quality <quality>', 'Output quality (0.0-1.0)', '0.9')
    .option('--debug', 'Enable debug output', false)
    .action(async (options: {
      entry?: string;
      output?: string;
      format: string;
      quality: string;
      debug: boolean;
    }) => {
      try {
        await renderVideo(options);
      } catch (error) {
        logger.error(
          `Render failed: ${error instanceof Error ? error.message : String(error)}`
        );
        process.exit(1);
      }
    });
}

/**
 * Render the video composition.
 * @param options - Render options
 */
async function renderVideo(options: {
  entry?: string;
  output?: string;
  format: string;
  quality: string;
  debug: boolean;
}): Promise<void> {
  const config = loadConfig();
  const projectRoot = findProjectRoot();
  const entryFile = options.entry || config.entry || './src/index.ts';
  const outputDir = config.outputDir || './output';
  const format = options.format || config.format || 'webm';
  const quality = parseFloat(options.quality) || config.quality || 0.9;

  if (options.debug) {
    logger.setDebug(true);
  }

  logger.header('VideoForge Render');
  logger.table({
    'Entry': entryFile,
    'Output': outputDir,
    'Format': format,
    'Quality': String(quality),
  });
  logger.blank();

  // Validate format
  if (format !== 'webm' && format !== 'mp4') {
    throw new Error(`Unsupported format: ${format}. Use 'webm' or 'mp4'.`);
  }

  // Validate quality
  if (quality < 0 || quality > 1) {
    throw new Error(`Quality must be between 0 and 1, got ${quality}`);
  }

  // Ensure output directory exists
  const absoluteOutputDir = path.resolve(projectRoot, outputDir);
  if (!fs.existsSync(absoluteOutputDir)) {
    fs.mkdirSync(absoluteOutputDir, { recursive: true });
    logger.debug(`Created output directory: ${absoluteOutputDir}`);
  }

  // Check if entry file exists
  const absoluteEntry = path.resolve(projectRoot, entryFile);
  if (!fs.existsSync(absoluteEntry)) {
    throw new Error(`Entry file not found: ${absoluteEntry}`);
  }

  logger.info('Loading composition...');

  try {
    // Dynamic import of the composition
    // Note: In a real browser environment, this would use import()
    // For Node.js, we use require() with ts-node or similar
    const compositionModule = require(absoluteEntry);
    const composition = compositionModule.default || compositionModule.composition || compositionModule;

    if (!composition || typeof composition.renderFrame !== 'function') {
      throw new Error(
        'Entry file must export a VideoComposition instance as default export'
      );
    }

    logger.success('Composition loaded');
    logger.info(`Duration: ${composition.config.duration}s`);
    logger.info(`Resolution: ${composition.config.width}x${composition.config.height}`);
    logger.info(`FPS: ${composition.config.fps}`);
    logger.info(`Total frames: ${composition.totalFrames}`);
    logger.blank();

    logger.info('Note: Video rendering requires a browser environment.');
    logger.info('Use the preview server to render videos in the browser:');
    logger.info('  npm run preview');
    logger.blank();
    logger.info('Or use the playground demo to test your composition.');
    logger.blank();

    // Output file name
    const outputName = options.output || `videoforge-output.${format}`;
    const outputPath = path.join(absoluteOutputDir, outputName);
    logger.info(`Output will be saved to: ${outputPath}`);

  } catch (error) {
    if (error instanceof Error && error.message.includes('Entry file must export')) {
      throw error;
    }
    throw new Error(
      `Failed to load composition from ${absoluteEntry}: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}
