import { z } from 'zod';
import { normalizeContentTypography } from '@/shared/lib/typography';
import type { ContentRepository } from './repository';
import {
  articleSchema,
  categorySchema,
  cmsPageContentSchema,
  cmsSiteSettingsSchema,
  courseSchema,
  faqItemSchema,
  mentorSchema,
  pricingPlanSchema,
  reviewSchema,
} from './schema';
import type {
  Article,
  Category,
  Course,
  FaqItem,
  Mentor,
  PageContent,
  PricingPlan,
  Review,
  SiteSettings,
} from './types';

const API_PREFIX = '/api/v1/content';

function resolveBaseUrl(): string {
  const baseUrl = process.env.CMS_API_URL?.trim();
  if (!baseUrl) {
    throw new Error(
      'CMS_API_URL не задан: при CONTENT_SOURCE=cms укажите базовый URL CMS в CMS_API_URL.',
    );
  }
  return baseUrl.replace(/\/+$/, '');
}

function buildHeaders(): Record<string, string> {
  const token = process.env.CMS_API_TOKEN?.trim();
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function send(path: string): Promise<Response> {
  const url = `${resolveBaseUrl()}${API_PREFIX}${path}`;
  try {
    return await fetch(url, { headers: buildHeaders() });
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`CMS недоступна при запросе GET ${API_PREFIX}${path}: ${reason}`);
  }
}

async function httpError(response: Response, path: string): Promise<Error> {
  let detail = '';
  try {
    const body: unknown = await response.json();
    if (body && typeof body === 'object' && 'error' in body) {
      const error = (body as { error?: { code?: unknown; message?: unknown } }).error;
      const parts = [error?.code, error?.message].filter(
        (part): part is string => typeof part === 'string' && part.trim().length > 0,
      );
      if (parts.length > 0) detail = ` (${parts.join(': ')})`;
    }
  } catch {
    detail = '';
  }
  return new Error(`CMS вернула HTTP ${response.status} на GET ${API_PREFIX}${path}${detail}`);
}

async function readJson(response: Response, path: string): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw new Error(`CMS вернула некорректный JSON на GET ${API_PREFIX}${path}`);
  }
}

function parsePayload<T>(payload: unknown, schema: z.ZodType<T>, path: string): T {
  const parsed = schema.safeParse(payload);
  if (parsed.success) return normalizeContentTypography(parsed.data);
  const details = parsed.error.issues
    .map((issue) => {
      const issuePath = issue.path.length > 0 ? issue.path.map(String).join('.') : 'ответ';
      return `${issuePath}: ${issue.message}`;
    })
    .join('; ');
  throw new Error(
    `CMS вернула неполный или некорректный ответ на GET ${API_PREFIX}${path}: ${details}`,
  );
}

async function getRequired<T>(path: string, schema: z.ZodType<T>): Promise<T> {
  const response = await send(path);
  if (!response.ok) throw await httpError(response, path);
  return parsePayload(await readJson(response, path), schema, path);
}

async function getOptional<T>(path: string, schema: z.ZodType<T>): Promise<T | null> {
  const response = await send(path);
  if (response.status === 404) return null;
  if (!response.ok) throw await httpError(response, path);
  return parsePayload(await readJson(response, path), schema, path);
}

async function getList<T>(path: string, schema: z.ZodType<T>): Promise<T[]> {
  return getRequired(path, z.array(schema));
}

export const httpContentRepository: ContentRepository = {
  async getSite(): Promise<SiteSettings> {
    return getRequired('/site', cmsSiteSettingsSchema);
  },
  async listPages(): Promise<PageContent[]> {
    return getList('/pages', cmsPageContentSchema);
  },
  async listCourses(): Promise<Course[]> {
    return getList('/courses', courseSchema);
  },
  async getCourse(slug: string): Promise<Course | null> {
    return getOptional(`/courses/${encodeURIComponent(slug)}`, courseSchema);
  },
  async listCategories(): Promise<Category[]> {
    return getList('/categories', categorySchema);
  },
  async listMentors(): Promise<Mentor[]> {
    return getList('/mentors', mentorSchema);
  },
  async listPricing(): Promise<PricingPlan[]> {
    return getList('/pricing', pricingPlanSchema);
  },
  async listFaq(): Promise<FaqItem[]> {
    return getList('/faq', faqItemSchema);
  },
  async listReviews(): Promise<Review[]> {
    return getList('/reviews', reviewSchema);
  },
  async listArticles(): Promise<Article[]> {
    return getList('/articles', articleSchema);
  },
  async getArticle(slug: string): Promise<Article | null> {
    return getOptional(`/articles/${encodeURIComponent(slug)}`, articleSchema);
  },
};
