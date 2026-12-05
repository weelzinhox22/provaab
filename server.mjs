import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Readable } from 'node:stream';
import { makeTutorApi } from './tutor-api.mjs';

const root = fileURLToPath(new URL('./public/', import.meta.url));
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.md': 'text/markdown', '.pdf': 'application/pdf' };

export async function loadAssets() {
  const paths = (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile() && mime[extname(entry.name)])
    .map(entry => relative(root, join(entry.parentPath, entry.name)).replaceAll('\\', '/')).sort();
  const assets = new Map(await Promise.all(paths.map(async path => ['/' + path, await readFile(join(root, path))])));
  const worker = assets.get('/sw.js');
  const shell = [...assets.keys()].filter(path => path !== '/sw.js');
  const hash = createHash('sha256');
  for (const [path, content] of assets) hash.update(path).update(content);
  const version = hash.digest('hex').slice(0, 12);
  assets.set('/sw.js', Buffer.from(worker.toString().replace('__BUILD_VERSION__', version).replace('/*__APP_SHELL__*/[]', JSON.stringify(shell))));
  return assets;
}

export async function makeServer(options) {
  const assets = await loadAssets();
  const api = makeTutorApi(options);
  const routes = new Map([['/api/status', api.status], ['/api/tutor', api.tutor]]);
  return createServer({ requestTimeout: 30000 }, async (req, res) => {
    const pathname = req.url.split('?')[0];
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'");
    const route = routes.get(pathname);
    if (route) {
      let request;
      try {
        const origin = new URL('http://' + req.headers.host);
        const body = ['GET', 'HEAD'].includes(req.method) ? undefined : Readable.toWeb(req);
        request = new Request(origin.origin + pathname, { method: req.method, headers: req.headers, body, duplex: 'half' });
      } catch {
        res.writeHead(400).end();
        return;
      }
      const response = await route(request);
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
      return;
    }
    const path = pathname === '/' ? '/index.html' : pathname;
    const file = assets.get(path);
    if (!file || !['HEAD', 'GET'].includes(req.method)) {
      return res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' }).end(JSON.stringify({ error: 'Página não encontrada.' }));
    }
    const mimeType = mime[extname(path)];
    res.writeHead(200, { 'Content-Type': mimeType + (/^(image\/png|application\/pdf)$/.test(mimeType) ? '' : '; charset=utf-8'), 'Content-Length': file.length, 'Cache-Control': 'no-cache' });
    res.end(req.method === 'HEAD' ? undefined : file);
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const server = await makeServer();
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT || 4173);
  server.listen(port, host, () => console.log('Estudo Prova ABS em http://' + host + ':' + server.address().port));
}
