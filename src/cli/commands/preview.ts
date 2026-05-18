/**
 * Preview Command
 * Starts a web preview server for the video composition.
 */

import * as path from 'path';
import { Command } from 'commander';
import { logger } from '../utils/logger';
import { loadConfig, findProjectRoot } from '../utils/config';

/**
 * Register the preview command with the CLI program.
 * @param program - Commander program instance
 */
export function registerPreviewCommand(program: Command): void {
  program
    .command('preview')
    .description('Start the web preview server')
    .option('-p, --port <port>', 'Port to run the preview server on', '3000')
    .option('-o, --open', 'Open the preview in the default browser', false)
    .action(async (options: { port: string; open: boolean }) => {
      try {
        await startPreview(options);
      } catch (error) {
        logger.error(
          `Preview failed: ${error instanceof Error ? error.message : String(error)}`
        );
        process.exit(1);
      }
    });
}

/**
 * Start the web preview server.
 * @param options - Preview options
 */
async function startPreview(options: { port: string; open: boolean }): Promise<void> {
  const config = loadConfig();
  const port = parseInt(options.port, 10) || config.port || 3000;
  const projectRoot = findProjectRoot();

  logger.header('Starting VideoForge Preview Server');
  logger.info(`Project root: ${projectRoot}`);
  logger.info(`Port: ${port}`);
  logger.blank();

  try {
    // Try to use Vite for the preview server
    const vite = await import('vite');
    const server = await vite.createServer({
      root: projectRoot,
      server: {
        port,
        open: options.open,
      },
      configFile: path.join(projectRoot, 'vite.config.ts'),
    });

    await server.listen();
    server.printUrls();

    logger.blank();
    logger.success(`Preview server running at http://localhost:${port}`);
    logger.info('Press Ctrl+C to stop');

    // Keep the process running
    await new Promise<void>(() => {
      process.on('SIGINT', async () => {
        logger.info('Shutting down preview server...');
        await server.close();
        process.exit(0);
      });
    });
  } catch (error) {
    // Vite not available - provide instructions
    logger.warn('Vite is not installed. Install it to use the preview server:');
    logger.info('  npm install -D vite');
    logger.blank();
    logger.info('Alternatively, you can use the playground demo:');
    logger.info('  npx ts-node playground/demo.ts');
    process.exit(1);
  }
}
