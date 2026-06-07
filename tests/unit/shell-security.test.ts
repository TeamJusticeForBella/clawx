import { describe, it, expect, vi } from 'vitest';
import { validateExternalUrl, validateShellPath } from '../../electron/utils/shell-security';

// Mock the paths utility to provide predictable values
vi.mock('../../electron/utils/paths', () => ({
  getOpenClawConfigDir: () => '/mock/openclaw',
  getLogsDir: () => '/mock/logs',
  OUTBOUND_DIR: '/mock/outbound',
  getDataDir: () => '/mock/data',
  getOpenClawDir: () => '/mock/package',
}));

describe('Shell Security Validation', () => {
  describe('validateExternalUrl', () => {
    it('should allow https urls', () => {
      expect(validateExternalUrl('https://example.com')).toBe(true);
      expect(validateExternalUrl('https://clawx.ai/test?query=1')).toBe(true);
    });

    it('should allow http urls', () => {
      expect(validateExternalUrl('http://localhost:3000')).toBe(true);
      expect(validateExternalUrl('http://127.0.0.1:18789')).toBe(true);
    });

    it('should block file urls', () => {
      expect(validateExternalUrl('file:///etc/passwd')).toBe(false);
      expect(validateExternalUrl('file://C:/Windows/win.ini')).toBe(false);
    });

    it('should block javascript urls', () => {
      expect(validateExternalUrl('javascript:alert(1)')).toBe(false);
    });

    it('should block data urls', () => {
      expect(validateExternalUrl('data:text/html,<html></html>')).toBe(false);
    });

    it('should return false for invalid urls', () => {
      expect(validateExternalUrl('not-a-url')).toBe(false);
      expect(validateExternalUrl('')).toBe(false);
    });
  });

  describe('validateShellPath', () => {
    it('should allow paths within OpenClaw config dir', () => {
      expect(validateShellPath('/mock/openclaw/config.json')).toBe(true);
      expect(validateShellPath('/mock/openclaw/agents/main/history.jsonl')).toBe(true);
    });

    it('should allow paths within logs dir', () => {
      expect(validateShellPath('/mock/logs/clawx-2023-01-01.log')).toBe(true);
    });

    it('should allow paths within outbound media dir', () => {
      expect(validateShellPath('/mock/outbound/image.png')).toBe(true);
    });

    it('should allow paths within data dir', () => {
      expect(validateShellPath('/mock/data/settings.json')).toBe(true);
    });

    it('should allow paths within package dir', () => {
      expect(validateShellPath('/mock/package/openclaw.mjs')).toBe(true);
    });

    it('should allow the root directories themselves', () => {
      expect(validateShellPath('/mock/openclaw')).toBe(true);
      expect(validateShellPath('/mock/logs')).toBe(true);
    });

    it('should block paths outside allowed directories', () => {
      expect(validateShellPath('/etc/passwd')).toBe(false);
      expect(validateShellPath('/tmp/malicious.sh')).toBe(false);
      expect(validateShellPath('/mock/other/file.txt')).toBe(false);
    });

    it('should block directory traversal attempts', () => {
      expect(validateShellPath('/mock/openclaw/../other/file.txt')).toBe(false);
      expect(validateShellPath('/mock/outbound/../../etc/passwd')).toBe(false);
    });

    it('should block partial string matches that are not true subdirectories', () => {
      // If allowed root is /mock/data, it should not allow /mock/data-secret/file.txt
      expect(validateShellPath('/mock/data-secret/file.txt')).toBe(false);
    });

    it('should return false for empty path', () => {
      expect(validateShellPath('')).toBe(false);
    });
  });
});
