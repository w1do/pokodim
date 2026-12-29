import type { Course, CourseLevel, FaqItem, SiteSettings } from '../api/content/types';
import { coursePath, routes } from '../config/routes';
import { absoluteUrl, ensureTrailingSlash } from '../config/site';

export type JsonLd = Record<string, unknown>;

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

const LEVEL_LABELS: Record<CourseLevel, string> = {
  beginner: 'Beginner',
  middle: 'Intermediate',
  advanced: 'Advanced',
};

const ORGANIZATION_LOGO = {
  src: '/assets/brand/logo-aicraft-480.png',
  width: 480,
  height: 160,
} as const;

function plainText(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function canonicalUrl(url: string): string {
  return absoluteUrl(ensureTrailingSlash(url));
}

export function serializeJsonLd(value: unknown): string {
  const serialized = JSON.stringify(value);
  if (serialized === undefined) return '';
  return serialized.replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export function organizationSchema(site: SiteSettings, url: string): JsonLd {
  const siteUrl = canonicalUrl(url);
  const email = site.contacts.emails[0]?.email ?? site.contacts.legal.email;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}#organization`,
    name: site.brand.name,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(ORGANIZATION_LOGO.src),
      width: ORGANIZATION_LOGO.width,
      height: ORGANIZATION_LOGO.height,
    },
    email,
    ...(site.contacts.telegram ? { sameAs: [site.contacts.telegram.url] } : {}),
  };
}

export function websiteSchema(site: SiteSettings, url: string): JsonLd {
  const siteUrl = canonicalUrl(url);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}#website`,
    name: site.brand.name,
    url: siteUrl,
    inLanguage: 'ru',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${absoluteUrl(routes.courses)}?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[], currentUrl: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: canonicalUrl(item.href ?? currentUrl),
    })),
  };
}

export function courseSchema(course: Course, site: SiteSettings, siteUrl: string): JsonLd {
  const providerUrl = canonicalUrl(siteUrl);
  const url = absoluteUrl(coursePath(course.slug));
  const description = plainText(course.description) || plainText(course.summary);
  const schema: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description,
    url,
    inLanguage: 'ru',
    image: absoluteUrl(course.cover.src),
    educationalLevel: LEVEL_LABELS[course.level],
    provider: {
      '@type': 'Organization',
      name: site.brand.name,
      url: providerUrl,
    },
  };

  if (course.format.trim().length > 0 && course.totalMinutes > 0) {
    schema.hasCourseInstance = {
      '@type': 'CourseInstance',
      courseMode: 'Online',
      courseWorkload: `PT${course.totalMinutes}M`,
    };
  }

  if (course.price !== null && course.price.currency.trim().length > 0) {
    schema.offers = {
      '@type': 'Offer',
      price: course.price.amount,
      priceCurrency: course.price.currency,
    };
  }

  return schema;
}

export function itemListSchema(courses: Course[], siteName: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: siteName,
    numberOfItems: courses.length,
    itemListElement: courses.map((course, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(coursePath(course.slug)),
      name: course.title,
    })),
  };
}

export function faqPageSchema(faqs: FaqItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainText(item.answer),
      },
    })),
  };
}
