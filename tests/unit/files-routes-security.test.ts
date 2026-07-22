import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { IncomingMessage, ServerResponse } from 'http';
import path from 'path';

// Mock paths module
const mockConfigDir = '/home/user/.openclaw';
const mockLogsDir = '/home/user/Library/Logs/ClawX';
const mockDataDir = '/home/user/Library/Application Support/ClawX';

vi.mock('@electron/utils/paths', () => ({
  getOpenClawConfigDir: () => mockConfigDir,
  getLogsDir: () => mockLogsDir,
  getDataDir: () => mockDataDir,
  isOpenClawPresent: vi.fn(),
  ensureDir: vi.fn(),
}));

const parseJsonBodyMock = vi.fn();
const sendJsonMock = vi.fn();

vi.mock('@electron/api/route-utils', () => ({
  parseJsonBody: (...args: unknown[]) => parseJsonBodyMock(...args),
  sendJson: (...args: unknown[]) => sendJsonMock(...args),
}));

// Mock node:fs/promises at top level to avoid caching issues
const readFileMock = vi.fn();
const accessMock = vi.fn();
const renameMock = vi.fn();
const writeFileMock = vi.fn();
const mkdirMock = vi.fn();
const copyFileMock = vi.fn();
const statMock = vi.fn();

vi.mock('node:fs/promises', () => ({
  default: {
    readFile: (...args: unknown[]) => readFileMock(...args),
    access: (...args: unknown[]) => accessMock(...args),
    rename: (...args: unknown[]) => renameMock(...args),
    writeFile: (...args: unknown[]) => writeFileMock(...args),
    mkdir: (...args: unknown[]) => mkdirMock(...args),
    copyFile: (...args: unknown[]) => copyFileMock(...args),
    stat: (...args: unknown[]) => statMock(...args),
  },
  readFile: (...args: unknown[]) => readFileMock(...args),
  access: (...args: unknown[]) => accessMock(...args),
  rename: (...args: unknown[]) => renameMock(...args),
  writeFile: (...args: unknown[]) => writeFileMock(...args),
  mkdir: (...args: unknown[]) => mkdirMock(...args),
  copyFile: (...args: unknown[]) => copyFileMock(...args),
  stat: (...args: unknown[]) => statMock(...args),
}));

// Mock native modules or node functions inside endpoints if needed
vi.mock('electron', () => ({
  dialog: {
    showSaveDialog: vi.fn(),
  },
  nativeImage: {
    createFromPath: vi.fn(),
  },
}));

describe('Host API security route validation', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe('handleFileRoutes - /api/files/stage-paths', () => {
    it('blocks unsafe paths in stage-paths', async () => {
      const { handleFileRoutes } = await import('@electron/api/routes/files');
      parseJsonBodyMock.mockResolvedValueOnce({
        filePaths: ['/etc/passwd', path.join(mockConfigDir, 'valid.png')],
      });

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
        expect.objectContaining({ error: expect.stringContaining('Access denied: Unsafe path') }),
      );
    });

    it('blocks malformed filePaths parameter', async () => {
      const { handleFileRoutes } = await import('@electron/api/routes/files');
      parseJsonBodyMock.mockResolvedValueOnce({
        filePaths: 'not-an-array',
      });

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
        expect.objectContaining({ error: expect.stringContaining('Invalid filePaths parameter') }),
      );
    });
  });

  describe('handleFileRoutes - /api/files/thumbnails', () => {
    it('blocks unsafe paths in thumbnails', async () => {
      const { handleFileRoutes } = await import('@electron/api/routes/files');
      parseJsonBodyMock.mockResolvedValueOnce({
        paths: [
          { filePath: '/etc/shadow', mimeType: 'image/png' },
        ],
      });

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
        expect.objectContaining({ error: expect.stringContaining('Access denied: Unsafe path') }),
      );
    });

    it('blocks malformed paths parameter', async () => {
      const { handleFileRoutes } = await import('@electron/api/routes/files');
      parseJsonBodyMock.mockResolvedValueOnce({
        paths: null,
      });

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
        expect.objectContaining({ error: expect.stringContaining('Invalid paths parameter') }),
      );
    });
  });

  describe('handleFileRoutes - /api/files/save-image', () => {
    it('blocks unsafe filePath in save-image', async () => {
      const { handleFileRoutes } = await import('@electron/api/routes/files');
      parseJsonBodyMock.mockResolvedValueOnce({
        filePath: '/etc/hosts',
        defaultFileName: 'test.png',
      });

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
        expect.objectContaining({ error: expect.stringContaining('Access denied: Unsafe path') }),
      );
    });
  });

  describe('handleSessionRoutes - /api/sessions/delete', () => {
    it('blocks unsafe resolvedSrcPath in delete', async () => {
      const { handleSessionRoutes } = await import('@electron/api/routes/sessions');
      parseJsonBodyMock.mockResolvedValueOnce({
        sessionKey: 'agent:test-agent:test-session',
      });

      readFileMock.mockResolvedValue(JSON.stringify({
        sessions: [
          { key: 'agent:test-agent:test-session', file: '../../../../../../etc/passwd' }
        ]
      }));

      const handled = await handleSessionRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/sessions/delete'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        403,
        expect.objectContaining({ error: expect.stringContaining('Access denied: Unsafe path') }),
      );
    });
  });

  describe('handleGatewayRoutes - /api/chat/send-with-media', () => {
    it('blocks unsafe filePath in media attachments', async () => {
      const { handleGatewayRoutes } = await import('@electron/api/routes/gateway');
      parseJsonBodyMock.mockResolvedValueOnce({
        sessionKey: 'some-session',
        message: 'hello',
        media: [
          { filePath: '/etc/passwd', mimeType: 'image/png', fileName: 'passwd.png' }
        ],
      });

      const handled = await handleGatewayRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/chat/send-with-media'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        403,
        expect.objectContaining({ error: expect.stringContaining('Access denied: Unsafe path') }),
      );
    });

    it('blocks malformed media parameter', async () => {
      const { handleGatewayRoutes } = await import('@electron/api/routes/gateway');
      parseJsonBodyMock.mockResolvedValueOnce({
        sessionKey: 'some-session',
        message: 'hello',
        media: 'not-an-array',
      });

      const handled = await handleGatewayRoutes(
        { method: 'POST' } as IncomingMessage,
        {} as ServerResponse,
        new URL('http://127.0.0.1:3210/api/chat/send-with-media'),
        {} as never,
      );

      expect(handled).toBe(true);
      expect(sendJsonMock).toHaveBeenCalledWith(
        expect.anything(),
        400,
        expect.objectContaining({ error: expect.stringContaining('Invalid media parameter') }),
      );
    });
  });
});
