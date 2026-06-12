import { describe, it, expect, vi, beforeEach } from 'vitest';
import path from 'path';
import { isSafeUrl, isSafePath } from '../../electron/utils/shell-security';
import * as paths from '../../electron/utils/paths';

vi.mock('../../electron/utils/paths', () => ({
  getOpenClawConfigDir: vi.fn(),
  getLogsDir: vi.fn(),
  getDataDir: vi.fn(),
}));

vi.mock('../../electron/utils/logger', () => ({
  logger: {
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

vi.mock('electron', () => ({
  shell: {
    openExternal: vi.fn(),
    showItemInFolder: vi.fn(),
    openPath: vi.fn(),
  },
}));

describe('shell-security', () => {
  describe('isSafeUrl', () => {
    it('should return true for https URLs', () => {
      expect(isSafeUrl('https://example.com')).toBe(true);
      expect(isSafeUrl('https://google.com/search?q=test')).toBe(true);
    });

    it('should return true for http URLs', () => {
      expect(isSafeUrl('http://localhost:3000')).toBe(true);
    });

    it('should return false for file URLs', () => {
      expect(isSafeUrl('file:///etc/passwd')).toBe(false);
    });

    it('should return false for javascript URLs', () => {
      expect(isSafeUrl('javascript:alert(1)')).toBe(false);
    });

    it('should return false for invalid URLs', () => {
      expect(isSafeUrl('not-a-url')).toBe(false);
    });
  });

  describe('isSafePath', () => {
    const mockConfigDir = '/home/user/.openclaw';
    const mockLogsDir = '/home/user/Library/Logs/ClawX';
    const mockDataDir = '/home/user/Library/Application Support/ClawX';

    beforeEach(() => {
      vi.mocked(paths.getOpenClawConfigDir).mockReturnValue(mockConfigDir);
      vi.mocked(paths.getLogsDir).mockReturnValue(mockLogsDir);
      vi.mocked(paths.getDataDir).mockReturnValue(mockDataDir);
    });

    it('should return true for paths inside allowed directories', () => {
      expect(isSafePath(path.join(mockConfigDir, 'config.json'))).toBe(true);
      expect(isSafePath(path.join(mockLogsDir, 'main.log'))).toBe(true);
      expect(isSafePath(path.join(mockDataDir, 'settings.json'))).toBe(true);
    });

    it('should return true for the allowed directories themselves', () => {
      expect(isSafePath(mockConfigDir)).toBe(true);
    });

    it('should return false for paths outside allowed directories', () => {
      expect(isSafePath('/etc/passwd')).toBe(false);
      expect(isSafePath('/home/user/Documents/secret.txt')).toBe(false);
    });

    it('should return false for partial path matches', () => {
      // If prefix is /home/user/.openclaw, then /home/user/.openclaw-extra should be blocked
      expect(isSafePath(mockConfigDir + '-extra')).toBe(false);
      expect(isSafePath(mockConfigDir + '-extra/file.txt')).toBe(false);
    });

    it('should handle path traversal attempts', () => {
      expect(isSafePath(path.join(mockConfigDir, '../.ssh/id_rsa'))).toBe(false);
    });
  });
});
