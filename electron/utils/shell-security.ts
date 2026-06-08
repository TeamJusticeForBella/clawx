/**
 * Shell Security Utilities
 * Provides secure wrappers for Electron shell operations to prevent
 * command injection and unauthorized file access.
 */
import { app, shell } from 'electron';
import { resolve, normalize, sep } from 'path';
import {
  getOpenClawConfigDir,
  getDataDir,
  getResourcesDir,
  getOpenClawDir,
} from './paths';
import { logger } from './logger';

/**
 * Validates that a URL is safe to open externally.
 * Only http: and https: protocols are allowed to prevent
 * protocol-based attacks (e.g., file://, shell://, javascript:).
 */
export function validateExternalUrl(url: string): boolean {
  try {
    const parsedUrl = new URL(url);
    const allowedProtocols = ['http:', 'https:'];
    return allowedProtocols.includes(parsedUrl.protocol);
  } catch {
    return false;
  }
}

/**
 * Validates that a path is within allowed application directories.
 * Prevents path traversal and access to sensitive system files.
 */
export function isPathSafe(pathToCheck: string): boolean {
  try {
    const normalizedPath = normalize(resolve(pathToCheck));

    const allowedDirectories = [
      getOpenClawConfigDir(),
      getDataDir(),
      getResourcesDir(),
      getOpenClawDir(),
      app.getPath('temp'),
    ].map((dir) => normalize(resolve(dir)));

    return allowedDirectories.some(
      (allowedDir) =>
        normalizedPath === allowedDir || normalizedPath.startsWith(allowedDir + sep),
    );
  } catch {
    return false;
  }
}

/**
 * Safely opens an external URL.
 */
export async function safeOpenExternal(url: string): Promise<void> {
  if (validateExternalUrl(url)) {
    await shell.openExternal(url);
  } else {
    logger.warn(`Blocked attempt to open unsafe external URL: ${url}`);
  }
}

/**
 * Safely shows an item in its parent folder and selects it.
 */
export function safeShowItemInFolder(path: string): void {
  if (isPathSafe(path)) {
    shell.showItemInFolder(path);
  } else {
    logger.warn(`Blocked attempt to show unsafe path in folder: ${path}`);
  }
}

/**
 * Safely opens a path in the default application.
 */
export async function safeOpenPath(path: string): Promise<string> {
  if (isPathSafe(path)) {
    return await shell.openPath(path);
  } else {
    logger.warn(`Blocked attempt to open unsafe path: ${path}`);
    return 'Access denied';
  }
}
