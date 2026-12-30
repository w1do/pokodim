import type { APIRoute, GetStaticPaths } from 'astro';
import { domainToUnicode } from 'node:url';
import sharp from 'sharp';
import { getContentRepository } from '@/shared/api/content';
import { siteUrl } from '@/shared/config/site';
import { OG_STATIC_SLUGS } from '@/shared/seo/og';
import { renderOgCardSvg, type OgCardContent } from '@/shared/seo/og-card';

export const getStaticPaths: GetStaticPaths = async () => {
  const repository = getContentRepository();
  const [site, pages, courses] = await Promise.all([
    repository.getSite(),
    repository.listPages(),
    repository.listCourses(),
  ]);
  const pageByRoute = new Map(pages.map((page) => [page.route, page]));
  const domain = domainToUnicode(new URL(siteUrl).host);

  const staticPaths = Object.entries(OG_STATIC_SLUGS).map(([slug, route]) => {
    const page = pageByRoute.get(route);
    const card: OgCardContent = {
      title: page?.hero.title ?? site.brand.name,
      subtitle: page?.hero.lead ?? '',
      brand: site.brand.name,
      domain,
    };
    return { params: { slug }, props: card };
  });

  const coursePaths = courses.map((course) => {
    const card: OgCardContent = {
      title: course.title,
      subtitle: course.summary,
      brand: site.brand.name,
      domain,
    };
    return { params: { slug: `course-${course.slug}` }, props: card };
  });

  return [...staticPaths, ...coursePaths];
};

export const GET: APIRoute<OgCardContent> = async ({ props }) => {
  const svg = renderOgCardSvg(props);
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
