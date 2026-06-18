import { shell } from 'electron';
import path from 'path';
import { getOpenClawConfigDir, getLogsDir, getDataDir } from './paths';
import { logger } from './logger';

/**
 * Validates that a URL is safe to open.
 * Only allows http: and https: protocols to prevent execution of local files
 * or other dangerous protocols (e.g., file:, shell:, etc.)
 */
export function isSafeUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Validates that a path is within allowed application directories.
 */
export function isSafePath(filePath: string): boolean {
  try {
    const normalizedPath = path.normalize(filePath);
    const allowedPrefixes = [
      getOpenClawConfigDir(),
      getLogsDir(),
      getDataDir(),
    ];

    return allowedPrefixes.some((prefix) => {
      const normalizedPrefix = path.normalize(prefix);
      return (
        normalizedPath === normalizedPrefix ||
        normalizedPath.startsWith(normalizedPrefix + path.sep)
      );
    });
  } catch {
    return false;
  }
}

/**
 * Safely open an external URL.
 */
export async function safeOpenExternal(url: string): Promise<void> {
  if (isSafeUrl(url)) {
    await shell.openExternal(url);
  } else {
    logger.warn(`Blocked attempt to open unsafe URL: ${url}`);
    throw new Error('Blocked: Unsafe URL protocol');
  }
}

/**
 * Safely show an item in its folder.
 */
export function safeShowItemInFolder(filePath: string): void {
  if (isSafePath(filePath)) {
    shell.showItemInFolder(filePath);
  } else {
    logger.warn(`Blocked attempt to show unsafe path in folder: ${filePath}`);
    throw new Error('Blocked: Path is outside of allowed directories');
  }
}

/**
 * Safely open a path using Electron's shell.openPath.
 * Validates that the path is within allowed application directories.
 */
export async function safeOpenPath(filePath: string): Promise<string> {
  if (isSafePath(filePath)) {
    return await shell.openPath(filePath);
  } else {
    logger.warn(`Blocked attempt to open unsafe path: ${filePath}`);
    throw new Error('Blocked: Path is outside of allowed directories');
  }
}
