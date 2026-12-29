export type Verification = 'verified' | 'draft';

export type CourseLevel = 'beginner' | 'middle' | 'advanced';

export const COURSE_FORMATS = ['Онлайн, в своём темпе', 'Онлайн-курс'] as const;

export type CourseFormat = (typeof COURSE_FORMATS)[number];

export type PricingPeriod = 'month';

export interface ImageRef {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface SeoMeta {
  title: string;
  description: string;
  noindex?: boolean;
  verification: Verification;
  sourceRef?: string;
}

export interface BrandInfo {
  name: string;
  tagline?: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  id: string;
  label: string;
  href: string;
  items?: NavLink[];
}

export interface ContactEmail {
  label: string;
  email: string;
  note?: string;
}

export interface TelegramLink {
  label: string;
  url: string;
}

export interface LegalInfo {
  legalName: string;
  status: string;
  inn: string;
  email: string;
}

export interface ContactInfo {
  emails: ContactEmail[];
  telegram?: TelegramLink;
  address?: string;
  legal: LegalInfo;
}

export interface UiCopy {
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  menuLabel: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  breadcrumbsLabel: string;
  logoAlt: string;
  homeLabel: string;
  chooseCourse: string;
  howItWorks: string;
  startFreeLesson: string;
  viewProgram: string;
  startLearning: string;
  allCourses: string;
  moreDetails: string;
  goToCatalog: string;
  backHome: string;
  openCourse: string;
  relatedCoursesTitle: string;
  askQuestion: string;
  subscribe: string;
  readFaq: string;
  writeTelegram: string;
  firstLessonFree: string;
  freeLessonLabel: string;
  freeLessonBadge: string;
  lessonLabel: string;
  lessonsLabel: string;
  levelLabel: string;
  formatLabel: string;
  durationLabel: string;
  priceLabel: string;
  priceTbd: string;
  perMonth: string;
  categoryLabel: string;
  levelLabels: Record<CourseLevel, string>;
  courseOne: string;
  courseFew: string;
  courseMany: string;
  directionOne: string;
  directionFew: string;
  directionMany: string;
  lessonOne: string;
  lessonFew: string;
  lessonMany: string;
  minuteOne: string;
  minuteFew: string;
  minuteMany: string;
  hourOne: string;
  hourFew: string;
  hourMany: string;
  catalogTitle: string;
  searchLabel: string;
  searchPlaceholder: string;
  categoryFilterLabel: string;
  allCategories: string;
  formatFilterLabel: string;
  allFormats: string;
  filtersLabel: string;
  applyFilter: string;
  resetFilter: string;
  foundCourses: string;
  nothingFound: string;
  nothingFoundHint: string;
  noCoursesInCategory: string;
  coursesListLabel: string;
  categoriesListLabel: string;
  tabsLabel: string;
  tabInfo: string;
  tabProgram: string;
  tabInstructors: string;
  tabReviews: string;
  programTitle: string;
  programDurationLabel: string;
  outcomesTitle: string;
  mentorsTitle: string;
  mentorsEmptyTitle: string;
  mentorsEmptyText: string;
  reviewsTitle: string;
  reviewsEmptyTitle: string;
  reviewsEmptyText: string;
  faqTitle: string;
  faqListLabel: string;
  contactsTitle: string;
  contactsLead: string;
  contactChannelsTitle: string;
  requisitesTitle: string;
  emailLabel: string;
  telegramLabel: string;
  addressLabel: string;
  legalLabel: string;
  legalNameLabel: string;
  legalStatus: string;
  innLabel: string;
  notFoundTitle: string;
  notFoundText: string;
  notFoundCtaHome: string;
  notFoundCtaCatalog: string;
  footerRights: string;
  footerNavLabel: string;
  footerNavTitle: string;
  contactsLabel: string;
  footerAboutTitle: string;
  draftBadge: string;
  loadingLabel: string;
  errorMessage: string;
  retry: string;
}

export interface SiteSettings {
  id: string;
  brand: BrandInfo;
  nav: NavGroup[];
  footerNav?: NavLink[];
  contacts: ContactInfo;
  ui: UiCopy;
  verification: Verification;
  sourceRef?: string;
}

export interface CoursePrice {
  amount: number;
  currency: 'RUB';
  note?: string;
}

export interface PlanPrice {
  amount: number;
  currency: 'RUB';
  period: PricingPeriod;
  note?: string;
}

export interface CourseProgramModule {
  title: string;
  topics: string[];
  durationMinutes?: number;
  isFree?: boolean;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  categoryIds: string[];
  format: CourseFormat;
  level: CourseLevel;
  duration?: number | null;
  price: CoursePrice | null;
  cover: ImageRef;
  mentorIds: string[];
  program: CourseProgramModule[];
  outcomes?: string[];
  seo: SeoMeta;
  seoText: string;
  faq: FaqItem[];
  keywords: string[];
  lessonCount: number;
  totalMinutes: number;
  order: number;
  updatedAt: string;
  verification: Verification;
  sourceRef?: string;
}

export interface Category {
  id: string;
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  icon: string;
  order: number;
  seoTitle: string;
  seoDescription: string;
  seoText: string;
  faq: FaqItem[];
  keywords: string[];
  verification: Verification;
  updatedAt: string;
  sourceRef?: string;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar?: ImageRef;
  credentials?: string[];
  verification: Verification;
  sourceRef?: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  description: string;
  price: PlanPrice | null;
  features: string[];
  cta: CtaLink;
  note?: string;
  verification: Verification;
  sourceRef?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
  verification: Verification;
  sourceRef?: string;
}

export interface Review {
  id: string;
  author: string;
  role?: string;
  text: string;
  rating?: number;
  date?: string;
  sourceUrl: string;
  verification: Verification;
  sourceRef?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover: ImageRef;
  publishedAt: string;
  updatedAt: string;
  seo: SeoMeta;
  verification: Verification;
  sourceRef?: string;
}

export interface HeroContent {
  eyebrow?: string;
  title: string;
  lead: string;
  benefits?: string[];
}

export interface SectionHeading {
  eyebrow?: string;
  title: string;
  lead?: string;
}

export interface PageSectionItem {
  title: string;
  text: string;
}

export interface PageSection extends SectionHeading {
  id: string;
  text?: string;
  items?: PageSectionItem[];
}

export interface FeatureItem {
  title: string;
  text: string;
}

export interface FeaturesSection extends SectionHeading {
  items: FeatureItem[];
}

export interface RoleTrack {
  role: string;
  task: string;
  categorySlug: string;
  href: string;
}

export interface RoleTracksSection extends SectionHeading {
  items: RoleTrack[];
}

export interface StepItem {
  title: string;
  description: string;
}

export interface StepsSection extends SectionHeading {
  items: StepItem[];
}

export interface FaqSection extends SectionHeading {
  items: FaqItem[];
}

export interface NewsContent extends SectionHeading {
  text: string;
}

export interface CtaSection {
  title: string;
  lead?: string;
  label: string;
  href: string;
}

export interface PageContent {
  id: string;
  route: string;
  hero: HeroContent;
  categories?: SectionHeading;
  courses?: SectionHeading;
  features?: FeaturesSection;
  roleTracks?: RoleTracksSection;
  steps?: StepsSection;
  pricing?: SectionHeading;
  faq?: FaqSection;
  news?: NewsContent;
  cta?: CtaSection;
  sections?: PageSection[];
  seoText?: string;
  seo: SeoMeta;
  updatedAt: string;
  verification: Verification;
  sourceRef?: string;
}

export interface ContentBundle {
  site: SiteSettings;
  pages: PageContent[];
  courses: Course[];
  categories: Category[];
  pricing: PricingPlan[];
  faq: FaqItem[];
  mentors: Mentor[];
  reviews: Review[];
  articles: Article[];
}
