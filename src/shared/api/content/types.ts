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
  mainNavLabel: string;
  mobileNavLabel: string;
  menuLabel: string;
  breadcrumbsLabel: string;
  homeLabel: string;
  chooseCourse: string;
  allCourses: string;
  moreDetails: string;
  relatedCoursesTitle: string;
  subscribe: string;
  readFaq: string;
  allPlans: string;
  marqueePause: string;
  askQuestion: string;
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
  mentorRoleTitle: string;
  mentorApplicationsTitle: string;
  mentorExperienceTitle: string;
  mentorCoursesTitle: string;
  mentorMoreLabel: string;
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
  titleAccent?: string;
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
  programTitle?: string;
  programLead?: string;
  instructorLead?: string;
  outcomes?: string[];
  sections?: ContentSection[];
  seo: SeoMeta;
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

export interface FaqQuestion {
  id?: string;
  question: string;
  answer: string;
  category?: string;
  group?: string;
}

export interface FaqItem extends FaqQuestion {
  id: string;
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

export interface HeroContent {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  titleNowrap?: string;
  lead: string;
}

export interface SectionHeading {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  titleNowrap?: string;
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

export interface SectionImage {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface ContentSectionBase {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  image?: SectionImage;
  cta?: CtaLink;
}

export interface ContentTextBlock {
  heading?: string;
  html: string;
}

export interface ContentTextSection extends ContentSectionBase {
  kind: 'text';
  icon?: string;
  group?: string;
  paragraphs: ContentTextBlock[];
}

export interface ContentCardItem {
  title: string;
  text: string;
  href?: string;
  icon?: string;
  image?: SectionImage;
}

export interface ContentCardsSection extends ContentSectionBase {
  kind: 'cards';
  items: ContentCardItem[];
  note?: string;
}

export interface ContentStepItem {
  title: string;
  text: string;
  image?: SectionImage;
}

export interface ContentStepsSection extends ContentSectionBase {
  kind: 'steps';
  items: ContentStepItem[];
}

export interface ContentCompareRow {
  label: string;
  values: string[];
}

export interface ContentCompareSection extends ContentSectionBase {
  kind: 'compare';
  columns: string[];
  rows: ContentCompareRow[];
  note?: string;
}

export interface ContentFaqSection extends ContentSectionBase {
  kind: 'faq';
  items: FaqQuestion[];
}

export type ContentSection =
  | ContentTextSection
  | ContentCardsSection
  | ContentStepsSection
  | ContentCompareSection
  | ContentFaqSection;

export type ContentSectionKind = ContentSection['kind'];

export interface FeatureItem {
  title: string;
  text: string;
  image?: ImageRef;
}

export interface FeaturesSection extends SectionHeading {
  items: FeatureItem[];
  image?: ImageRef;
}

export interface AboutSection extends SectionHeading {
  items: FeatureItem[];
  cta?: CtaLink;
}

export interface CounterItem {
  value: string;
  label: string;
}

export interface CountersSection extends SectionHeading {
  items: CounterItem[];
}

export interface TeachersSection extends SectionHeading {
  cta: CtaLink;
}

export interface StepItem {
  title: string;
  description: string;
  image?: ImageRef;
}

export interface StepsSection extends SectionHeading {
  items: StepItem[];
}

export interface FaqSection extends SectionHeading {
  items: FaqItem[];
  image?: ImageRef;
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
  titleAccent?: string;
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
  pricing?: SectionHeading;
  faq?: FaqSection;
  news?: NewsContent;
  testimonials?: TestimonialsSection;
  cta?: CtaSection;
  sections?: Array<ContentSection | PageSection>;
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
