import { shell, app } from 'electron';
import path from 'node:path';
import { homedir } from 'node:os';

const ALLOWED_PROTOCOLS = ['http:', 'https:'];

/**
 * Safely opens an external URL, ensuring it uses an allowed protocol.
 */
export async function safeOpenExternal(url: string): Promise<void> {
  try {
    const parsedUrl = new URL(url);
    if (!ALLOWED_PROTOCOLS.includes(parsedUrl.protocol)) {
      throw new Error(`Rejected opening external URL with insecure protocol: ${parsedUrl.protocol}`);
    }
    await shell.openExternal(url);
  } catch (error) {
    console.error(`[ShellSecurity] Failed to open external URL: ${url}`, error);
    throw error;
  }
}

/**
 * Checks if a path is within an allowed directory.
 */
function isPathAllowed(filePath: string): boolean {
  const normalizedPath = path.normalize(filePath);

  const allowedDirectories = [
    path.join(homedir(), '.openclaw'),
    path.join(homedir(), '.clawx'),
    app.getPath('userData'),
    app.getPath('logs'),
    app.getPath('temp'),
  ];

  return allowedDirectories.some(dir => {
    const normalizedDir = path.normalize(dir);
    return normalizedPath === normalizedDir || normalizedPath.startsWith(normalizedDir + path.sep);
  });
}

/**
 * Safely shows an item in its containing folder, restricted to allowed directories.
 */
export function safeShowItemInFolder(filePath: string): void {
  if (!isPathAllowed(filePath)) {
    throw new Error(`Rejected showing item in folder: path outside allowed directories: ${filePath}`);
  }
  shell.showItemInFolder(filePath);
}

/**
 * Safely opens a path, restricted to allowed directories.
 */
export async function safeOpenPath(filePath: string): Promise<string> {
  if (!isPathAllowed(filePath)) {
    throw new Error(`Rejected opening path: path outside allowed directories: ${filePath}`);
  }
  return await shell.openPath(filePath);
}
