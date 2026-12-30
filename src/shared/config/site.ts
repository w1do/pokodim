const FALLBACK_SITE_URL = 'https://xn--d1aiekgbe.xn--p1ai';

function normalizeSiteUrl(value: string): string {
  const normalized = value.trim().replace(/\/+$/, '');
  return normalized.length > 0 ? normalized : FALLBACK_SITE_URL;
}

function resolveSiteUrl(): string {
  const siteFromImportMeta = import.meta.env?.SITE;
  if (typeof siteFromImportMeta === 'string' && siteFromImportMeta.trim().length > 0) {
    return normalizeSiteUrl(siteFromImportMeta.trim());
  }
  if (typeof process !== 'undefined') {
    const siteFromEnv = process.env.SITE_URL;
    if (typeof siteFromEnv === 'string' && siteFromEnv.trim().length > 0) {
      return normalizeSiteUrl(siteFromEnv.trim());
    }
  }
  return FALLBACK_SITE_URL;
}

export const siteUrl = resolveSiteUrl();

function appendTrailingSlash(pathname: string): string {
  if (pathname === '') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function ensureTrailingSlash(path: string): string {
  const suffixIndex = path.search(/[?#]/);
  if (suffixIndex === -1) return appendTrailingSlash(path);
  return `${appendTrailingSlash(path.slice(0, suffixIndex))}${path.slice(suffixIndex)}`;
}

export function absoluteUrl(path: string): string {
  if (/^[a-z][a-z\d+.-]*:\/\//i.test(path) || path.startsWith('//')) return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${siteUrl}${normalizedPath}`;
}
