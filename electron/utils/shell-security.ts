import { shell, app } from 'electron';
import { isAbsolute, normalize, sep } from 'path';
import { getOpenClawConfigDir } from './paths';
import { logger } from './logger';

/**
 * Validates a URL before opening it externally.
 * Only http: and https: protocols are allowed.
 */
export async function safeOpenExternal(url: string): Promise<void> {
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:') {
      await shell.openExternal(url);
    } else {
      logger.warn(`Blocked attempt to open external URL with unsafe protocol: ${parsedUrl.protocol}`);
      throw new Error(`Unsafe protocol: ${parsedUrl.protocol}`);
    }
  } catch (error) {
    logger.error(`Failed to open external URL: ${url}`, error);
    throw error;
  }
}

/**
 * Checks if a path is within allowed directories for shell operations.
 */
function isPathAllowed(filePath: string): boolean {
  if (!isAbsolute(filePath)) return false;

  const normalizedPath = normalize(filePath);
  const allowedPrefixes = [
    app.getPath('home'),
    app.getPath('userData'),
    app.getPath('temp'),
    getOpenClawConfigDir(),
    app.getAppPath(),
  ].map(p => normalize(p));

  return allowedPrefixes.some(prefix => {
    return normalizedPath === prefix || normalizedPath.startsWith(prefix + sep);
  });
}

/**
 * Validates a path before showing it in the folder.
 */
export function safeShowItemInFolder(path: string): void {
  if (isPathAllowed(path)) {
    shell.showItemInFolder(path);
  } else {
    logger.warn(`Blocked attempt to show item in folder for unauthorized path: ${path}`);
    throw new Error(`Unauthorized path: ${path}`);
  }
}

/**
 * Validates a path before opening it.
 */
export async function safeOpenPath(path: string): Promise<string> {
  if (isPathAllowed(path)) {
    return await shell.openPath(path);
  } else {
    logger.warn(`Blocked attempt to open unauthorized path: ${path}`);
    throw new Error(`Unauthorized path: ${path}`);
  }
}
