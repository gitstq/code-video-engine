/**
 * Video Format Presets
 * Pre-defined video format configurations for common platforms.
 */

import { FormatPreset } from '../core/types';

/**
 * YouTube preset (16:9, 1080p, 30fps)
 */
export const YOUTUBE_1080P: FormatPreset = {
  name: 'youtube-1080p',
  label: 'YouTube 1080p',
  description: 'Standard YouTube format: 1920x1080 at 30fps',
  config: {
    width: 1920,
    height: 1080,
    fps: 30,
    duration: 60,
    backgroundColor: '#000000',
    outputFormat: 'webm',
    quality: 0.9,
  },
  useCase: 'YouTube videos, tutorials, vlogs',
};

/**
 * YouTube preset (16:9, 4K, 60fps)
 */
export const YOUTUBE_4K: FormatPreset = {
  name: 'youtube-4k',
  label: 'YouTube 4K',
  description: 'YouTube 4K format: 3840x2160 at 60fps',
  config: {
    width: 3840,
    height: 2160,
    fps: 60,
    duration: 60,
    backgroundColor: '#000000',
    outputFormat: 'webm',
    quality: 0.95,
  },
  useCase: 'High-quality YouTube videos',
};

/**
 * TikTok / Douyin preset (9:16, 1080p, 30fps)
 */
export const TIKTOK: FormatPreset = {
  name: 'tiktok',
  label: 'TikTok / Douyin',
  description: 'Vertical video for TikTok/Douyin: 1080x1920 at 30fps',
  config: {
    width: 1080,
    height: 1920,
    fps: 30,
    duration: 15,
    backgroundColor: '#000000',
    outputFormat: 'webm',
    quality: 0.9,
  },
  useCase: 'TikTok, Douyin, Instagram Reels, Shorts',
};

/**
 * Instagram Reels preset (9:16, 1080p, 30fps)
 */
export const INSTAGRAM_REELS: FormatPreset = {
  name: 'instagram-reels',
  label: 'Instagram Reels',
  description: 'Vertical video for Instagram Reels: 1080x1920 at 30fps',
  config: {
    width: 1080,
    height: 1920,
    fps: 30,
    duration: 30,
    backgroundColor: '#000000',
    outputFormat: 'webm',
    quality: 0.9,
  },
  useCase: 'Instagram Reels, Stories',
};

/**
 * Instagram Square preset (1:1, 1080p, 30fps)
 */
export const INSTAGRAM_SQUARE: FormatPreset = {
  name: 'instagram-square',
  label: 'Instagram Square',
  description: 'Square video for Instagram feed: 1080x1080 at 30fps',
  config: {
    width: 1080,
    height: 1080,
    fps: 30,
    duration: 30,
    backgroundColor: '#000000',
    outputFormat: 'webm',
    quality: 0.9,
  },
  useCase: 'Instagram feed posts',
};

/**
 * Twitter/X preset (16:9, 720p, 30fps)
 */
export const TWITTER: FormatPreset = {
  name: 'twitter',
  label: 'Twitter / X',
  description: 'Twitter/X video format: 1280x720 at 30fps',
  config: {
    width: 1280,
    height: 720,
    fps: 30,
    duration: 30,
    backgroundColor: '#000000',
    outputFormat: 'webm',
    quality: 0.85,
  },
  useCase: 'Twitter/X posts',
};

/**
 * WeChat Moments preset (9:16, 720p, 30fps)
 */
export const WECHAT_MOMENTS: FormatPreset = {
  name: 'wechat-moments',
  label: 'WeChat Moments',
  description: 'Vertical video for WeChat Moments: 720x1280 at 30fps',
  config: {
    width: 720,
    height: 1280,
    fps: 30,
    duration: 15,
    backgroundColor: '#000000',
    outputFormat: 'webm',
    quality: 0.85,
  },
  useCase: 'WeChat Moments, Weibo',
};

/**
 * Bilibili preset (16:9, 1080p, 30fps)
 */
export const BILIBILI: FormatPreset = {
  name: 'bilibili',
  label: 'Bilibili',
  description: 'Bilibili video format: 1920x1080 at 30fps',
  config: {
    width: 1920,
    height: 1080,
    fps: 30,
    duration: 60,
    backgroundColor: '#000000',
    outputFormat: 'webm',
    quality: 0.9,
  },
  useCase: 'Bilibili videos, Chinese video platforms',
};

/**
 * GIF-like short preset (square, 480p, 15fps)
 */
export const GIF_SHORT: FormatPreset = {
  name: 'gif-short',
  label: 'GIF-like Short',
  description: 'Short low-quality format for GIFs: 480x480 at 15fps',
  config: {
    width: 480,
    height: 480,
    fps: 15,
    duration: 5,
    backgroundColor: '#000000',
    outputFormat: 'webm',
    quality: 0.7,
  },
  useCase: 'GIF alternatives, quick previews',
};

/**
 * All available format presets.
 */
export const FORMAT_PRESETS: FormatPreset[] = [
  YOUTUBE_1080P,
  YOUTUBE_4K,
  TIKTOK,
  INSTAGRAM_REELS,
  INSTAGRAM_SQUARE,
  TWITTER,
  WECHAT_MOMENTS,
  BILIBILI,
  GIF_SHORT,
];

/**
 * Get a format preset by name.
 * @param name - Preset name (e.g., 'tiktok', 'youtube-1080p')
 * @returns The format preset or undefined if not found
 */
export function getPreset(name: string): FormatPreset | undefined {
  return FORMAT_PRESETS.find(
    (preset) => preset.name.toLowerCase() === name.toLowerCase()
  );
}

/**
 * Get all available presets.
 * @returns Array of all format presets
 */
export function getAllPresets(): FormatPreset[] {
  return [...FORMAT_PRESETS];
}
