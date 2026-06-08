import { describe, it, expect, vi, beforeEach } from 'vitest';
import { validateExternalUrl, isPathSafe } from '../../electron/utils/shell-security';
import { app } from 'electron';
import * as paths from '../../electron/utils/paths';

vi.mock('electron', () => ({
  app: {
    getPath: vi.fn(),
  },
  shell: {
    openExternal: vi.fn(),
    showItemInFolder: vi.fn(),
    openPath: vi.fn(),
  },
}));

vi.mock('../../electron/utils/paths', () => ({
  getOpenClawConfigDir: vi.fn(),
  getDataDir: vi.fn(),
  getResourcesDir: vi.fn(),
  getOpenClawDir: vi.fn(),
}));

describe('shell-security', () => {
  describe('validateExternalUrl', () => {
    it('allows http: protocol', () => {
      expect(validateExternalUrl('http://example.com')).toBe(true);
    });

    it('allows https: protocol', () => {
      expect(validateExternalUrl('https://example.com')).toBe(true);
    });

    it('denies file: protocol', () => {
      expect(validateExternalUrl('file:///etc/passwd')).toBe(false);
    });

    it('denies shell: protocol', () => {
      expect(validateExternalUrl('shell:config')).toBe(false);
    });

    it('denies javascript: protocol', () => {
      expect(validateExternalUrl('javascript:alert(1)')).toBe(false);
    });

    it('denies invalid URLs', () => {
      expect(validateExternalUrl('not-a-url')).toBe(false);
    });
  });

  describe('isPathSafe', () => {
    beforeEach(() => {
      vi.mocked(paths.getOpenClawConfigDir).mockReturnValue('/home/user/.openclaw');
      vi.mocked(paths.getDataDir).mockReturnValue('/home/user/AppData/ClawX');
      vi.mocked(paths.getResourcesDir).mockReturnValue('/app/resources');
      vi.mocked(paths.getOpenClawDir).mockReturnValue('/app/resources/openclaw');
      vi.mocked(app.getPath).mockReturnValue('/tmp');
    });

    it('allows paths in OpenClaw config directory', () => {
      expect(isPathSafe('/home/user/.openclaw/config.json')).toBe(true);
    });

    it('allows paths in userData directory', () => {
      expect(isPathSafe('/home/user/AppData/ClawX/logs/app.log')).toBe(true);
    });

    it('allows paths in temp directory', () => {
      expect(isPathSafe('/tmp/some-file.txt')).toBe(true);
    });

    it('allows paths in resources directory', () => {
      expect(isPathSafe('/app/resources/icons/icon.png')).toBe(true);
    });

    it('denies paths outside allowed directories', () => {
      expect(isPathSafe('/etc/passwd')).toBe(false);
      expect(isPathSafe('/home/user/sensitive.txt')).toBe(false);
    });

    it('denies path traversal attempts', () => {
      expect(isPathSafe('/home/user/.openclaw/../../../etc/passwd')).toBe(false);
    });
  });
});
