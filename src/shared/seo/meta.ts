import type { SeoMeta } from '../api/content/types';
import { routes } from '../config/routes';
import { absoluteUrl, ensureTrailingSlash } from '../config/site';

export type OpenGraphType = 'website' | 'article';

export interface BuildMetaInput {
  seo: SeoMeta;
  path: string;
  siteName: string;
  ogImage: string;
  ogImageAlt?: string;
  type?: OpenGraphType;
}

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  og: {
    title: string;
    description: string;
    type: OpenGraphType;
    url: string;
    siteName: string;
    locale: 'ru_RU';
    image: string;
    imageWidth: 1200;
    imageHeight: 630;
    imageAlt: string;
  };
  twitter: {
    card: 'summary_large_image';
    title: string;
    description: string;
    image: string;
  };
}

export function buildMeta({
  seo,
  path,
  siteName,
  ogImage,
  ogImageAlt,
  type = 'website',
}: BuildMetaInput): PageMeta {
  const normalizedPath = ensureTrailingSlash(path);
  const canonical = absoluteUrl(normalizedPath);
  const image = absoluteUrl(ogImage);
  const imageAlt = ogImageAlt && ogImageAlt.trim().length > 0 ? ogImageAlt : seo.title;
  const noindex = seo.noindex === true || normalizedPath === routes.notFound;

  return {
    title: seo.title,
    description: seo.description,
    canonical,
    robots: noindex ? 'noindex,follow' : 'index,follow',
    og: {
      title: seo.title,
      description: seo.description,
      type,
      url: canonical,
      siteName,
      locale: 'ru_RU',
      image,
      imageWidth: 1200,
      imageHeight: 630,
      imageAlt,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      image,
    },
  };
}
