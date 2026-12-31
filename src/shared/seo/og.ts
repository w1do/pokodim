import { routes } from '../config/routes';

export const OG_STATIC_SLUGS = {
  home: routes.home,
  courses: routes.courses,
  pricing: routes.pricing,
  faq: routes.faq,
  about: routes.about,
  mentors: routes.mentors,
  contacts: routes.contacts,
  privacy: routes.privacy,
  cookies: routes.cookies,
  consent: routes.consent,
  offer: routes.offer,
  terms: routes.terms,
  'consent-mailing': routes.consentMailing,
  notFound: routes.notFound,
} as const;

export type OgStaticSlug = keyof typeof OG_STATIC_SLUGS;

export const DEFAULT_OG_SLUG: OgStaticSlug = 'home';

const STATIC_SLUG_BY_ROUTE: Record<string, OgStaticSlug> = {
  [routes.home]: 'home',
  [routes.courses]: 'courses',
  [routes.pricing]: 'pricing',
  [routes.faq]: 'faq',
  [routes.about]: 'about',
  [routes.mentors]: 'mentors',
  [routes.contacts]: 'contacts',
  [routes.privacy]: 'privacy',
  [routes.cookies]: 'cookies',
  [routes.consent]: 'consent',
  [routes.offer]: 'offer',
  [routes.terms]: 'terms',
  [routes.consentMailing]: 'consent-mailing',
  [routes.notFound]: 'notFound',
};

const COURSE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function normalizePath(path: string): string {
  const [beforeSuffix = ''] = path.split(/[?#]/);
  const withLeadingSlash = beforeSuffix.startsWith('/') ? beforeSuffix : `/${beforeSuffix}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
}

export function ogSlugForRoute(path: string): string {
  const normalized = normalizePath(path);
  const staticSlug = STATIC_SLUG_BY_ROUTE[normalized];
  if (staticSlug) return staticSlug;
  if (normalized.startsWith(routes.courses)) {
    const slug = normalized.slice(routes.courses.length).replace(/\/+$/, '');
    if (COURSE_SLUG_PATTERN.test(slug)) return `course-${slug}`;
  }
  return DEFAULT_OG_SLUG;
}

export function ogImagePathForRoute(path: string): string {
  return `/og/${ogSlugForRoute(path)}.png`;
}
