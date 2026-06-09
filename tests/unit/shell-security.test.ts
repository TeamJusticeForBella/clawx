import { describe, it, expect, vi, beforeEach } from 'vitest';
import { safeOpenExternal, safeShowItemInFolder, safeOpenPath } from '../../electron/utils/shell-security';
import { shell } from 'electron';

vi.mock('electron', () => ({
  shell: {
    openExternal: vi.fn().mockResolvedValue(undefined),
    showItemInFolder: vi.fn(),
    openPath: vi.fn().mockResolvedValue(''),
  },
  app: {
    getPath: vi.fn((name) => {
      if (name === 'home') return '/home/user';
      if (name === 'userData') return '/home/user/.config/clawx';
      if (name === 'temp') return '/tmp';
      return '/unknown';
    }),
    getAppPath: vi.fn(() => '/opt/clawx'),
  },
}));

vi.mock('../../electron/utils/paths', () => ({
  getOpenClawConfigDir: vi.fn(() => '/home/user/.openclaw'),
}));

vi.mock('../../electron/utils/logger', () => ({
  logger: {
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

describe('shell-security', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('safeOpenExternal', () => {
    it('should allow http and https protocols', async () => {
      await safeOpenExternal('http://example.com');
      expect(shell.openExternal).toHaveBeenCalledWith('http://example.com');

      await safeOpenExternal('https://example.com/path?query=1');
      expect(shell.openExternal).toHaveBeenCalledWith('https://example.com/path?query=1');
    });

    it('should block unsafe protocols', async () => {
      await expect(safeOpenExternal('file:///etc/passwd')).rejects.toThrow('Unsafe protocol: file:');
      await expect(safeOpenExternal('javascript:alert(1)')).rejects.toThrow('Unsafe protocol: javascript:');
      await expect(safeOpenExternal('data:text/html,<html>')).rejects.toThrow('Unsafe protocol: data:');
      expect(shell.openExternal).not.toHaveBeenCalled();
    });
  });

  describe('safeShowItemInFolder', () => {
    it('should allow paths in home directory', () => {
      safeShowItemInFolder('/home/user/document.txt');
      expect(shell.showItemInFolder).toHaveBeenCalledWith('/home/user/document.txt');
    });

    it('should allow paths in app data directory', () => {
      safeShowItemInFolder('/home/user/.config/clawx/settings.json');
      expect(shell.showItemInFolder).toHaveBeenCalledWith('/home/user/.config/clawx/settings.json');
    });

    it('should allow paths in OpenClaw config directory', () => {
      safeShowItemInFolder('/home/user/.openclaw/config.json');
      expect(shell.showItemInFolder).toHaveBeenCalledWith('/home/user/.openclaw/config.json');
    });

    it('should block paths outside allowed directories', () => {
      expect(() => safeShowItemInFolder('/etc/passwd')).toThrow('Unauthorized path: /etc/passwd');
      expect(() => safeShowItemInFolder('/var/log/syslog')).toThrow('Unauthorized path: /var/log/syslog');
      expect(shell.showItemInFolder).not.toHaveBeenCalled();
    });

    it('should block relative paths', () => {
      expect(() => safeShowItemInFolder('relative/path')).toThrow('Unauthorized path: relative/path');
      expect(shell.showItemInFolder).not.toHaveBeenCalled();
    });
  });

  describe('safeOpenPath', () => {
    it('should allow paths in temp directory', async () => {
      await safeOpenPath('/tmp/test.log');
      expect(shell.openPath).toHaveBeenCalledWith('/tmp/test.log');
    });

    it('should block unauthorized paths', async () => {
      await expect(safeOpenPath('/bin/sh')).rejects.toThrow('Unauthorized path: /bin/sh');
      expect(shell.openPath).not.toHaveBeenCalled();
    });
  });
});
