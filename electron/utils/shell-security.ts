/**
 * Shell Security Utility
 * Validates URLs and file paths before passing them to Electron shell APIs.
 * Prevents unauthorized protocol execution and directory traversal.
 */
import { resolve, normalize, sep } from 'path';
import {
  getOpenClawConfigDir,
  getLogsDir,
  OUTBOUND_DIR,
  getDataDir,
  getOpenClawDir,
} from './paths';

/**
 * Validates if an external URL is safe to open.
 * Only permits http: and https: protocols to prevent file:// or javascript: exploits.
 */
export function validateExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Validates if a file path is within allowed directories.
 * Prevents opening sensitive system files or arbitrary executables.
 */
export function validateShellPath(filePath: string): boolean {
  if (!filePath) return false;

  const resolvedPath = resolve(normalize(filePath));

  // Allowed root directories
  const allowedRoots = [
    getOpenClawConfigDir(),
    getLogsDir(),
    OUTBOUND_DIR,
    getDataDir(),
    getOpenClawDir(),
  ];

  return allowedRoots.some(root => {
    const resolvedRoot = resolve(normalize(root));
    // Ensure the path is within the root and not just starting with the same string
    return resolvedPath.startsWith(resolvedRoot + sep) || resolvedPath === resolvedRoot;
  });
}
