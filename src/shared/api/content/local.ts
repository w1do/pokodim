import { contentBundle } from '../../../content';
import { normalizeContentTypography } from '@/shared/lib/typography';
import type { ContentRepository } from './repository';
import { validateContent } from './schema';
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

let validated = false;

function ensureValid(): void {
  if (validated) return;
  validateContent(contentBundle);
  validated = true;
}

function copy<T>(value: T): T {
  return normalizeContentTypography(structuredClone(value));
}

export const localContentRepository: ContentRepository = {
  async getSite(): Promise<SiteSettings> {
    ensureValid();
    return copy(contentBundle.site);
  },
  async listPages(): Promise<PageContent[]> {
    ensureValid();
    return copy(contentBundle.pages);
  },
  async listCourses(): Promise<Course[]> {
    ensureValid();
    return copy(contentBundle.courses);
  },
  async getCourse(slug: string): Promise<Course | null> {
    ensureValid();
    const course = contentBundle.courses.find((item) => item.slug === slug);
    return course ? copy(course) : null;
  },
  async listCategories(): Promise<Category[]> {
    ensureValid();
    return copy(contentBundle.categories);
  },
  async listMentors(): Promise<Mentor[]> {
    ensureValid();
    return copy(contentBundle.mentors);
  },
  async listPricing(): Promise<PricingPlan[]> {
    ensureValid();
    return copy(contentBundle.pricing);
  },
  async listFaq(): Promise<FaqItem[]> {
    ensureValid();
    return copy(contentBundle.faq);
  },
  async listReviews(): Promise<Review[]> {
    ensureValid();
    return copy(contentBundle.reviews);
  },
  async listArticles(): Promise<Article[]> {
    ensureValid();
    return copy(contentBundle.articles);
  },
  async getArticle(slug: string): Promise<Article | null> {
    ensureValid();
    const article = contentBundle.articles.find((item) => item.slug === slug);
    return article ? copy(article) : null;
  },
};
