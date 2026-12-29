export const routes = {
  home: '/',
  courses: '/courses/',
  pricing: '/pricing/',
  faq: '/faq/',
  about: '/about/',
  mentors: '/mentors/',
  contacts: '/contacts/',
  notFound: '/404/',
} as const;

export type RoutePath = (typeof routes)[keyof typeof routes];

export function coursePath(slug: string): string {
  const normalizedSlug = slug.replace(/^\/+|\/+$/g, '');
  if (!normalizedSlug) return routes.courses;
  return `${routes.courses}${encodeURIComponent(normalizedSlug)}/`;
}

export function courseFilterPath(category?: string): string {
  if (!category) return routes.courses;
  return `${routes.courses}?category=${encodeURIComponent(category)}`;
}
