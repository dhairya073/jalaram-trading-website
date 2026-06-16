// Tiny static file server for the Astro dist/ output.
// Serves index.html for any directory request (SPA-style fallback).
// Listens on 0.0.0.0:4321.

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve(process.cwd(), 'dist');
const PORT = Number(process.env.PORT || 4321);
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.mjs':  'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.webp': 'image/webp',
  '.ico':  'image/x-icon',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
  '.txt':  'text/plain; charset=utf-8',
  '.xml':  'application/xml; charset=utf-8',
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/' || pathname === '') pathname = '/index.html';

    // strip leading slash, resolve inside ROOT, prevent escape
    const rel = pathname.replace(/^\/+/, '');
    let filePath = normalize(join(ROOT, rel));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403); res.end('Forbidden'); return;
    }

    let s;
    try { s = await stat(filePath); } catch { /* fallthrough */ }

    // If path is a directory or doesn't have an extension, try index.html
    if (!s || s.isDirectory()) {
      filePath = join(filePath, 'index.html');
      try { s = await stat(filePath); } catch { /* fallthrough */ }
    }

    // Clean URLs: /about -> /about/index.html, /about/ -> /about/index.html
    if (!s && !extname(pathname)) {
      const candidate = join(ROOT, rel, 'index.html');
      try { s = await stat(candidate); filePath = candidate; } catch { /* fallthrough */ }
    }

    if (!s || !s.isFile()) {
      // 404 fallback to root index for client-side friendliness
      const fallback = join(ROOT, '404.html');
      try {
        const body = await readFile(fallback);
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(body);
      } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found');
      }
      return;
    }

    const ext = extname(filePath).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const body = await readFile(filePath);
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': body.length,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    });
    res.end(body);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`500 Server Error: ${err && err.message ? err.message : err}`);
  }
});

server.listen(PORT, HOST, () => {
  // eslint-disable-next-line no-console
  console.log(`Jalaram Trading site serving on http://${HOST}:${PORT} (root: ${ROOT})`);
});
