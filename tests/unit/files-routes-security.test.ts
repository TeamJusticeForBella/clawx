import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { IncomingMessage, ServerResponse } from 'http';

const isSafePathMock = vi.fn();
const sendJsonMock = vi.fn();
const parseJsonBodyMock = vi.fn();

vi.mock('../../electron/utils/shell-security', () => ({
  isSafePath: (path: string) => isSafePathMock(path),
}));

vi.mock('../../electron/api/route-utils', () => ({
  sendJson: (...args: unknown[]) => sendJsonMock(...args),
  parseJsonBody: (...args: unknown[]) => parseJsonBodyMock(...args),
}));

describe('files routes security', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('rejects stage-paths if filePaths parameter is not an array', async () => {
    parseJsonBodyMock.mockResolvedValueOnce({ filePaths: 'not-an-array' });
    const { handleFileRoutes } = await import('../../electron/api/routes/files');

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
      { success: false, error: 'Invalid input: filePaths must be an array' },
    );
  });

  it('rejects stage-paths if any path is unsafe', async () => {
    parseJsonBodyMock.mockResolvedValueOnce({ filePaths: ['/safe/path.png', '/unsafe/path.png'] });
    isSafePathMock.mockImplementation((p: string) => p.startsWith('/safe'));
    const { handleFileRoutes } = await import('../../electron/api/routes/files');

    const handled = await handleFileRoutes(
      { method: 'POST' } as IncomingMessage,
      {} as ServerResponse,
      new URL('http://127.0.0.1:3210/api/files/stage-paths'),
      {} as never,
    );

    expect(handled).toBe(true);
    expect(sendJsonMock).toHaveBeenCalledWith(
      expect.anything(),
      403,
      { success: false, error: 'Forbidden: Path is outside of allowed directories' },
    );
  });

  it('rejects thumbnails if paths parameter is not an array', async () => {
    parseJsonBodyMock.mockResolvedValueOnce({ paths: 'not-an-array' });
    const { handleFileRoutes } = await import('../../electron/api/routes/files');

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
      { success: false, error: 'Invalid input: paths must be an array' },
    );
  });

  it('rejects thumbnails if any path in paths array is unsafe', async () => {
    parseJsonBodyMock.mockResolvedValueOnce({
      paths: [
        { filePath: '/safe/path.png', mimeType: 'image/png' },
        { filePath: '/unsafe/path.png', mimeType: 'image/png' },
      ],
    });
    isSafePathMock.mockImplementation((p: string) => p.startsWith('/safe'));
    const { handleFileRoutes } = await import('../../electron/api/routes/files');

    const handled = await handleFileRoutes(
      { method: 'POST' } as IncomingMessage,
      {} as ServerResponse,
      new URL('http://127.0.0.1:3210/api/files/thumbnails'),
      {} as never,
    );

    expect(handled).toBe(true);
    expect(sendJsonMock).toHaveBeenCalledWith(
      expect.anything(),
      403,
      { success: false, error: 'Forbidden: Path is outside of allowed directories' },
    );
  });

  it('rejects save-image if provided filePath is unsafe', async () => {
    parseJsonBodyMock.mockResolvedValueOnce({
      filePath: '/unsafe/path.png',
      defaultFileName: 'image.png',
    });
    isSafePathMock.mockReturnValue(false);
    const { handleFileRoutes } = await import('../../electron/api/routes/files');

    const handled = await handleFileRoutes(
      { method: 'POST' } as IncomingMessage,
      {} as ServerResponse,
      new URL('http://127.0.0.1:3210/api/files/save-image'),
      {} as never,
    );

    expect(handled).toBe(true);
    expect(sendJsonMock).toHaveBeenCalledWith(
      expect.anything(),
      403,
      { success: false, error: 'Forbidden: Path is outside of allowed directories' },
    );
  });
});
