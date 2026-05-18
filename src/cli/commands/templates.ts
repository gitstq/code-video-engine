/**
 * Templates Command
 * Lists available templates and format presets.
 */

import { Command } from 'commander';
import { logger } from '../utils/logger';
import { FORMAT_PRESETS } from '../../presets/formats';

/** Built-in template definitions */
const BUILT_IN_TEMPLATES = [
  {
    name: 'default',
    description: 'Basic VideoForge project with a simple composition',
    format: '16:9 (1920x1080)',
  },
  {
    name: 'social-media',
    description: 'Vertical video template for TikTok, Douyin, Instagram Reels',
    format: '9:16 (1080x1920)',
  },
  {
    name: 'data-report',
    description: 'Data visualization video with charts and metrics',
    format: '16:9 (1920x1080)',
  },
  {
    name: 'product-demo',
    description: 'Product demonstration video with feature highlights',
    format: '16:9 (1920x1080)',
  },
  {
    name: 'text-slideshow',
    description: 'Text-based slideshow with animations',
    format: '16:9 (1920x1080)',
  },
];

/**
 * Register the templates command with the CLI program.
 * @param program - Commander program instance
 */
export function registerTemplatesCommand(program: Command): void {
  program
    .command('templates')
    .description('List available templates and format presets')
    .option('--presets', 'Show format presets instead of templates', false)
    .action((options: { presets: boolean }) => {
      if (options.presets) {
        showPresets();
      } else {
        showTemplates();
      }
    });
}

/**
 * Display available project templates.
 */
function showTemplates(): void {
  logger.header('Available Templates');
  logger.blank();

  BUILT_IN_TEMPLATES.forEach((template) => {
    logger.info(`${template.name}`);
    logger.info(`  ${template.description}`);
    logger.info(`  Format: ${template.format}`);
    logger.blank();
  });

  logger.info('Usage:');
  logger.info('  videoforge create my-project --template <template-name>');
}

/**
 * Display available format presets.
 */
function showPresets(): void {
  logger.header('Available Format Presets');
  logger.blank();

  FORMAT_PRESETS.forEach((preset) => {
    logger.info(`${preset.label} (${preset.name})`);
    logger.info(`  ${preset.description}`);
    logger.info(`  Use case: ${preset.useCase}`);
    logger.info(`  Resolution: ${preset.config.width}x${preset.config.height}`);
    logger.info(`  FPS: ${preset.config.fps}`);
    logger.blank();
  });

  logger.info('Usage:');
  logger.info('  Import { getPreset } from "videoforge/presets"');
  logger.info('  const preset = getPreset("tiktok");');
}
