/**
 * Create Command
 * Scaffolds a new VideoForge project from a template.
 */

import * as fs from 'fs';
import * as path from 'path';
import { Command } from 'commander';
import { logger } from '../utils/logger';

/** Template directory within the videoforge package */
const TEMPLATES_DIR = path.join(__dirname, '..', '..', '..', 'templates');

/**
 * Register the create command with the CLI program.
 * @param program - Commander program instance
 */
export function registerCreateCommand(program: Command): void {
  program
    .command('create <name>')
    .description('Create a new VideoForge project')
    .option('-t, --template <template>', 'Project template to use (default: "default")', 'default')
    .option('-d, --dir <directory>', 'Directory to create the project in', '.')
    .action(async (name: string, options: { template: string; dir: string }) => {
      try {
        await createProject(name, options);
      } catch (error) {
        logger.error(
          `Failed to create project: ${error instanceof Error ? error.message : String(error)}`
        );
        process.exit(1);
      }
    });
}

/**
 * Create a new VideoForge project.
 * @param name - Project name
 * @param options - Create options
 */
async function createProject(
  name: string,
  options: { template: string; dir: string }
): Promise<void> {
  const projectDir = path.resolve(options.dir, name);

  logger.header(`Creating VideoForge project: ${name}`);
  logger.info(`Template: ${options.template}`);
  logger.info(`Directory: ${projectDir}`);
  logger.blank();

  // Check if directory already exists
  if (fs.existsSync(projectDir)) {
    throw new Error(`Directory "${projectDir}" already exists`);
  }

  // Find the template
  const templateDir = path.join(TEMPLATES_DIR, options.template);
  if (!fs.existsSync(templateDir)) {
    throw new Error(`Template "${options.template}" not found at ${templateDir}`);
  }

  // Create project directory
  fs.mkdirSync(projectDir, { recursive: true });
  logger.success('Created project directory');

  // Copy template files
  copyTemplateFiles(templateDir, projectDir);
  logger.success('Copied template files');

  // Create videoforge.config.json
  const config = {
    entry: './src/index.ts',
    outputDir: './output',
    format: 'webm',
    quality: 0.9,
    port: 3000,
  };
  fs.writeFileSync(
    path.join(projectDir, 'videoforge.config.json'),
    JSON.stringify(config, null, 2) + '\n'
  );
  logger.success('Created videoforge.config.json');

  // Create output directory
  fs.mkdirSync(path.join(projectDir, 'output'), { recursive: true });

  logger.blank();
  logger.success('Project created successfully!');
  logger.blank();
  logger.info('Next steps:');
  logger.info(`  cd ${name}`);
  logger.info('  npm install');
  logger.info('  npm run preview    # Start the preview server');
  logger.info('  npm run render     # Render to video');
}

/**
 * Copy template files to the project directory.
 * @param templateDir - Source template directory
 * @param projectDir - Target project directory
 */
function copyTemplateFiles(templateDir: string, projectDir: string): void {
  const entries = getAllFiles(templateDir);

  for (const entry of entries) {
    const relativePath = path.relative(templateDir, entry);
    const targetPath = path.join(projectDir, relativePath);

    // Create directory if needed
    const targetDir = path.dirname(targetPath);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Copy file
    fs.copyFileSync(entry, targetPath);
  }
}

/**
 * Recursively get all files in a directory.
 * @param dir - Directory to scan
 * @returns Array of file paths
 */
function getAllFiles(dir: string): string[] {
  const files: string[] = [];

  if (!fs.existsSync(dir)) {
    return files;
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getAllFiles(fullPath));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}
