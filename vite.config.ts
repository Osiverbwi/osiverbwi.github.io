import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const ALLOWED_IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg']);
const MAX_BODY_BYTES = 30 * 1024 * 1024; // 30 MB limit for local uploads

function readRequestBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let tooLarge = false;

    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        tooLarge = true;
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (tooLarge) {
        reject(new Error('Ukuran gambar terlalu besar (maksimal sekitar 20 MB).'));
        return;
      }
      resolve(Buffer.concat(chunks).toString('utf8'));
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

/**
 * Plugin khusus development lokal (`npm run dev`).
 * Tidak ikut terbawa ke build produksi (`dist/`) di GitHub Pages.
 */
function localStudioPlugin(): Plugin {
  return {
    name: 'halimik-local-studio',
    apply: 'serve',
    configureServer(server) {
      const rootDir = server.config.root;
      const contentFile = path.resolve(rootDir, 'src/data/portfolio-content.json');
      const assetsDir = path.resolve(rootDir, 'public/assets');

      server.middlewares.use('/__local-studio/save-content', async (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }
        try {
          const raw = await readRequestBody(req);
          const parsed = JSON.parse(raw) as Record<string, unknown>;
          if (
            !parsed ||
            typeof parsed !== 'object' ||
            !parsed.profile ||
            !Array.isArray(parsed.expertise) ||
            !Array.isArray(parsed.projects)
          ) {
            sendJson(res, 400, { error: 'Struktur data portofolio tidak valid.' });
            return;
          }

          fs.mkdirSync(path.dirname(contentFile), { recursive: true });
          fs.writeFileSync(contentFile, `${JSON.stringify(parsed, null, 2)}\n`, 'utf8');
          sendJson(res, 200, { ok: true, path: 'src/data/portfolio-content.json' });
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Gagal menyimpan data.';
          sendJson(res, 500, { error: message });
        }
      });

      server.middlewares.use('/__local-studio/upload-asset', async (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }
        try {
          const raw = await readRequestBody(req);
          const { fileName, dataUrl } = JSON.parse(raw) as {
            fileName?: string;
            dataUrl?: string;
          };

          if (!fileName || !dataUrl) {
            sendJson(res, 400, { error: 'Nama file dan isi gambar wajib diisi.' });
            return;
          }

          const baseName = path.basename(fileName).replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
          const ext = path.extname(baseName);
          if (!ALLOWED_IMAGE_EXTS.has(ext)) {
            sendJson(res, 400, {
              error: 'Format gambar harus PNG, JPG, JPEG, WebP, atau SVG.',
            });
            return;
          }

          const match = dataUrl.match(/^data:image\/[a-zA-Z0-9.+-]+;base64,(.+)$/);
          if (!match) {
            sendJson(res, 400, { error: 'Format base64 gambar tidak valid.' });
            return;
          }

          fs.mkdirSync(assetsDir, { recursive: true });
          const targetPath = path.resolve(assetsDir, baseName);
          if (!targetPath.startsWith(assetsDir)) {
            sendJson(res, 400, { error: 'Lokasi file tidak diizinkan.' });
            return;
          }

          const buffer = Buffer.from(match[1], 'base64');
          fs.writeFileSync(targetPath, buffer);
          sendJson(res, 200, {
            ok: true,
            publicPath: `/assets/${baseName}`,
            fileName: baseName,
          });
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Gagal mengunggah gambar.';
          sendJson(res, 500, { error: message });
        }
      });
    },
  };
}

// Menggunakan base '/' untuk user site GitHub Pages: https://osiverbwi.github.io/
export default defineConfig({
  plugins: [react(), localStudioPlugin()],
  base: '/',
});
