import { describe, it, expect, vi, beforeEach } from 'vitest';
import { handleFileRoutes } from '../../electron/api/routes/files';
import * as shellSecurity from '../../electron/utils/shell-security';
import { IncomingMessage, ServerResponse } from 'http';
import { HostApiContext } from '../../electron/api/context';

vi.mock('../../electron/utils/shell-security', () => ({
  isSafePath: vi.fn(),
}));

vi.mock('../../electron/api/route-utils', () => ({
  parseJsonBody: vi.fn(),
  sendJson: vi.fn(),
}));

import { parseJsonBody, sendJson } from '../../electron/api/route-utils';

describe('Host API Files Security', () => {
  let req: Partial<IncomingMessage>;
  let res: Partial<ServerResponse>;
  let ctx: Partial<HostApiContext>;

  beforeEach(() => {
    vi.clearAllMocks();
    res = {
      writeHead: vi.fn(),
      end: vi.fn(),
    };
    ctx = {};
  });

  describe('/api/files/stage-paths', () => {
    it('should block unsafe paths in stage-paths', async () => {
      const unsafePath = '/etc/passwd';
      vi.mocked(parseJsonBody).mockResolvedValue({ filePaths: [unsafePath] });
      vi.mocked(shellSecurity.isSafePath).mockReturnValue(false);

      const url = new URL('http://localhost/api/files/stage-paths');
      req = { method: 'POST' };

      await handleFileRoutes(req as IncomingMessage, res as ServerResponse, url, ctx as HostApiContext);

      // It should NOT call fsP.copyFile (we can't easily mock fsP inside the route without more effort,
      // but we can check if isSafePath was called)
      expect(shellSecurity.isSafePath).toHaveBeenCalledWith(unsafePath);
      // In stage-paths, it just continues the loop, so it returns 200 with an empty list if all are unsafe
      expect(sendJson).toHaveBeenCalledWith(res, 200, []);
    });
  });

  describe('/api/files/thumbnails', () => {
    it('should block unsafe paths in thumbnails', async () => {
      const unsafePath = '/etc/shadow';
      vi.mocked(parseJsonBody).mockResolvedValue({ paths: [{ filePath: unsafePath, mimeType: 'image/png' }] });
      vi.mocked(shellSecurity.isSafePath).mockReturnValue(false);

      const url = new URL('http://localhost/api/files/thumbnails');
      req = { method: 'POST' };

      await handleFileRoutes(req as IncomingMessage, res as ServerResponse, url, ctx as HostApiContext);

      expect(shellSecurity.isSafePath).toHaveBeenCalledWith(unsafePath);
      // results[filePath] = { preview: null, fileSize: 0 };
      expect(sendJson).toHaveBeenCalledWith(res, 200, { [unsafePath]: { preview: null, fileSize: 0 } });
    });
  });

  describe('/api/files/save-image', () => {
    it('should return 403 for unsafe source path in save-image', async () => {
      const unsafePath = '/root/.ssh/id_rsa';
      vi.mocked(parseJsonBody).mockResolvedValue({
        filePath: unsafePath,
        defaultFileName: 'image.png'
      });
      vi.mocked(shellSecurity.isSafePath).mockReturnValue(false);

      // Mock dialog.showSaveDialog to not be canceled
      vi.mock('electron', () => ({
        dialog: {
          showSaveDialog: vi.fn().mockResolvedValue({ canceled: false, filePath: '/tmp/saved.png' }),
        },
        nativeImage: {
          createFromPath: vi.fn(),
        }
      }));

      const url = new URL('http://localhost/api/files/save-image');
      req = { method: 'POST' };

      await handleFileRoutes(req as IncomingMessage, res as ServerResponse, url, ctx as HostApiContext);

      expect(shellSecurity.isSafePath).toHaveBeenCalledWith(unsafePath);
      expect(sendJson).toHaveBeenCalledWith(res, 403, expect.objectContaining({
        error: expect.stringContaining('Forbidden')
      }));
    });
  });
});
