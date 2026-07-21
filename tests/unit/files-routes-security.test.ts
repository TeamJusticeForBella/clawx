import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { IncomingMessage, ServerResponse } from 'http';
import { handleFileRoutes } from '../../electron/api/routes/files';
import { handleSessionRoutes } from '../../electron/api/routes/sessions';

const sendJsonMock = vi.fn();
const parseJsonBodyMock = vi.fn();
const isSafePathMock = vi.fn();
const readFileMock = vi.fn();

vi.mock('../../electron/api/route-utils', () => ({
  parseJsonBody: (...args: unknown[]) => parseJsonBodyMock(...args),
  sendJson: (...args: unknown[]) => sendJsonMock(...args),
}));

vi.mock('../../electron/utils/shell-security', () => ({
  isSafePath: (p: string) => isSafePathMock(p),
}));

vi.mock('../../electron/utils/paths', () => ({
  getOpenClawConfigDir: () => '/home/user/.openclaw',
}));

vi.mock('node:fs/promises', () => ({
  readFile: (...args: unknown[]) => readFileMock(...args),
  access: vi.fn(),
  rename: vi.fn(),
  writeFile: vi.fn(),
  mkdir: vi.fn(),
}));

vi.mock('electron', () => ({
  dialog: {
    showSaveDialog: vi.fn(),
  },
  nativeImage: {
    createFromPath: vi.fn(),
  },
}));

describe('routes security', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe('/api/files/stage-paths', () => {
    it('returns 400 if body is missing or filePaths is not an array', async () => {
      parseJsonBodyMock.mockResolvedValueOnce(null);
      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/stage-paths'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(expect.anything(), 400, {
        success: false,
        error: 'Invalid payload: filePaths must be an array',
      });
    });

    it('returns 403 if any of the filePaths is unsafe', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({ filePaths: ['/safe/path', '/unsafe/path'] });
      isSafePathMock.mockImplementation((p) => p === '/safe/path');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/stage-paths'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(expect.anything(), 403, {
        success: false,
        error: 'Forbidden: One or more paths are outside allowed directories',
      });
    });
  });

  describe('/api/files/thumbnails', () => {
    it('returns 400 if paths is not an array', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({ paths: 'not-an-array' });
      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/thumbnails'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(expect.anything(), 400, {
        success: false,
        error: 'Invalid payload: paths must be an array',
      });
    });

    it('returns 403 if any thumbnail path is unsafe', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({
        paths: [{ filePath: '/safe/img.png' }, { filePath: '/unsafe/secret.png' }],
      });
      isSafePathMock.mockImplementation((p) => p === '/safe/img.png');

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/thumbnails'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(expect.anything(), 403, {
        success: false,
        error: 'Forbidden: One or more paths are outside allowed directories',
      });
    });
  });

  describe('/api/files/save-image', () => {
    it('returns 403 if the provided filePath is unsafe', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({
        filePath: '/unsafe/hacker.png',
        defaultFileName: 'image.png',
      });
      isSafePathMock.mockReturnValue(false);

      const handled = await handleFileRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/files/save-image'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(expect.anything(), 403, {
        success: false,
        error: 'Forbidden: Path is outside allowed directories',
      });
    });
  });

  describe('/api/sessions/delete', () => {
    it('returns 403 if resolvedSrcPath is unsafe', async () => {
      parseJsonBodyMock.mockResolvedValueOnce({ sessionKey: 'agent:my-agent:session-123' });
      // Mock session store JSON to resolve to an unsafe path
      const mockSessionData = {
        'agent:my-agent:session-123': {
          id: 'session-123',
          file: '/unsafe/session.jsonl',
        },
      };
      readFileMock.mockResolvedValueOnce(JSON.stringify(mockSessionData));
      isSafePathMock.mockReturnValue(false); // Unsafe path!

      const handled = await handleSessionRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/sessions/delete'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(expect.anything(), 403, {
        success: false,
        error: 'Forbidden: Session path is outside allowed directories',
      });
    });
  });
});
