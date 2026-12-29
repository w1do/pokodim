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

export interface ContentRepository {
  getSite(): Promise<SiteSettings>;
  listPages(): Promise<PageContent[]>;
  listCourses(): Promise<Course[]>;
  getCourse(slug: string): Promise<Course | null>;
  listCategories(): Promise<Category[]>;
  listMentors(): Promise<Mentor[]>;
  listPricing(): Promise<PricingPlan[]>;
  listFaq(): Promise<FaqItem[]>;
  listReviews(): Promise<Review[]>;
  listArticles(): Promise<Article[]>;
  getArticle(slug: string): Promise<Article | null>;
}
