import { spawn } from 'node:child_process';
import {
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';

const distDir = resolve(process.cwd(), 'dist');
const configPath = resolve(process.cwd(), 'lighthouserc.json');
const cliEntry = resolve(process.cwd(), 'node_modules/@lhci/cli/src/cli.js');

if (!existsSync(distDir)) {
  console.error('dist не найден; сначала npm run build');
  process.exit(1);
}
if (!existsSync(configPath)) {
  console.error('lighthouserc.json не найден');
  process.exit(1);
}
if (!existsSync(cliEntry)) {
  console.error('@lhci/cli не установлен; выполните npm ci');
  process.exit(1);
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.map': 'application/json; charset=utf-8',
};

function locateChrome() {
  const candidates = [];
  if (process.env.CHROME_PATH) candidates.push(process.env.CHROME_PATH);
  candidates.push(
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/opt/google/chrome/chrome',
    '/snap/bin/chromium',
  );
  const pathDirs = (process.env.PATH ?? '').split(':').filter(Boolean);
  for (const dir of pathDirs) {
    for (const name of [
      'google-chrome',
      'google-chrome-stable',
      'chromium',
      'chromium-browser',
      'chrome',
    ]) {
      candidates.push(join(dir, name));
    }
  }
  const cacheRoot = join(homedir(), '.cache', 'ms-playwright');
  if (existsSync(cacheRoot)) {
    const versions = readdirSync(cacheRoot)
      .filter((name) => name.startsWith('chromium-'))
      .sort()
      .reverse();
    for (const version of versions) {
      candidates.push(join(cacheRoot, version, 'chrome-linux64', 'chrome'));
      candidates.push(join(cacheRoot, version, 'chrome-linux', 'chrome'));
    }
  }
  for (const candidate of candidates) {
    if (candidate && existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

function resolveRequestFile(requestUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(requestUrl, 'http://127.0.0.1').pathname);
  } catch {
    return null;
  }
  if (pathname.includes('\0')) return null;
  let file = resolve(distDir, `.${pathname}`);
  if (!file.startsWith(`${distDir}${sep}`) && file !== distDir) return null;
  if (existsSync(file) && statSync(file).isDirectory()) {
    file = join(file, 'index.html');
  } else if (pathname.endsWith('/')) {
    file = join(file, 'index.html');
  }
  if (!existsSync(file) || !statSync(file).isFile()) return null;
  return file;
}

const server = createServer((request, response) => {
  const file = resolveRequestFile(request.url ?? '/');
  if (!file) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }
  response.writeHead(200, {
    'Content-Type': MIME_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  createReadStream(file).pipe(response);
});

await new Promise((resolveListen, rejectListen) => {
  server.once('error', rejectListen);
  server.listen(0, '127.0.0.1', resolveListen);
});
const address = server.address();
const port = typeof address === 'object' && address ? address.port : 0;
const baseUrl = `http://127.0.0.1:${port}`;

const baseConfig = JSON.parse(readFileSync(configPath, 'utf8'));
const collect = baseConfig.ci?.collect ?? {};
const urls = (collect.url ?? []).map((url) => new URL(url, baseUrl).toString());
if (urls.length === 0) {
  server.close();
  console.error('В lighthouserc.json не заданы URL для аудита');
  process.exit(1);
}
const runtimeCollect = { ...collect, url: urls };
delete runtimeCollect.staticDistDir;
const runtimeConfig = {
  ci: {
    ...baseConfig.ci,
    collect: runtimeCollect,
  },
};
const artifactsDir = resolve(process.cwd(), '.lighthouseci');
mkdirSync(artifactsDir, { recursive: true });
const runtimeConfigPath = join(artifactsDir, 'lighthouserc.runtime.json');
writeFileSync(runtimeConfigPath, `${JSON.stringify(runtimeConfig, null, 2)}\n`, 'utf8');

const chromePath = locateChrome();
if (!chromePath) {
  server.close();
  console.error('Chrome не найден; задайте CHROME_PATH или установите браузер');
  process.exit(1);
}

const child = spawn(process.execPath, [cliEntry, 'autorun', `--config=${runtimeConfigPath}`], {
  stdio: 'inherit',
  env: { ...process.env, CHROME_PATH: chromePath },
});

let exitCode = 1;
const stopChild = () => {
  if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM');
};
process.on('SIGINT', () => {
  stopChild();
  server.close();
  process.exit(130);
});
process.on('SIGTERM', () => {
  stopChild();
  server.close();
  process.exit(143);
});

await new Promise((resolveExit) => {
  child.once('error', () => resolveExit(1));
  child.once('exit', (code, signal) => resolveExit(code ?? (signal ? 1 : 0)));
}).then((code) => {
  exitCode = code;
});

server.close();
process.exit(exitCode);
