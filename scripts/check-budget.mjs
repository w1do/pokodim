import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const distDir = resolve(process.cwd(), 'dist');

if (!existsSync(distDir)) {
  console.error('dist не найден; сначала npm run build');
  process.exit(1);
}

const SITE_URL = (process.env.SITE_URL?.trim() || 'https://xn--d1aiekgbe.xn--p1ai').replace(
  /\/+$/,
  '',
);
const SITE_HOST = new URL(SITE_URL).host;

const KB = 1024;
const LIMIT_JS = 70 * KB;
const LIMIT_CSS = 50 * KB;
const LIMIT_FIRST_SCREEN = 500 * KB;
const LIMIT_WOFF2 = 2;
const REQUIRED_ROUTES = [
  '/',
  '/courses/',
  '/pricing/',
  '/faq/',
  '/about/',
  '/mentors/',
  '/contacts/',
  '/404/',
];
const COURSE_ROUTE_PATTERN = /^\/courses\/([^/]+)\/$/;

const failures = [];

function fail(scope, message) {
  failures.push({ scope, message });
}

function gzipSize(buffer) {
  return gzipSync(buffer).length;
}

function fileGzipSize(file) {
  return gzipSize(readFileSync(file));
}

function toKb(bytes) {
  return bytes / KB;
}

function formatKb(bytes) {
  return toKb(bytes).toFixed(1);
}

function parseAttrString(text) {
  const attrs = {};
  const pattern = /([^\s=/"'>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    attrs[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? '';
  }
  return attrs;
}

function parseTag(raw) {
  const inner = raw.replace(/^<\s*\/?\s*[^\s/>]+/, '').replace(/\/?\s*>$/, '');
  return parseAttrString(inner);
}

function collectTags(html, pattern) {
  return [...html.matchAll(pattern)].map((match) => ({
    raw: match[0],
    attrs: parseTag(match[0]),
  }));
}

function collectHtmlFiles(dir) {
  const result = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...collectHtmlFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) result.push(full);
  }
  return result;
}

function routeForHtmlFile(file) {
  const rel = relative(distDir, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

function fileForRoute(route) {
  if (route === '/404/') return join(distDir, '404.html');
  const clean = route.startsWith('/') ? route.slice(1) : route;
  return route.endsWith('/') ? join(distDir, clean, 'index.html') : join(distDir, clean);
}

function resolveUrlToFile(url, scope) {
  const cleanUrl = url.split(/[?#]/)[0];
  if (/^[a-z][a-z\d+.-]*:\/\//i.test(cleanUrl) || cleanUrl.startsWith('//')) return null;
  if (cleanUrl.startsWith('data:')) return null;
  const relativePath = cleanUrl.startsWith('/') ? cleanUrl.slice(1) : cleanUrl;
  const file = resolve(distDir, relativePath);
  if (!file.startsWith(`${distDir}${sep}`) || !existsSync(file) || !statSync(file).isFile()) {
    fail(scope, `локальный ресурс не найден в dist: ${url}`);
    return null;
  }
  return file;
}

function normalizeLocalUrl(url) {
  const cleanUrl = url.split(/[?#]/)[0];
  if (cleanUrl.startsWith('/')) return cleanUrl;
  return `/${cleanUrl}`;
}

function extractJsImports(code) {
  const imports = new Set();
  const pattern =
    /(?:import|export)\s*(?:[^"'()]*?\bfrom\s*)?["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;
  let match;
  while ((match = pattern.exec(code)) !== null) {
    imports.add(match[1] ?? match[2]);
  }
  return [...imports];
}

function resolveJsClosure(rootUrls, scope) {
  const seen = new Set();
  const cssUrls = new Set();
  const queue = rootUrls.map(normalizeLocalUrl);
  while (queue.length > 0) {
    const url = queue.shift();
    if (seen.has(url)) continue;
    const file = resolveUrlToFile(url, scope);
    if (!file) continue;
    seen.add(url);
    if (file.endsWith('.css')) {
      cssUrls.add(url);
      continue;
    }
    if (!file.endsWith('.js') && !file.endsWith('.mjs')) continue;
    const code = readFileSync(file, 'utf8');
    for (const specifier of extractJsImports(code)) {
      if (!specifier.startsWith('.')) continue;
      const base = `https://local.invalid${url}`;
      const resolved = new URL(specifier, base);
      if (resolved.origin !== 'https://local.invalid') continue;
      queue.push(resolved.pathname);
    }
  }
  return { urls: [...seen].filter((url) => !cssUrls.has(url)), cssUrls: [...cssUrls] };
}

function readPage(route) {
  const file = fileForRoute(route);
  if (!existsSync(file)) return null;
  const html = readFileSync(file, 'utf8');
  const head = (html.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i) ?? [])[1] ?? '';
  const links = collectTags(head, /<link\b[^>]*>/gi);
  const stylesheetHrefs = links
    .filter((tag) => (tag.attrs.rel ?? '').toLowerCase().split(/\s+/).includes('stylesheet'))
    .map((tag) => tag.attrs.href ?? '')
    .filter((href) => href.length > 0);
  const modulepreloadHrefs = links
    .filter((tag) => (tag.attrs.rel ?? '').toLowerCase().split(/\s+/).includes('modulepreload'))
    .map((tag) => tag.attrs.href ?? '')
    .filter((href) => href.length > 0);
  const preloadFontHrefs = links
    .filter(
      (tag) =>
        (tag.attrs.rel ?? '').toLowerCase().split(/\s+/).includes('preload') &&
        tag.attrs.as === 'font',
    )
    .map((tag) => tag.attrs.href ?? '')
    .filter((href) => href.length > 0);
  const scripts = collectTags(html, /<script\b[^>]*>[\s\S]*?<\/script\s*>/gi);
  const externalScripts = scripts
    .filter((tag) => Object.hasOwn(tag.attrs, 'src'))
    .map((tag) => tag.attrs.src ?? '')
    .filter((src) => src.length > 0);
  const inlineScripts = scripts
    .filter((tag) => !Object.hasOwn(tag.attrs, 'src'))
    .filter((tag) => (tag.attrs.type ?? '').toLowerCase() !== 'application/ld+json')
    .map((tag) => tag.raw.replace(/^<script\b[^>]*>/i, '').replace(/<\/script\s*>$/i, ''))
    .join('\n');
  const inlineStyles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)]
    .map((match) => match[1])
    .join('\n');
  const islands = collectTags(html, /<astro-island\b[^>]*>/gi)
    .filter((tag) => (tag.attrs.client ?? '').length > 0)
    .map((tag) => ({
      client: (tag.attrs.client ?? '').toLowerCase(),
      componentUrl: tag.attrs['component-url'] ?? '',
      rendererUrl: tag.attrs['renderer-url'] ?? '',
    }));
  const images = collectTags(html, /<img\b[^>]*>/gi).map((tag) => tag.attrs);
  return {
    route,
    file,
    html,
    head,
    stylesheetHrefs,
    modulepreloadHrefs,
    preloadFontHrefs,
    externalScripts,
    inlineScripts,
    inlineStyles,
    islands,
    images,
  };
}

function analyzePage(page) {
  const { route } = page;
  const cssUrls = new Set();
  const cssBufferParts = [];
  const cssFiles = new Map();
  for (const href of page.stylesheetHrefs) {
    if (/^(?:https?:)?\/\//i.test(href)) continue;
    const url = normalizeLocalUrl(href);
    if (cssUrls.has(url)) continue;
    cssUrls.add(url);
    const file = resolveUrlToFile(url, route);
    if (file) cssFiles.set(url, file);
  }
  const fontUrls = new Set();
  for (const [url, file] of cssFiles) {
    const css = readFileSync(file, 'utf8');
    const fontFaceUrls = [...css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map(
      (match) => match[1],
    );
    for (const fontUrl of fontFaceUrls) {
      if (fontUrl.endsWith('.woff2')) fontUrls.add(normalizeLocalUrl(fontUrl));
      if (/^(?:https?:)?\/\//i.test(fontUrl)) {
        fail(route, `внешний ресурс в CSS ${url}: ${fontUrl}`);
      }
    }
    if (/@import\s+(?:url\()?["']?(?:https?:)?\/\//i.test(css)) {
      fail(route, `внешний @import в CSS ${url}`);
    }
    cssBufferParts.push(css);
  }
  for (const href of page.preloadFontHrefs) {
    if (href.endsWith('.woff2')) fontUrls.add(normalizeLocalUrl(href));
  }
  if (page.inlineStyles.trim().length > 0) cssBufferParts.push(page.inlineStyles);
  const cssGzip =
    [...cssFiles.values()].reduce((sum, file) => sum + fileGzipSize(file), 0) +
    (page.inlineStyles.trim().length > 0 ? gzipSize(Buffer.from(page.inlineStyles)) : 0);

  const eagerRoots = [...page.externalScripts, ...page.modulepreloadHrefs];
  const eagerClosure = resolveJsClosure(eagerRoots, route);
  const immediateIslands = page.islands.filter((island) => island.client !== 'visible');
  const deferredIslands = page.islands.filter((island) => island.client === 'visible');
  const islandImmediateRoots = immediateIslands
    .flatMap((island) => [island.componentUrl, island.rendererUrl])
    .filter(Boolean);
  const islandDeferredRoots = deferredIslands
    .flatMap((island) => [island.componentUrl, island.rendererUrl])
    .filter(Boolean);
  const immediateClosure = resolveJsClosure(islandImmediateRoots, route);
  const deferredClosure = resolveJsClosure(islandDeferredRoots, route);

  const firstScreenJsUrls = new Set([...eagerClosure.urls, ...immediateClosure.urls]);
  const deferredOnlyJsUrls = new Set(
    deferredClosure.urls.filter(
      (url) =>
        !firstScreenJsUrls.has(url) &&
        !eagerClosure.urls.includes(url) &&
        !immediateClosure.urls.includes(url),
    ),
  );
  let jsGzip = [...firstScreenJsUrls].reduce((sum, url) => {
    const file = resolveUrlToFile(url, route);
    return file ? sum + fileGzipSize(file) : sum;
  }, 0);
  if (page.inlineScripts.trim().length > 0) {
    jsGzip += gzipSize(Buffer.from(page.inlineScripts));
  }
  const deferredJsGzip = [...deferredOnlyJsUrls].reduce((sum, url) => {
    const file = resolveUrlToFile(url, route);
    return file ? sum + fileGzipSize(file) : sum;
  }, 0);
  const cssExtraUrls = new Set([
    ...eagerClosure.cssUrls,
    ...immediateClosure.cssUrls,
    ...deferredClosure.cssUrls,
  ]);
  let cssExtraGzip = 0;
  for (const url of cssExtraUrls) {
    if (cssUrls.has(url)) continue;
    const file = resolveUrlToFile(url, route);
    if (file) cssExtraGzip += fileGzipSize(file);
  }

  let fontsBytes = 0;
  for (const url of fontUrls) {
    const file = resolveUrlToFile(url, route);
    if (file) fontsBytes += statSync(file).size;
  }

  const imageUrls = new Set();
  for (const image of page.images) {
    const src = (image.src ?? '').trim();
    if (!src || src.startsWith('data:') || /^(?:https?:)?\/\//i.test(src)) continue;
    const lazy = (image.loading ?? '').toLowerCase() === 'lazy';
    const priority = (image.fetchpriority ?? '').toLowerCase() === 'high';
    if (lazy && !priority) continue;
    imageUrls.add(normalizeLocalUrl(src));
  }
  let imageBytes = 0;
  for (const url of imageUrls) {
    const file = resolveUrlToFile(url, route);
    if (file) imageBytes += statSync(file).size;
  }

  const htmlGzip = fileGzipSize(page.file);
  const totalCssGzip = cssGzip + cssExtraGzip;
  const firstScreenBytes = htmlGzip + totalCssGzip + jsGzip + fontsBytes + imageBytes;

  return {
    route,
    jsGzip,
    deferredJsGzip,
    cssGzip: totalCssGzip,
    htmlGzip,
    fontsBytes,
    imageBytes,
    firstScreenBytes,
  };
}

function walkAllFiles(dir) {
  const result = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...walkAllFiles(full));
    else if (entry.isFile()) result.push(full);
  }
  return result;
}

const htmlFiles = collectHtmlFiles(distDir);
const allRoutes = new Set(htmlFiles.map(routeForHtmlFile));

for (const route of REQUIRED_ROUTES) {
  if (!allRoutes.has(route)) fail(route, 'обязательный маршрут отсутствует в dist');
}
const courseRoutes = [...allRoutes]
  .filter((route) => COURSE_ROUTE_PATTERN.test(route))
  .sort((a, b) => a.localeCompare(b));
if (courseRoutes.length === 0) {
  fail('dist', 'не найдено ни одной страницы курса');
}
const auditRoutes = [...allRoutes].sort((a, b) => a.localeCompare(b));

const woff2Files = walkAllFiles(distDir).filter((file) => file.endsWith('.woff2'));
if (woff2Files.length > LIMIT_WOFF2) {
  fail(
    'dist',
    `файлов woff2 ${woff2Files.length}, лимит ${LIMIT_WOFF2}: ${woff2Files.map((file) => relative(distDir, file)).join(', ')}`,
  );
}
for (const file of woff2Files) {
  if (!relative(distDir, file).startsWith(`fonts${sep}`)) {
    fail('dist', `woff2 вне dist/fonts: ${relative(distDir, file)}`);
  }
}

const externalResourcePattern = /^(?:https?:)?\/\//i;
for (const file of htmlFiles) {
  const route = routeForHtmlFile(file);
  const html = readFileSync(file, 'utf8');
  for (const tag of collectTags(html, /<(?:script|img|source|iframe|video|audio)\b[^>]*>/gi)) {
    const urls = [
      tag.attrs.src,
      tag.attrs.poster,
      ...(tag.attrs.srcset ?? '').split(',').map((part) => part.trim().split(/\s+/)[0]),
    ].filter(Boolean);
    for (const url of urls) {
      if (!externalResourcePattern.test(url)) continue;
      const host = (() => {
        try {
          return new URL(url.startsWith('//') ? `https:${url}` : url).host;
        } catch {
          return '';
        }
      })();
      if (host !== SITE_HOST) fail(route, `внешний ресурс в HTML: ${url}`);
    }
  }
  for (const tag of collectTags(html, /<link\b[^>]*>/gi)) {
    const href = tag.attrs.href ?? '';
    if (!externalResourcePattern.test(href)) continue;
    const rel = (tag.attrs.rel ?? '').toLowerCase();
    if (['canonical', 'alternate', 'preconnect', 'dns-prefetch'].includes(rel)) continue;
    const host = (() => {
      try {
        return new URL(href.startsWith('//') ? `https:${href}` : href).host;
      } catch {
        return '';
      }
    })();
    if (host !== SITE_HOST) fail(route, `внешний ресурс в <link rel="${rel}">: ${href}`);
  }
}

const results = [];
for (const route of auditRoutes) {
  const page = readPage(route);
  if (!page) {
    fail(route, 'страница отсутствует в dist');
    continue;
  }
  const result = analyzePage(page);
  results.push(result);
  if (result.jsGzip > LIMIT_JS) {
    fail(route, `JS первого экрана ${formatKb(result.jsGzip)} KB gzip > ${formatKb(LIMIT_JS)} KB`);
  }
  if (result.cssGzip > LIMIT_CSS) {
    fail(route, `CSS ${formatKb(result.cssGzip)} KB gzip > ${formatKb(LIMIT_CSS)} KB`);
  }
  if (result.firstScreenBytes > LIMIT_FIRST_SCREEN) {
    fail(
      route,
      `вес первого экрана ${formatKb(result.firstScreenBytes)} KB > ${formatKb(LIMIT_FIRST_SCREEN)} KB`,
    );
  }
}

console.log('Бюджеты: KB = 1024 байта; HTML/CSS/JS — gzip, шрифты и изображения — как есть');
console.log(
  `Лимиты: JS первого экрана <= ${formatKb(LIMIT_JS)} KB gzip, CSS <= ${formatKb(LIMIT_CSS)} KB gzip, первый экран <= ${formatKb(LIMIT_FIRST_SCREEN)} KB, woff2 <= ${LIMIT_WOFF2} файла`,
);
console.log(`Проверено HTML-страниц: ${results.length} из ${allRoutes.size}`);
console.log(
  'Страница                  JS gzip   CSS gzip   HTML gzip   Шрифты    Картинки   Первый экран   Отложенный JS',
);
for (const result of results) {
  console.log(
    `${result.route.padEnd(25)} ${formatKb(result.jsGzip).padStart(8)}  ${formatKb(result.cssGzip).padStart(8)}  ${formatKb(result.htmlGzip).padStart(9)}  ${formatKb(result.fontsBytes).padStart(8)}  ${formatKb(result.imageBytes).padStart(9)}  ${formatKb(result.firstScreenBytes).padStart(13)}  ${formatKb(result.deferredJsGzip).padStart(14)}`,
  );
}
console.log(`Файлы woff2 в dist: ${woff2Files.length}`);

if (failures.length > 0) {
  console.error(`Нарушений бюджетов: ${failures.length}`);
  for (const failure of failures) {
    console.error(`- [${failure.scope}] ${failure.message}`);
  }
  process.exit(1);
}

console.log('BUDGET OK');
