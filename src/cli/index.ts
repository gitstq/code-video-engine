/**
 * VideoForge CLI Entry Point
 * Command-line interface for creating, previewing, and rendering videos.
 */

import { Command } from 'commander';
import { registerCreateCommand } from './commands/create';
import { registerPreviewCommand } from './commands/preview';
import { registerRenderCommand } from './commands/render';
import { registerTemplatesCommand } from './commands/templates';

/**
 * Create and configure the CLI program.
 * @returns Configured Commander program
 */
function createProgram(): Command {
  const program = new Command();

  program
    .name('videoforge')
    .description('A lightweight programmatic video creation engine')
    .version('1.0.0');

  // Register all commands
  registerCreateCommand(program);
  registerPreviewCommand(program);
  registerRenderCommand(program);
  registerTemplatesCommand(program);

  return program;
}

// Run CLI when executed directly
const program = createProgram();
program.parse(process.argv);

export { createProgram };
