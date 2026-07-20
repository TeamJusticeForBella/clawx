import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { IncomingMessage, ServerResponse } from 'http';
import path from 'path';

// Set up mocks before importing the modules under test
const parseJsonBodyMock = vi.fn();
const sendJsonMock = vi.fn();

vi.mock('@electron/api/route-utils', () => ({
  parseJsonBody: (...args: unknown[]) => parseJsonBodyMock(...args),
  sendJson: (...args: unknown[]) => sendJsonMock(...args),
}));

const mockConfigDir = '/home/user/.openclaw';
const mockLogsDir = '/home/user/Library/Logs/ClawX';
const mockDataDir = '/home/user/Library/Application Support/ClawX';

vi.mock('@electron/utils/paths', () => ({
  getOpenClawConfigDir: () => mockConfigDir,
  getLogsDir: () => mockLogsDir,
  getDataDir: () => mockDataDir,
  ensureDir: vi.fn(),
  getClawHubCliBinPath: vi.fn(),
  getClawHubCliEntryPath: vi.fn(),
  quoteForCmd: vi.fn(),
}));

vi.mock('electron', () => ({
  dialog: {
    showSaveDialog: vi.fn(),
  },
  nativeImage: {
    createFromPath: vi.fn().mockReturnValue({
      isEmpty: () => true,
    }),
  },
}));

vi.mock('node:fs/promises', () => ({
  mkdir: vi.fn(),
  copyFile: vi.fn(),
  stat: vi.fn().mockResolvedValue({ size: 123 }),
  writeFile: vi.fn(),
}));

describe('files-routes-security', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe('/api/files/stage-paths', () => {
    it('returns 400 Bad Request if filePaths is missing or not an array', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({});
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/stage-paths'),
        {} as never
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        400,
        expect.objectContaining({ error: 'Invalid filePaths parameter' })
      );
    });

    it('returns 403 Forbidden if any filePath is outside allowed directories', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({
        filePaths: [
          path.join(mockConfigDir, 'config.json'), // safe
          '/etc/passwd', // unsafe!
        ],
      });
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/stage-paths'),
        {} as never
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        403,
        expect.objectContaining({ error: 'Forbidden: Unsafe path' })
      );
    });

    it('returns 200 and processes files if all paths are safe', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({
        filePaths: [path.join(mockConfigDir, 'config.json'), path.join(mockLogsDir, 'app.log')],
      });
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/stage-paths'),
        {} as never
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(expect.anything(), 200, expect.any(Array));
    });
  });

  describe('/api/files/thumbnails', () => {
    it('returns 400 Bad Request if paths parameter is missing or not an array', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({});
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/thumbnails'),
        {} as never
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        400,
        expect.objectContaining({ error: 'Invalid paths parameter' })
      );
    });

    it('returns 403 Forbidden if any filePath is outside allowed directories', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({
        paths: [
          { filePath: path.join(mockConfigDir, 'config.json'), mimeType: 'image/png' },
          { filePath: '../id_rsa', mimeType: 'image/png' }, // unsafe path traversal!
        ],
      });
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/thumbnails'),
        {} as never
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        403,
        expect.objectContaining({ error: 'Forbidden: Unsafe path' })
      );
    });
  });

  describe('/api/files/save-image', () => {
    it('returns 403 Forbidden if filePath is provided and is outside allowed directories', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({
        filePath: '/etc/shadow',
        defaultFileName: 'shadow.png',
      });
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/save-image'),
        {} as never
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        403,
        expect.objectContaining({ error: 'Forbidden: Unsafe path' })
      );
    });
  });
});
