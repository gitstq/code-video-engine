/**
 * CLI Configuration Loader
 * Loads and manages VideoForge project configuration.
 */

import * as fs from 'fs';
import * as path from 'path';

/** VideoForge project configuration file */
export interface VideoForgeConfig {
  /** Entry point for the video composition */
  entry?: string;
  /** Output directory for rendered videos */
  outputDir?: string;
  /** Default output format */
  format?: 'webm' | 'mp4';
  /** Default video quality (0-1) */
  quality?: number;
  /** Preview server port */
  port?: number;
  /** Custom template directory */
  templatesDir?: string;
}

/** Configuration file name */
const CONFIG_FILE = 'videoforge.config.json';

/**
 * Load the VideoForge configuration from the current directory.
 * @param projectDir - Project directory path (default: current working directory)
 * @returns Parsed configuration or default config if no file found
 */
export function loadConfig(projectDir: string = process.cwd()): VideoForgeConfig {
  const configPath = path.join(projectDir, CONFIG_FILE);

  if (!fs.existsSync(configPath)) {
    return getDefaultConfig();
  }

  try {
    const raw = fs.readFileSync(configPath, 'utf-8');
    const config = JSON.parse(raw) as VideoForgeConfig;
    return { ...getDefaultConfig(), ...config };
  } catch (error) {
    throw new Error(
      `Failed to load config from ${configPath}: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

/**
 * Save a configuration to the project directory.
 * @param config - Configuration to save
 * @param projectDir - Project directory path
 */
export function saveConfig(
  config: VideoForgeConfig,
  projectDir: string = process.cwd()
): void {
  const configPath = path.join(projectDir, CONFIG_FILE);

  try {
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + '\n', 'utf-8');
  } catch (error) {
    throw new Error(
      `Failed to save config to ${configPath}: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

/**
 * Get the default configuration values.
 * @returns Default VideoForgeConfig
 */
export function getDefaultConfig(): VideoForgeConfig {
  return {
    entry: './src/index.ts',
    outputDir: './output',
    format: 'webm',
    quality: 0.9,
    port: 3000,
    templatesDir: './templates',
  };
}

/**
 * Find the project root directory by looking for package.json.
 * @param startDir - Directory to start searching from
 * @returns Project root directory path
 */
export function findProjectRoot(startDir: string = process.cwd()): string {
  let dir = startDir;

  while (dir !== path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, 'package.json'))) {
      return dir;
    }
    dir = path.dirname(dir);
  }

  return startDir;
}
