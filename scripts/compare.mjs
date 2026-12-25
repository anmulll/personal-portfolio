// Before/after viewer: `pnpm compare`, then open http://localhost:4170
//   before = the version that was live when the redesign started (BASELINE), built once
//   after  = the working copy, served by Vite with hot reload
// Local tool only: nothing here is imported by the site or ends up in its build.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { createServer as createHttpServer } from 'node:http';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer, preview } from 'vite';

const BASELINE = 'ecd9999506baa8c0829192f9a7cd7bc150334ab9';
const PORTS = { page: 4170, before: 4171, after: 4172 };

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cache = resolve(root, '.compare', BASELINE);
const dist = resolve(cache, 'dist');
const frameScript = readFileSync(resolve(root, 'scripts/compare-frame.js'), 'utf8');
const inject = (html) => html.replace(/<head[^>]*>/, (tag) => `${tag}<script>${frameScript}</script>`);

if (!existsSync(resolve(dist, 'index.html'))) {
  console.log('Building the "before" version (first run only)...');
  rmSync(cache, { recursive: true, force: true });
  mkdirSync(cache, { recursive: true });
  execFileSync('git', ['archive', '--format=tar', '-o', resolve(cache, 'src.tar'), BASELINE], { cwd: root });
  execFileSync('tar', ['-xf', 'src.tar'], { cwd: cache });
  execFileSync(process.execPath, [resolve(root, 'node_modules/vite/bin/vite.js'), 'build'], {
    cwd: cache,
    stdio: 'inherit'
  });
}

await preview({
  root: cache,
  configFile: false,
  preview: { port: PORTS.before, strictPort: true },
  plugins: [
    {
      name: 'compare-before',
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url.split('?')[0] !== '/') return next();
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(inject(readFileSync(resolve(dist, 'index.html'), 'utf8')));
        });
      }
    }
  ]
});

const after = await createServer({
  root,
  server: { port: PORTS.after, strictPort: true, watch: { ignored: ['**/.compare/**'] } },
  plugins: [{ name: 'compare-after', transformIndexHtml: inject }]
});
await after.listen();

createHttpServer((_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(readFileSync(resolve(root, 'scripts/compare.html')));
}).listen(PORTS.page, 'localhost', () => {
  console.log(`\nBefore/after: http://localhost:${PORTS.page}\n`);
});
