import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';

const rootDir = process.cwd();
const srcDir = resolve(rootDir, 'src');
const layerOrder = ['shared', 'entities', 'features', 'widgets', 'layouts', 'pages'];
const layerRank = new Map(layerOrder.map((layer, index) => [layer, index]));
const slicedLayers = new Set(['entities', 'features', 'widgets']);
const extensions = ['.ts', '.tsx', '.js', '.mjs', '.astro'];

function collectFiles(dir) {
  const result = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...collectFiles(full));
    else if (entry.isFile() && extensions.includes(extname(entry.name))) {
      result.push(full);
    }
  }
  return result;
}

function extractSpecifiers(code) {
  const found = new Map();
  const patterns = [
    /\bimport\s+['"]([^'"]+)['"]/g,
    /\bimport\s+(?:type\s+)?[^;'"]*?\bfrom\s*['"]([^'"]+)['"]/g,
    /\bexport\s+(?:type\s+)?(?:\*(?:\s+as\s+[\w$]+)?|\{[^}]*\})\s*from\s*['"]([^'"]+)['"]/g,
    /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g,
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(code)) !== null) {
      const specifier = match[1];
      const line = code.slice(0, match.index).split('\n').length;
      found.set(`${line}:${specifier}`, { specifier, line });
    }
  }
  return [...found.values()];
}

function resolveSpecifier(file, specifier) {
  let base;
  if (specifier.startsWith('@/')) base = resolve(srcDir, specifier.slice(2));
  else if (specifier.startsWith('.')) base = resolve(dirname(file), specifier);
  else return null;
  const candidates = [
    base,
    ...extensions.map((extension) => `${base}${extension}`),
    ...extensions.map((extension) => join(base, `index${extension}`)),
  ];
  const resolved = candidates.find(
    (candidate) => existsSync(candidate) && statSync(candidate).isFile(),
  );
  const target = resolved ?? base;
  const relativeTarget = relative(srcDir, target).split(sep).join('/');
  if (relativeTarget.startsWith('..') || relativeTarget.startsWith('/')) return null;
  return relativeTarget;
}

function layerInfo(relativePath) {
  const segments = relativePath.split('/');
  const layer = segments[0];
  if (!layerRank.has(layer)) return null;
  return { layer, slice: segments.length > 1 ? segments[1] : undefined };
}

const files = collectFiles(srcDir).sort();
const violations = [];

for (const file of files) {
  const relativeFile = relative(srcDir, file).split(sep).join('/');
  const importer = layerInfo(relativeFile);
  if (!importer) continue;
  const code = readFileSync(file, 'utf8');
  for (const entry of extractSpecifiers(code)) {
    const relativeTarget = resolveSpecifier(file, entry.specifier);
    if (!relativeTarget) continue;
    const target = layerInfo(relativeTarget);
    if (!target) continue;
    if (layerRank.get(target.layer) > layerRank.get(importer.layer)) {
      violations.push({
        file: `src/${relativeFile}`,
        line: entry.line,
        target: `src/${relativeTarget}`,
        reason: `импорт более высокого слоя ${target.layer}`,
      });
      continue;
    }
    if (
      slicedLayers.has(importer.layer) &&
      target.layer === importer.layer &&
      importer.slice &&
      target.slice &&
      importer.slice !== target.slice
    ) {
      violations.push({
        file: `src/${relativeFile}`,
        line: entry.line,
        target: `src/${relativeTarget}`,
        reason: `импорт из другого слайса слоя ${target.layer}`,
      });
    }
  }
}

violations.sort(
  (first, second) =>
    first.file.localeCompare(second.file) ||
    first.line - second.line ||
    first.target.localeCompare(second.target),
);

if (violations.length > 0) {
  for (const violation of violations) {
    console.error(
      `${violation.file}:${violation.line} → ${violation.target} (${violation.reason})`,
    );
  }
  console.error(`FSD: нарушений ${violations.length} в ${files.length} файлах`);
  process.exit(1);
}

console.log(`FSD OK: ${files.length} файлов`);
