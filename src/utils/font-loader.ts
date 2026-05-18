/**
 * VideoForge Font Loader Utility
 * Handles loading custom fonts including Chinese fonts.
 */

/** Cache of loaded font families */
const loadedFonts = new Set<string>();

/** Built-in Chinese font CDN URLs */
const CHINESE_FONT_CDN = {
  /** Noto Sans SC - Google's Chinese font */
  notoSansSC: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700;900&display=swap',
  /** Noto Serif SC - Chinese serif font */
  notoSerifSC: 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700;900&display=swap',
  /** ZCOOL XiaoWei - Decorative Chinese font */
  zcoolXiaoWei: 'https://fonts.googleapis.com/css2?family=ZCOOL+XiaoWei&display=swap',
  /** ZCOOL QingKe HuangYou - Casual Chinese font */
  zcoolQingKeHuangYou: 'https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&display=swap',
  /** Ma Shan Zheng - Calligraphy Chinese font */
  maShanZheng: 'https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&display=swap',
};

/** Type for built-in Chinese font names */
export type ChineseFontName = keyof typeof CHINESE_FONT_CDN;

/**
 * Font loading result.
 */
export interface FontLoadResult {
  /** Whether the font was loaded successfully */
  success: boolean;
  /** The font family name */
  family: string;
  /** Error message if loading failed */
  error?: string;
}

/**
 * Load a font from a URL using CSS @font-face.
 * @param fontFamily - The font family name to register
 * @param url - URL to the font file (CSS or direct font file)
 * @returns Promise that resolves when the font is loaded
 */
export async function loadFont(fontFamily: string, url: string): Promise<FontLoadResult> {
  // Check if already loaded
  if (loadedFonts.has(fontFamily)) {
    return { success: true, family: fontFamily };
  }

  try {
    // Create a link element for Google Fonts CSS
    if (url.endsWith('.css') || url.includes('fonts.googleapis.com')) {
      await loadCSSFont(url);
    } else {
      // Direct font file - use FontFace API
      await loadFontFace(fontFamily, url);
    }

    loadedFonts.add(fontFamily);
    return { success: true, family: fontFamily };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Failed to load font "${fontFamily}": ${message}`);
    return { success: false, family: fontFamily, error: message };
  }
}

/**
 * Load a font via CSS link element (e.g., Google Fonts).
 * @param cssUrl - URL to the CSS file
 */
async function loadCSSFont(cssUrl: string): Promise<void> {
  return new Promise((resolve, reject) => {
    // Check if the link already exists
    const existingLinks = document.querySelectorAll('link[href]');
    for (const link of existingLinks) {
      if ((link as HTMLLinkElement).href === cssUrl) {
        resolve();
        return;
      }
    }

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssUrl;
    link.onload = () => resolve();
    link.onerror = () => reject(new Error(`Failed to load CSS font from ${cssUrl}`));
    document.head.appendChild(link);

    // Wait a bit for the font to actually be available
    setTimeout(resolve, 1000);
  });
}

/**
 * Load a font using the FontFace API.
 * @param fontFamily - Font family name
 * @param url - URL to the font file
 */
async function loadFontFace(fontFamily: string, url: string): Promise<void> {
  const font = new FontFace(fontFamily, `url(${url})`);
  await font.load();
  document.fonts.add(font);
}

/**
 * Load a built-in Chinese font.
 * @param fontName - Name of the built-in Chinese font
 * @returns Promise that resolves with the load result
 */
export async function loadChineseFont(
  fontName: ChineseFontName
): Promise<FontLoadResult> {
  const url = CHINESE_FONT_CDN[fontName];
  if (!url) {
    return {
      success: false,
      family: fontName,
      error: `Unknown Chinese font: ${fontName}`,
    };
  }

  // Map font names to CSS font-family names
  const fontFamilyMap: Record<ChineseFontName, string> = {
    notoSansSC: 'Noto Sans SC',
    notoSerifSC: 'Noto Serif SC',
    zcoolXiaoWei: 'ZCOOL XiaoWei',
    zcoolQingKeHuangYou: 'ZCOOL QingKe HuangYou',
    maShanZheng: 'Ma Shan Zheng',
  };

  const fontFamily = fontFamilyMap[fontName];
  return loadFont(fontFamily, url);
}

/**
 * Load the default Chinese font (Noto Sans SC).
 * @returns Promise that resolves with the load result
 */
export async function loadDefaultChineseFont(): Promise<FontLoadResult> {
  return loadChineseFont('notoSansSC');
}

/**
 * Check if a font is already loaded.
 * @param fontFamily - Font family name to check
 * @returns True if the font has been loaded
 */
export function isFontLoaded(fontFamily: string): boolean {
  return loadedFonts.has(fontFamily);
}

/**
 * Check if a font is available in the browser.
 * Uses a canvas-based detection method.
 * @param fontFamily - Font family name to check
 * @returns True if the font is available
 */
export function isFontAvailable(fontFamily: string): boolean {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const testString = 'mmmmmmmmmmlli';
  const testSize = '72px';

  // Test with the target font
  ctx.font = `${testSize} "${fontFamily}", sans-serif`;
  const targetWidth = ctx.measureText(testString).width;

  // Test with a fallback font
  ctx.font = `${testSize} monospace`;
  const fallbackWidth = ctx.measureText(testString).width;

  // If widths differ, the font is available
  return targetWidth !== fallbackWidth;
}

/**
 * Get the list of available built-in Chinese fonts.
 * @returns Array of Chinese font names and their display names
 */
export function getAvailableChineseFonts(): Array<{
  name: ChineseFontName;
  label: string;
}> {
  return [
    { name: 'notoSansSC', label: 'Noto Sans SC (Sans-serif)' },
    { name: 'notoSerifSC', label: 'Noto Serif SC (Serif)' },
    { name: 'zcoolXiaoWei', label: 'ZCOOL XiaoWei (Decorative)' },
    { name: 'zcoolQingKeHuangYou', label: 'ZCOOL QingKe HuangYou (Casual)' },
    { name: 'maShanZheng', label: 'Ma Shan Zheng (Calligraphy)' },
  ];
}

/**
 * Wait for a specific font to be ready for use.
 * @param fontFamily - Font family name
 * @param timeout - Maximum wait time in milliseconds (default: 5000)
 * @returns Promise that resolves when the font is ready
 */
export async function waitForFont(
  fontFamily: string,
  timeout: number = 5000
): Promise<void> {
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Font loading timeout')), timeout)
      ),
    ]);
  } catch (error) {
    console.warn(`Timeout waiting for font "${fontFamily}"`);
  }
}
