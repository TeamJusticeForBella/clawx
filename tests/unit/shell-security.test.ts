import { describe, it, expect, vi, beforeEach } from 'vitest';
import { safeOpenExternal, safeShowItemInFolder, safeOpenPath } from '../../electron/utils/shell-security';
import { shell } from 'electron';
import path from 'node:path';

vi.mock('electron', () => ({
  shell: {
    openExternal: vi.fn(),
    showItemInFolder: vi.fn(),
    openPath: vi.fn(),
  },
  app: {
    getPath: vi.fn((name) => {
      if (name === 'userData') return '/user/data';
      if (name === 'logs') return '/user/logs';
      if (name === 'temp') return '/temp';
      return '/unknown';
    }),
  },
}));

vi.mock('node:os', async (importOriginal) => {
  const actual = (await importOriginal()) as any;
  return {
    ...actual,
    default: {
      ...actual.default,
      homedir: vi.fn(() => '/home/user'),
    },
    homedir: vi.fn(() => '/home/user'),
  };
});

describe('shell-security', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('safeOpenExternal', () => {
    it('allows http: and https: protocols', async () => {
      await safeOpenExternal('http://example.com');
      expect(shell.openExternal).toHaveBeenCalledWith('http://example.com');

      await safeOpenExternal('https://example.com');
      expect(shell.openExternal).toHaveBeenCalledWith('https://example.com');
    });

    it('rejects other protocols', async () => {
      await expect(safeOpenExternal('file:///etc/passwd')).rejects.toThrow();
      await expect(safeOpenExternal('javascript:alert(1)')).rejects.toThrow();
      expect(shell.openExternal).not.toHaveBeenCalled();
    });
  });

  describe('safeShowItemInFolder', () => {
    it('allows paths within allowed directories', () => {
      const allowedPath = path.join('/home/user/.openclaw', 'config.json');
      safeShowItemInFolder(allowedPath);
      expect(shell.showItemInFolder).toHaveBeenCalledWith(allowedPath);
    });

    it('rejects paths outside allowed directories', () => {
      const insecurePath = '/etc/passwd';
      expect(() => safeShowItemInFolder(insecurePath)).toThrow();
      expect(shell.showItemInFolder).not.toHaveBeenCalled();
    });

    it('prevents partial path match vulnerabilities', () => {
      const maliciousPath = '/home/user/.openclaw-extra/secret.txt';
      expect(() => safeShowItemInFolder(maliciousPath)).toThrow();
      expect(shell.showItemInFolder).not.toHaveBeenCalled();
    });
  });

  describe('safeOpenPath', () => {
    it('allows paths within allowed directories', async () => {
      const allowedPath = path.join('/user/data', 'settings.json');
      vi.mocked(shell.openPath).mockResolvedValue('');
      await safeOpenPath(allowedPath);
      expect(shell.openPath).toHaveBeenCalledWith(allowedPath);
    });

    it('rejects paths outside allowed directories', async () => {
      const insecurePath = '/usr/bin/bash';
      await expect(safeOpenPath(insecurePath)).rejects.toThrow();
      expect(shell.openPath).not.toHaveBeenCalled();
    });
  });
});
