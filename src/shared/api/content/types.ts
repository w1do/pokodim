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

export interface BrandParts {
  lead: string;
  accent: string;
  tail: string;
}

export interface BrandInfo {
  name: string;
  parts: BrandParts;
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

export interface PromoBanner {
  text: string;
  badge: string;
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
  categoriesLabel: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  breadcrumbsLabel: string;
  homeLabel: string;
  chooseCourse: string;
  allCourses: string;
  moreDetails: string;
  relatedCoursesTitle: string;
  subscribe: string;
  readFaq: string;
  writeTelegram: string;
  writeEmail: string;
  aboutTabAbout: string;
  aboutTabApproach: string;
  aboutTabFormat: string;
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
  perMonthShort: string;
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
  catalogTitle: string;
  shownCourses: string;
  ofCourses: string;
  allLevels: string;
  descriptionTitle: string;
  lessonsCountLabel: string;
  accessSubscription: string;
  firstLessonFreeNote: string;
  searchLabel: string;
  searchPlaceholder: string;
  categoryFilterLabel: string;
  allCategories: string;
  filtersLabel: string;
  applyFilter: string;
  resetFilter: string;
  nothingFound: string;
  nothingFoundHint: string;
  coursesListLabel: string;
  categoriesListLabel: string;
  tabsLabel: string;
  tabInfo: string;
  tabProgram: string;
  tabInstructors: string;
  tabReviews: string;
  programTitle: string;
  mentorsEmptyTitle: string;
  mentorsEmptyText: string;
  reviewsEmptyTitle: string;
  reviewsEmptyText: string;
  reviewExampleLabel: string;
  reviewsExampleNote: string;
  reviewPrevLabel: string;
  reviewNextLabel: string;
  faqTitle: string;
  faqListLabel: string;
  contactsTitle: string;
  contactsLead: string;
  contactChannelsTitle: string;
  requisitesTitle: string;
  emailLabel: string;
  telegramLabel: string;
  addressLabel: string;
  legalNameLabel: string;
  legalStatus: string;
  innLabel: string;
  notFoundCtaHome: string;
  footerRights: string;
  footerNavLabel: string;
  footerNavTitle: string;
  footerSectionsTitle: string;
  errorMessage: string;
  retry: string;
}

export interface SiteSettings {
  id: string;
  brand: BrandInfo;
  nav: NavGroup[];
  footerNav?: NavLink[];
  footerSections?: NavLink[];
  promo: PromoBanner;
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

export interface MentorLink {
  label: string;
  href: string;
}

export interface MentorApplication {
  title: string;
  text: string;
}

export interface MentorApplications {
  intro: string;
  items: MentorApplication[];
  outro?: string;
}

export interface MentorHighlight {
  title: string;
  text: string;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  bio: string;
  roleParagraphs?: string[];
  applications?: MentorApplications;
  experience?: string[];
  highlights?: MentorHighlight[];
  topics?: string[];
  courseSlugs?: string[];
  links?: MentorLink[];
  avatar: ImageRef;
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
  courseSlug: string;
  sourceUrl?: string;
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

export interface HeroLessons {
  chartTitle: string;
  badgeLabel: string;
  totalLabel: string;
}

export interface HeroContent {
  eyebrow?: string;
  title: string;
  lead: string;
  benefits?: string[];
  lessons?: HeroLessons;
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

export interface AboutSection extends SectionHeading {
  items: FeatureItem[];
  cta?: CtaLink;
}

export interface CounterItem {
  value: string;
  label: string;
}

export interface CountersSection {
  items: CounterItem[];
}

export interface TeachersSection extends SectionHeading {
  cta: CtaLink;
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

export interface TestimonialsSection extends SectionHeading {
  text: string;
  cta?: CtaLink;
  secondary?: CtaLink;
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
  about?: AboutSection;
  counters?: CountersSection;
  teachers?: TeachersSection;
  features?: FeaturesSection;
  steps?: StepsSection;
  faq?: FaqSection;
  news?: NewsContent;
  testimonials?: TestimonialsSection;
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
