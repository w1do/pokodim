import type { APIRoute } from 'astro';
import { getContentRepository } from '@/shared/api/content';
import { coursePath, routes } from '@/shared/config/routes';
import { absoluteUrl, ensureTrailingSlash } from '@/shared/config/site';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

const REQUIRED_ROUTES = [
  routes.home,
  routes.courses,
  routes.pricing,
  routes.faq,
  routes.about,
  routes.mentors,
  routes.contacts,
] as const;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toLastmod(value: string): string | undefined {
  const date = value.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined;
}

export const GET: APIRoute = async () => {
  const repository = getContentRepository();
  const [pages, courses] = await Promise.all([repository.listPages(), repository.listCourses()]);
  const entries = new Map<string, SitemapEntry>();
  const knownPageRoutes = new Set<string>();

  for (const page of pages) {
    const path = ensureTrailingSlash(page.route);
    knownPageRoutes.add(path);
    if (page.seo.noindex === true || path === routes.notFound) continue;
    entries.set(path, {
      loc: absoluteUrl(path),
      lastmod: toLastmod(page.updatedAt),
    });
  }

  for (const route of REQUIRED_ROUTES) {
    if (knownPageRoutes.has(route)) continue;
    entries.set(route, { loc: absoluteUrl(route) });
  }

  for (const course of courses) {
    if (course.seo.noindex === true) continue;
    const path = coursePath(course.slug);
    entries.set(path, {
      loc: absoluteUrl(path),
      lastmod: toLastmod(course.updatedAt),
    });
  }

  const urls = [...entries.values()]
    .map((entry) => {
      const lines = [`    <loc>${escapeXml(entry.loc)}</loc>`];
      if (entry.lastmod) lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
      return `  <url>\n${lines.join('\n')}\n  </url>`;
    })
    .join('\n');

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
