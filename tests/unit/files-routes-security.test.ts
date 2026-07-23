import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { IncomingMessage, ServerResponse } from 'http';

const sendJsonMock = vi.fn();
const parseJsonBodyMock = vi.fn();
const isSafePathMock = vi.fn();

vi.mock('@electron/api/route-utils', () => ({
  sendJson: (...args: unknown[]) => sendJsonMock(...args),
  parseJsonBody: (...args: unknown[]) => parseJsonBodyMock(...args),
}));

vi.mock('@electron/utils/shell-security', () => ({
  isSafePath: (path: string) => isSafePathMock(path),
}));

vi.mock('electron', () => ({
  dialog: {
    showSaveDialog: vi.fn().mockResolvedValue({ canceled: true }),
  },
  nativeImage: {
    createFromPath: vi.fn().mockReturnValue({ isEmpty: () => true }),
  },
}));

describe('files-routes-security', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe('/api/files/stage-paths', () => {
    it('returns 400 if filePaths is missing or not an array', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({ filePaths: 'not-an-array' });
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/stage-paths'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        400,
        expect.objectContaining({ error: expect.stringContaining('filePaths must be an array') }),
      );
    });

    it('returns 403 Forbidden if any path fails safe-path validation', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({ filePaths: ['/safe/path', '/unsafe/path'] });
      isSafePathMock.mockImplementation((path: string) => path === '/safe/path');
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/stage-paths'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(isSafePathMock).toHaveBeenCalledWith('/safe/path');
      expect(isSafePathMock).toHaveBeenCalledWith('/unsafe/path');
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        403,
        { success: false, error: 'Forbidden' },
      );
    });
  });

  describe('/api/files/thumbnails', () => {
    it('returns 400 if paths is missing or not an array', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({ paths: 'not-an-array' });
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/thumbnails'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        400,
        expect.objectContaining({ error: expect.stringContaining('paths must be an array') }),
      );
    });

    it('returns 403 Forbidden if any path fails safe-path validation', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({
        paths: [
          { filePath: '/safe/path', mimeType: 'image/png' },
          { filePath: '/unsafe/path', mimeType: 'image/png' },
        ],
      });
      isSafePathMock.mockImplementation((path: string) => path === '/safe/path');
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/thumbnails'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(isSafePathMock).toHaveBeenCalledWith('/safe/path');
      expect(isSafePathMock).toHaveBeenCalledWith('/unsafe/path');
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        403,
        { success: false, error: 'Forbidden' },
      );
    });
  });

  describe('/api/files/save-image', () => {
    it('returns 403 Forbidden if filePath is provided and fails safe-path validation', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({
        filePath: '/unsafe/path',
        defaultFileName: 'image.png',
      });
      isSafePathMock.mockReturnValueOnce(false);
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/save-image'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(isSafePathMock).toHaveBeenCalledWith('/unsafe/path');
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        403,
        { success: false, error: 'Forbidden' },
      );
    });

    it('does not return 403 Forbidden if filePath passes safe-path validation', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({
        filePath: '/safe/path',
        defaultFileName: 'image.png',
      });
      isSafePathMock.mockReturnValueOnce(true);
      const { handleFileRoutes } = await import('@electron/api/routes/files');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/save-image'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(isSafePathMock).toHaveBeenCalledWith('/safe/path');
      expect(sendJsonMock).not.toHaveBeenCalledWith(
        expect.anything(),
        403,
        expect.anything(),
      );
    });
  });
});
