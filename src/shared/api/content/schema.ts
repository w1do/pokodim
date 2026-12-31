import { z } from 'zod';
import {
  COURSE_FORMATS,
  type AboutSection,
  type Article,
  type BrandInfo,
  type BrandParts,
  type Category,
  type ContactEmail,
  type ContactInfo,
  type ContentBundle,
  type ContentCardsSection,
  type ContentCompareSection,
  type ContentFaqSection,
  type ContentSection,
  type ContentStepsSection,
  type ContentTextSection,
  type CountersSection,
  type Course,
  type CoursePrice,
  type CourseProgramModule,
  type CtaLink,
  type FaqItem,
  type FaqQuestion,
  type HeroContent,
  type ImageRef,
  type LegalInfo,
  type Mentor,
  type PageContent,
  type PageSection,
  type PageSectionItem,
  type PlanPrice,
  type PricingPlan,
  type PromoBanner,
  type Review,
  type SectionImage,
  type SeoMeta,
  type SiteSettings,
  type StepItem,
  type TeachersSection,
  type TelegramLink,
  type TestimonialsSection,
  type UiCopy,
  type Verification,
} from './types';
import { uiCopyFallbacks } from './ui-copy-defaults';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ROUTE_PATTERN = /^\/(?:[a-z0-9-]+\/)*$/;

function nonEmpty(field: string) {
  return z
    .string()
    .refine((value) => value.trim().length > 0, `${field}: значение не может быть пустым`);
}

function checkTitleFragment(
  value: { title: string; titleAccent?: string; titleNowrap?: string },
  ctx: z.RefinementCtx,
): void {
  for (const key of ['titleAccent', 'titleNowrap'] as const) {
    const fragment = value[key];
    if (fragment !== undefined && !value.title.includes(fragment)) {
      ctx.addIssue({
        code: 'custom',
        message: `${key}: должен входить в заголовок`,
        path: [key],
      });
    }
  }
}

const verificationSchema = z.enum(['verified', 'draft']) satisfies z.ZodType<Verification>;
const idSchema = nonEmpty('id');
const slugSchema = z
  .string()
  .regex(SLUG_PATTERN, 'slug: только латиница в нижнем регистре, цифры и дефисы');
const faqIdSchema = z
  .string()
  .regex(SLUG_PATTERN, 'id: только латиница в нижнем регистре, цифры и дефисы');
const sourceRefSchema = nonEmpty('sourceRef').optional();
const isoDateSchema = z.iso.date('ожидается дата в формате YYYY-MM-DD');
const hrefSchema = nonEmpty('href');

const imageRefSchema = z.strictObject({
  src: nonEmpty('src'),
  alt: z.string(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
}) satisfies z.ZodType<ImageRef>;

const contentImageSchema = imageRefSchema.refine(
  (image) => image.alt.trim().length > 0,
  'alt: у содержательного изображения должен быть осмысленный alt',
);

const seoMetaSchema = z.strictObject({
  title: nonEmpty('seo.title'),
  description: nonEmpty('seo.description'),
  noindex: z.boolean().optional(),
  verification: verificationSchema,
  sourceRef: sourceRefSchema,
}) satisfies z.ZodType<SeoMeta>;

const brandInfoSchema = z.strictObject({
  name: nonEmpty('brand.name'),
  parts: z.strictObject({
    lead: nonEmpty('brand.parts.lead'),
    accent: nonEmpty('brand.parts.accent'),
    tail: nonEmpty('brand.parts.tail'),
  }) satisfies z.ZodType<BrandParts>,
  tagline: nonEmpty('brand.tagline').optional(),
  description: nonEmpty('brand.description'),
}) satisfies z.ZodType<BrandInfo>;

const navLinkSchema = z.strictObject({
  label: nonEmpty('label'),
  href: hrefSchema,
  description: nonEmpty('description').optional(),
});

const navGroupSchema = z.strictObject({
  id: idSchema,
  label: nonEmpty('label'),
  href: hrefSchema,
  items: z.array(navLinkSchema).min(1).optional(),
});

const emailSchema = nonEmpty('email').refine(
  (value) => /^[^\s@]+@[^\s@]+$/.test(value),
  'email: некорректный адрес',
);

const contactEmailSchema = z.strictObject({
  label: nonEmpty('label'),
  email: emailSchema,
  note: nonEmpty('note').optional(),
}) satisfies z.ZodType<ContactEmail>;

const telegramLinkSchema = z.strictObject({
  label: nonEmpty('label'),
  url: nonEmpty('url'),
}) satisfies z.ZodType<TelegramLink>;

const promoBannerSchema = z.strictObject({
  text: nonEmpty('promo.text'),
  badge: nonEmpty('promo.badge'),
}) satisfies z.ZodType<PromoBanner>;

const legalInfoSchema = z.strictObject({
  legalName: nonEmpty('legalName'),
  status: nonEmpty('status'),
  inn: nonEmpty('inn'),
  email: emailSchema,
}) satisfies z.ZodType<LegalInfo>;

const contactInfoSchema = z.strictObject({
  emails: z.array(contactEmailSchema).min(1),
  telegram: telegramLinkSchema.optional(),
  address: nonEmpty('address').optional(),
  legal: legalInfoSchema,
}) satisfies z.ZodType<ContactInfo>;

const levelLabelsSchema = z.strictObject({
  beginner: nonEmpty('levelLabels.beginner'),
  middle: nonEmpty('levelLabels.middle'),
  advanced: nonEmpty('levelLabels.advanced'),
});

const uiCopySchema = z.strictObject({
  skipToContent: nonEmpty('skipToContent'),
  mainNavLabel: nonEmpty('mainNavLabel'),
  mobileNavLabel: nonEmpty('mobileNavLabel'),
  menuLabel: nonEmpty('menuLabel'),
  breadcrumbsLabel: nonEmpty('breadcrumbsLabel'),
  homeLabel: nonEmpty('homeLabel'),
  chooseCourse: nonEmpty('chooseCourse'),
  allCourses: nonEmpty('allCourses'),
  moreDetails: nonEmpty('moreDetails'),
  relatedCoursesTitle: nonEmpty('relatedCoursesTitle'),
  subscribe: nonEmpty('subscribe'),
  readFaq: nonEmpty('readFaq'),
  allPlans: nonEmpty('allPlans'),
  marqueePause: nonEmpty('marqueePause'),
  askQuestion: nonEmpty('askQuestion'),
  writeTelegram: nonEmpty('writeTelegram'),
  writeEmail: nonEmpty('writeEmail'),
  aboutTabAbout: nonEmpty('aboutTabAbout'),
  aboutTabApproach: nonEmpty('aboutTabApproach'),
  aboutTabFormat: nonEmpty('aboutTabFormat'),
  firstLessonFree: nonEmpty('firstLessonFree'),
  freeLessonLabel: nonEmpty('freeLessonLabel'),
  freeLessonBadge: nonEmpty('freeLessonBadge'),
  lessonLabel: nonEmpty('lessonLabel'),
  lessonsLabel: nonEmpty('lessonsLabel'),
  levelLabel: nonEmpty('levelLabel'),
  formatLabel: nonEmpty('formatLabel'),
  durationLabel: nonEmpty('durationLabel'),
  priceLabel: nonEmpty('priceLabel'),
  priceTbd: nonEmpty('priceTbd'),
  perMonth: nonEmpty('perMonth'),
  perMonthShort: nonEmpty('perMonthShort'),
  levelLabels: levelLabelsSchema,
  courseOne: nonEmpty('courseOne'),
  courseFew: nonEmpty('courseFew'),
  courseMany: nonEmpty('courseMany'),
  directionOne: nonEmpty('directionOne'),
  directionFew: nonEmpty('directionFew'),
  directionMany: nonEmpty('directionMany'),
  lessonOne: nonEmpty('lessonOne'),
  lessonFew: nonEmpty('lessonFew'),
  lessonMany: nonEmpty('lessonMany'),
  catalogTitle: nonEmpty('catalogTitle'),
  shownCourses: nonEmpty('shownCourses'),
  ofCourses: nonEmpty('ofCourses'),
  allLevels: nonEmpty('allLevels'),
  descriptionTitle: nonEmpty('descriptionTitle'),
  lessonsCountLabel: nonEmpty('lessonsCountLabel'),
  accessSubscription: nonEmpty('accessSubscription'),
  firstLessonFreeNote: nonEmpty('firstLessonFreeNote'),
  searchLabel: nonEmpty('searchLabel'),
  searchPlaceholder: nonEmpty('searchPlaceholder'),
  categoryFilterLabel: nonEmpty('categoryFilterLabel'),
  allCategories: nonEmpty('allCategories'),
  filtersLabel: nonEmpty('filtersLabel'),
  applyFilter: nonEmpty('applyFilter'),
  resetFilter: nonEmpty('resetFilter'),
  nothingFound: nonEmpty('nothingFound'),
  nothingFoundHint: nonEmpty('nothingFoundHint'),
  coursesListLabel: nonEmpty('coursesListLabel'),
  categoriesListLabel: nonEmpty('categoriesListLabel'),
  tabsLabel: nonEmpty('tabsLabel'),
  tabInfo: nonEmpty('tabInfo'),
  tabProgram: nonEmpty('tabProgram'),
  tabInstructors: nonEmpty('tabInstructors'),
  tabReviews: nonEmpty('tabReviews'),
  programTitle: nonEmpty('programTitle'),
  mentorsEmptyTitle: nonEmpty('mentorsEmptyTitle'),
  mentorsEmptyText: nonEmpty('mentorsEmptyText'),
  reviewsEmptyTitle: nonEmpty('reviewsEmptyTitle'),
  reviewsEmptyText: nonEmpty('reviewsEmptyText'),
  reviewExampleLabel: nonEmpty('reviewExampleLabel'),
  reviewsExampleNote: nonEmpty('reviewsExampleNote'),
  faqTitle: nonEmpty('faqTitle'),
  faqListLabel: nonEmpty('faqListLabel'),
  contactsTitle: nonEmpty('contactsTitle'),
  contactsLead: nonEmpty('contactsLead'),
  contactChannelsTitle: nonEmpty('contactChannelsTitle'),
  requisitesTitle: nonEmpty('requisitesTitle'),
  emailLabel: nonEmpty('emailLabel'),
  telegramLabel: nonEmpty('telegramLabel'),
  addressLabel: nonEmpty('addressLabel'),
  legalNameLabel: nonEmpty('legalNameLabel'),
  legalStatus: nonEmpty('legalStatus'),
  innLabel: nonEmpty('innLabel'),
  notFoundCtaHome: nonEmpty('notFoundCtaHome'),
  footerRights: nonEmpty('footerRights'),
  footerNavLabel: nonEmpty('footerNavLabel'),
  footerNavTitle: nonEmpty('footerNavTitle'),
  footerSectionsTitle: nonEmpty('footerSectionsTitle'),
  errorMessage: nonEmpty('errorMessage'),
  retry: nonEmpty('retry'),
  mentorRoleTitle: nonEmpty('mentorRoleTitle'),
  mentorApplicationsTitle: nonEmpty('mentorApplicationsTitle'),
  mentorExperienceTitle: nonEmpty('mentorExperienceTitle'),
  mentorCoursesTitle: nonEmpty('mentorCoursesTitle'),
  mentorMoreLabel: nonEmpty('mentorMoreLabel'),
}) satisfies z.ZodType<UiCopy>;

const cmsUiCopySchema = z
  .object({
    ...uiCopySchema.shape,
    allPlans: nonEmpty('allPlans').optional(),
    marqueePause: nonEmpty('marqueePause').optional(),
    askQuestion: nonEmpty('askQuestion').optional(),
    menuLabel: nonEmpty('menuLabel').optional(),
    mentorRoleTitle: nonEmpty('mentorRoleTitle').optional(),
    mentorApplicationsTitle: nonEmpty('mentorApplicationsTitle').optional(),
    mentorExperienceTitle: nonEmpty('mentorExperienceTitle').optional(),
    mentorCoursesTitle: nonEmpty('mentorCoursesTitle').optional(),
    mentorMoreLabel: nonEmpty('mentorMoreLabel').optional(),
  })
  .transform((copy) => ({
    ...copy,
    allPlans: copy.allPlans ?? uiCopyFallbacks.allPlans,
    marqueePause: copy.marqueePause ?? uiCopyFallbacks.marqueePause,
    askQuestion: copy.askQuestion ?? uiCopyFallbacks.askQuestion,
    menuLabel: copy.menuLabel ?? uiCopyFallbacks.menuLabel,
    mentorRoleTitle: copy.mentorRoleTitle ?? uiCopyFallbacks.mentorRoleTitle,
    mentorApplicationsTitle:
      copy.mentorApplicationsTitle ?? uiCopyFallbacks.mentorApplicationsTitle,
    mentorExperienceTitle: copy.mentorExperienceTitle ?? uiCopyFallbacks.mentorExperienceTitle,
    mentorCoursesTitle: copy.mentorCoursesTitle ?? uiCopyFallbacks.mentorCoursesTitle,
    mentorMoreLabel: copy.mentorMoreLabel ?? uiCopyFallbacks.mentorMoreLabel,
  })) satisfies z.ZodType<UiCopy>;

export const siteSettingsSchema = z.strictObject({
  id: idSchema,
  brand: brandInfoSchema,
  nav: z.array(navGroupSchema).min(1),
  footerNav: z.array(navLinkSchema).min(1).optional(),
  footerSections: z.array(navLinkSchema).min(1).optional(),
  promo: promoBannerSchema,
  contacts: contactInfoSchema,
  ui: uiCopySchema,
  verification: verificationSchema,
  sourceRef: sourceRefSchema,
}) satisfies z.ZodType<SiteSettings>;

export const cmsSiteSettingsSchema = siteSettingsSchema.extend({
  ui: cmsUiCopySchema,
}) satisfies z.ZodType<SiteSettings>;

const coursePriceSchema = z.strictObject({
  amount: z.number().nonnegative(),
  currency: z.literal('RUB'),
  note: nonEmpty('note').optional(),
}) satisfies z.ZodType<CoursePrice>;

const planPriceSchema = z.strictObject({
  amount: z.number().nonnegative(),
  currency: z.literal('RUB'),
  period: z.literal('month'),
  note: nonEmpty('note').optional(),
}) satisfies z.ZodType<PlanPrice>;

export const faqItemSchema = z.strictObject({
  id: faqIdSchema,
  question: nonEmpty('question'),
  answer: nonEmpty('answer'),
  category: nonEmpty('category').optional(),
  group: nonEmpty('group').optional(),
  verification: verificationSchema,
  sourceRef: sourceRefSchema,
}) satisfies z.ZodType<FaqItem>;

const courseProgramModuleSchema = z.strictObject({
  title: nonEmpty('title'),
  topics: z.array(nonEmpty('topics[]')).min(1),
  durationMinutes: z.number().int().positive().optional(),
  isFree: z.boolean().optional(),
}) satisfies z.ZodType<CourseProgramModule>;

export const categorySchema = z.object({
  id: idSchema,
  slug: slugSchema,
  title: nonEmpty('title'),
  h1: nonEmpty('h1'),
  description: nonEmpty('description'),
  intro: nonEmpty('intro'),
  icon: nonEmpty('icon'),
  order: z.number().int().nonnegative(),
  seoTitle: nonEmpty('seoTitle'),
  seoDescription: nonEmpty('seoDescription'),
  keywords: z.array(nonEmpty('keywords[]')).min(1),
  verification: verificationSchema,
  updatedAt: isoDateSchema,
  sourceRef: sourceRefSchema,
}) satisfies z.ZodType<Category>;

const mentorLinkSchema = z.strictObject({
  label: nonEmpty('label'),
  href: hrefSchema,
});

const mentorApplicationSchema = z.strictObject({
  title: nonEmpty('title'),
  text: nonEmpty('text'),
});

const mentorApplicationsSchema = z.strictObject({
  intro: nonEmpty('applications.intro'),
  items: z.array(mentorApplicationSchema).min(1),
  outro: nonEmpty('applications.outro').optional(),
});

const mentorHighlightSchema = z.strictObject({
  title: nonEmpty('title'),
  text: nonEmpty('text'),
});

export const mentorSchema = z.strictObject({
  id: idSchema,
  name: nonEmpty('name'),
  role: nonEmpty('role'),
  bio: nonEmpty('bio'),
  roleParagraphs: z.array(nonEmpty('roleParagraphs[]')).min(1).optional(),
  applications: mentorApplicationsSchema.optional(),
  experience: z.array(nonEmpty('experience[]')).min(1).optional(),
  highlights: z.array(mentorHighlightSchema).min(1).optional(),
  topics: z.array(nonEmpty('topics[]')).min(1).optional(),
  courseSlugs: z.array(slugSchema).min(1).optional(),
  links: z.array(mentorLinkSchema).min(1).optional(),
  avatar: imageRefSchema,
  credentials: z.array(nonEmpty('credentials[]')).min(1).optional(),
  verification: verificationSchema,
  sourceRef: sourceRefSchema,
}) satisfies z.ZodType<Mentor>;

const ctaLinkSchema = z.strictObject({
  label: nonEmpty('label'),
  href: hrefSchema,
}) satisfies z.ZodType<CtaLink>;

export const pricingPlanSchema = z.strictObject({
  id: idSchema,
  title: nonEmpty('title'),
  description: nonEmpty('description'),
  price: planPriceSchema.nullable(),
  features: z
    .array(nonEmpty('features[]'))
    .min(1, 'features: список возможностей не может быть пустым'),
  cta: ctaLinkSchema,
  note: nonEmpty('note').optional(),
  verification: verificationSchema,
  sourceRef: sourceRefSchema,
}) satisfies z.ZodType<PricingPlan>;

export const reviewSchema = z.strictObject({
  id: idSchema,
  author: nonEmpty('author'),
  role: nonEmpty('role').optional(),
  text: nonEmpty('text'),
  rating: z.number().min(1).max(5).optional(),
  date: isoDateSchema.optional(),
  courseSlug: slugSchema,
  sourceUrl: nonEmpty('sourceUrl').optional(),
  verification: verificationSchema,
  sourceRef: sourceRefSchema,
}) satisfies z.ZodType<Review>;

export const articleSchema = z.strictObject({
  id: idSchema,
  slug: slugSchema,
  title: nonEmpty('title'),
  excerpt: nonEmpty('excerpt'),
  body: nonEmpty('body'),
  cover: contentImageSchema,
  publishedAt: isoDateSchema,
  updatedAt: isoDateSchema,
  seo: seoMetaSchema,
  verification: verificationSchema,
  sourceRef: sourceRefSchema,
}) satisfies z.ZodType<Article>;

const heroContentSchema = z
  .strictObject({
    eyebrow: nonEmpty('eyebrow').optional(),
    title: nonEmpty('title'),
    titleAccent: nonEmpty('titleAccent').optional(),
    titleNowrap: nonEmpty('titleNowrap').optional(),
    lead: nonEmpty('lead'),
  })
  .superRefine(checkTitleFragment) satisfies z.ZodType<HeroContent>;

const cmsHeroContentSchema = z
  .object({
    eyebrow: nonEmpty('eyebrow').optional(),
    title: nonEmpty('title'),
    titleAccent: nonEmpty('titleAccent').optional(),
    titleNowrap: nonEmpty('titleNowrap').optional(),
    lead: nonEmpty('lead'),
  })
  .superRefine(checkTitleFragment) satisfies z.ZodType<HeroContent>;

const sectionHeadingShape = {
  eyebrow: nonEmpty('eyebrow').optional(),
  title: nonEmpty('title'),
  titleAccent: nonEmpty('titleAccent').optional(),
  titleNowrap: nonEmpty('titleNowrap').optional(),
  lead: nonEmpty('lead').optional(),
};

const sectionHeadingSchema = z
  .strictObject(sectionHeadingShape)
  .superRefine(checkTitleFragment);

const pageSectionItemSchema = z.strictObject({
  title: nonEmpty('title'),
  text: nonEmpty('text'),
}) satisfies z.ZodType<PageSectionItem>;

const pageSectionSchema = z
  .strictObject({
    ...sectionHeadingShape,
    id: idSchema,
    text: nonEmpty('text').optional(),
    items: z.array(pageSectionItemSchema).min(1).optional(),
  })
  .superRefine(checkTitleFragment) satisfies z.ZodType<PageSection>;

const assetPathSchema = z
  .string()
  .regex(
    /^\/assets\/[a-z0-9][a-z0-9/_-]*\.(?:svg|png|webp)$/,
    'src: путь к файлу из public/assets',
  );
const iconPathSchema = z
  .string()
  .regex(/^\/assets\/icons\/[a-z0-9-]+\.svg$/, 'icon: путь к SVG из public/assets/icons');
const sectionImageSchema = z.strictObject({
  src: assetPathSchema,
  alt: z.string().optional(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
}) satisfies z.ZodType<SectionImage>;

const contentSectionBaseShape = {
  id: idSchema,
  eyebrow: nonEmpty('eyebrow').optional(),
  title: nonEmpty('title'),
  lead: nonEmpty('lead').optional(),
  image: sectionImageSchema.optional(),
  cta: ctaLinkSchema.optional(),
};

const contentTextBlockSchema = z.strictObject({
  heading: nonEmpty('heading').optional(),
  html: nonEmpty('html'),
});

const contentTextSectionSchema = z.strictObject({
  ...contentSectionBaseShape,
  kind: z.literal('text'),
  icon: iconPathSchema.optional(),
  group: nonEmpty('group').optional(),
  paragraphs: z.array(contentTextBlockSchema).min(1),
}) satisfies z.ZodType<ContentTextSection>;

const contentCardItemSchema = z
  .strictObject({
    title: nonEmpty('title'),
    text: nonEmpty('text'),
    href: hrefSchema.optional(),
    icon: iconPathSchema.optional(),
    image: sectionImageSchema.optional(),
  })
  .superRefine((item, ctx) => {
    if (!item.icon && !item.image) {
      ctx.addIssue({
        code: 'custom',
        message: 'cards[]: нужна иконка или картинка',
        path: ['icon'],
      });
    }
  });

const contentCardsSectionSchema = z.strictObject({
  ...contentSectionBaseShape,
  kind: z.literal('cards'),
  items: z.array(contentCardItemSchema).min(3).max(6),
  note: nonEmpty('note').optional(),
}) satisfies z.ZodType<ContentCardsSection>;

const contentStepItemSchema = z.strictObject({
  title: nonEmpty('title'),
  text: nonEmpty('text'),
  image: sectionImageSchema.optional(),
});

const contentStepsSectionSchema = z.strictObject({
  ...contentSectionBaseShape,
  kind: z.literal('steps'),
  items: z.array(contentStepItemSchema).min(1),
}) satisfies z.ZodType<ContentStepsSection>;

const contentCompareRowSchema = z.strictObject({
  label: nonEmpty('label'),
  values: z.array(nonEmpty('values[]')).min(1),
});

const contentCompareSectionSchema = z
  .strictObject({
    ...contentSectionBaseShape,
    kind: z.literal('compare'),
    columns: z.array(z.string()).min(2),
    rows: z.array(contentCompareRowSchema).min(1),
    note: nonEmpty('note').optional(),
  })
  .superRefine((section, ctx) => {
    const expected = section.columns.length - 1;
    section.rows.forEach((row, index) => {
      if (row.values.length !== expected) {
        ctx.addIssue({
          code: 'custom',
          message: `values: нужно ${expected} значений по числу колонок без первой`,
          path: ['rows', index, 'values'],
        });
      }
    });
  }) satisfies z.ZodType<ContentCompareSection>;

const contentFaqItemSchema = z.strictObject({
  id: nonEmpty('id').optional(),
  question: nonEmpty('question'),
  answer: nonEmpty('answer'),
  category: nonEmpty('category').optional(),
  group: nonEmpty('group').optional(),
}) satisfies z.ZodType<FaqQuestion>;

const contentFaqSectionSchema = z.strictObject({
  ...contentSectionBaseShape,
  kind: z.literal('faq'),
  items: z.array(contentFaqItemSchema).min(1),
}) satisfies z.ZodType<ContentFaqSection>;

const contentSectionSchema = z.discriminatedUnion('kind', [
  contentTextSectionSchema,
  contentCardsSectionSchema,
  contentStepsSectionSchema,
  contentCompareSectionSchema,
  contentFaqSectionSchema,
]) satisfies z.ZodType<ContentSection>;

export const courseSchema = z.object({
  id: idSchema,
  slug: slugSchema,
  title: nonEmpty('title'),
  titleAccent: nonEmpty('titleAccent').optional(),
  summary: nonEmpty('summary'),
  description: nonEmpty('description'),
  categoryIds: z.array(nonEmpty('categoryIds[]')).min(1),
  format: z.enum(COURSE_FORMATS),
  level: z.enum(['beginner', 'middle', 'advanced']),
  duration: z.number().int().positive().nullable().optional(),
  price: coursePriceSchema.nullable(),
  cover: contentImageSchema,
  mentorIds: z.array(nonEmpty('mentorIds[]')),
  program: z.array(courseProgramModuleSchema).min(1, 'program: программа не может быть пустой'),
  programTitle: nonEmpty('programTitle').optional(),
  programLead: nonEmpty('programLead').optional(),
  instructorLead: nonEmpty('instructorLead').optional(),
  outcomes: z.array(nonEmpty('outcomes[]')).min(1).optional(),
  sections: z.array(contentSectionSchema).min(1).optional(),
  seo: seoMetaSchema,
  faq: z.array(faqItemSchema).min(1, 'faq: нужен хотя бы один вопрос'),
  keywords: z.array(nonEmpty('keywords[]')).min(1),
  lessonCount: z.number().int().positive(),
  totalMinutes: z.number().int().positive(),
  order: z.number().int().nonnegative(),
  updatedAt: isoDateSchema,
  verification: verificationSchema,
  sourceRef: sourceRefSchema,
})
  .superRefine(checkTitleFragment) satisfies z.ZodType<Course>;


const featureItemSchema = z.strictObject({
  title: nonEmpty('title'),
  text: nonEmpty('text'),
  image: imageRefSchema.optional(),
});

const featuresSectionSchema = z
  .strictObject({
    ...sectionHeadingShape,
    items: z.array(featureItemSchema).min(1),
    image: imageRefSchema.optional(),
  })
  .superRefine(checkTitleFragment);

const aboutSectionSchema = z
  .strictObject({
    ...sectionHeadingShape,
    items: z.array(featureItemSchema).min(1),
    cta: ctaLinkSchema.optional(),
  })
  .superRefine(checkTitleFragment) satisfies z.ZodType<AboutSection>;

const counterItemSchema = z.strictObject({
  value: nonEmpty('value'),
  label: nonEmpty('label'),
});

const countersSectionSchema = z
  .strictObject({
    ...sectionHeadingShape,
    items: z.array(counterItemSchema).min(1),
  })
  .superRefine(checkTitleFragment) satisfies z.ZodType<CountersSection>;

const teachersSectionSchema = z
  .strictObject({
    ...sectionHeadingShape,
    cta: ctaLinkSchema,
  })
  .superRefine(checkTitleFragment) satisfies z.ZodType<TeachersSection>;

const stepItemSchema = z.strictObject({
  title: nonEmpty('title'),
  description: nonEmpty('description'),
  image: imageRefSchema.optional(),
}) satisfies z.ZodType<StepItem>;

const stepsSectionSchema = z
  .strictObject({
    ...sectionHeadingShape,
    items: z.array(stepItemSchema).min(1),
  })
  .superRefine(checkTitleFragment);

const faqSectionSchema = z
  .strictObject({
    ...sectionHeadingShape,
    items: z.array(faqItemSchema).min(1),
    image: imageRefSchema.optional(),
  })
  .superRefine(checkTitleFragment);

const newsContentSchema = z
  .strictObject({
    ...sectionHeadingShape,
    text: nonEmpty('news.text'),
  })
  .superRefine(checkTitleFragment);

const testimonialsSectionSchema = z
  .strictObject({
    ...sectionHeadingShape,
    text: nonEmpty('testimonials.text'),
    cta: ctaLinkSchema.optional(),
    secondary: ctaLinkSchema.optional(),
  })
  .superRefine(checkTitleFragment) satisfies z.ZodType<TestimonialsSection>;

const ctaSectionSchema = z
  .strictObject({
    title: nonEmpty('title'),
    titleAccent: nonEmpty('titleAccent').optional(),
    lead: nonEmpty('lead').optional(),
    label: nonEmpty('label'),
    href: hrefSchema,
  })
  .superRefine(checkTitleFragment);

export const pageContentSchema = z.object({
  id: idSchema,
  route: z
    .string()
    .regex(
      ROUTE_PATTERN,
      'route: маршрут начинается и заканчивается слешем, только латиница в нижнем регистре, цифры и дефисы',
    ),
  hero: heroContentSchema,
  categories: sectionHeadingSchema.optional(),
  courses: sectionHeadingSchema.optional(),
  about: aboutSectionSchema.optional(),
  counters: countersSectionSchema.optional(),
  teachers: teachersSectionSchema.optional(),
  features: featuresSectionSchema.optional(),
  steps: stepsSectionSchema.optional(),
  pricing: sectionHeadingSchema.optional(),
  faq: faqSectionSchema.optional(),
  news: newsContentSchema.optional(),
  testimonials: testimonialsSectionSchema.optional(),
  cta: ctaSectionSchema.optional(),
  sections: z.array(z.union([contentSectionSchema, pageSectionSchema])).min(1).optional(),
  seo: seoMetaSchema,
  updatedAt: isoDateSchema,
  verification: verificationSchema,
  sourceRef: sourceRefSchema,
}) satisfies z.ZodType<PageContent>;

const cmsCountersSectionSchema = z
  .strictObject({
    ...countersSectionSchema.shape,
    title: nonEmpty('title').optional(),
  })
  .superRefine((value, ctx) => {
    if (value.title) {
      checkTitleFragment({ title: value.title, titleAccent: value.titleAccent, titleNowrap: value.titleNowrap }, ctx);
    }
  })
  .transform((section) => ({ ...section, title: section.title ?? '' })) satisfies z.ZodType<CountersSection>;

export const cmsPageContentSchema = z.object({
  ...pageContentSchema.shape,
  hero: cmsHeroContentSchema,
  counters: cmsCountersSectionSchema.optional(),
}) satisfies z.ZodType<PageContent>;

export const contentBundleSchema = z.strictObject({
  site: siteSettingsSchema,
  pages: z.array(pageContentSchema).min(1),
  courses: z.array(courseSchema).min(1),
  categories: z.array(categorySchema).min(1),
  pricing: z.array(pricingPlanSchema).min(1),
  faq: z.array(faqItemSchema).min(1),
  mentors: z.array(mentorSchema),
  reviews: z.array(reviewSchema),
  articles: z.array(articleSchema),
}) satisfies z.ZodType<ContentBundle>;

function duplicateValues(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) duplicates.add(value);
    seen.add(value);
  }
  return [...duplicates];
}

function checkUnique(values: readonly string[], path: string, issues: string[]): void {
  for (const value of duplicateValues(values)) {
    issues.push(`${path}: повторяется значение "${value}"`);
  }
}

function checkVerifiedSource(
  path: string,
  verification: Verification,
  sourceRef: string | undefined,
  issues: string[],
): void {
  if (verification === 'verified' && (!sourceRef || sourceRef.trim().length === 0)) {
    issues.push(`${path}.sourceRef: для записи со статусом verified обязателен источник`);
  }
}

function checkSeoSource(path: string, seo: SeoMeta, issues: string[]): void {
  checkVerifiedSource(path, seo.verification, seo.sourceRef, issues);
}

const COLLECTION_KEYS = new Set([
  'pages',
  'courses',
  'categories',
  'pricing',
  'faq',
  'mentors',
  'reviews',
  'articles',
]);

function recordLabel(data: ContentBundle, collection: string, index: number): string | null {
  const lists = data as unknown as Record<string, unknown>;
  const list = lists[collection];
  if (!Array.isArray(list)) return null;
  const entry: unknown = list[index];
  if (!entry || typeof entry !== 'object') return null;
  const record = entry as Record<string, unknown>;
  for (const key of ['slug', 'route', 'id', 'title']) {
    const value = record[key];
    if (typeof value === 'string' && value.trim().length > 0) return value;
  }
  return null;
}

function formatSchemaPath(path: PropertyKey[], data: ContentBundle): string {
  if (path.length === 0) return 'bundle';
  const parts = path.map(String);
  const collection = parts[0];
  const index = Number(parts[1]);
  if (
    collection &&
    parts.length >= 2 &&
    COLLECTION_KEYS.has(collection) &&
    Number.isInteger(index) &&
    index >= 0
  ) {
    const label = recordLabel(data, collection, index);
    const rest = parts.slice(2);
    if (label) {
      return `${collection}[${label}]${rest.length > 0 ? `.${rest.join('.')}` : ''}`;
    }
  }
  return parts.join('.');
}

export function validateContent(data: ContentBundle): void {
  const parsed = contentBundleSchema.safeParse(data);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => {
        return `- ${formatSchemaPath(issue.path, data)}: ${issue.message}`;
      })
      .join('\n');
    throw new Error(`Контент не прошёл проверку схем:\n${details}`);
  }

  const bundle = parsed.data;
  const issues: string[] = [];

  checkUnique(
    bundle.categories.map((category) => category.id),
    'categories.id',
    issues,
  );
  checkUnique(
    bundle.categories.map((category) => category.slug),
    'categories.slug',
    issues,
  );
  checkUnique(
    bundle.courses.map((course) => course.id),
    'courses.id',
    issues,
  );
  checkUnique(
    bundle.courses.map((course) => course.slug),
    'courses.slug',
    issues,
  );
  checkUnique(
    bundle.pages.map((page) => page.id),
    'pages.id',
    issues,
  );
  checkUnique(
    bundle.pages.map((page) => page.route),
    'pages.route',
    issues,
  );
  checkUnique(
    bundle.pricing.map((plan) => plan.id),
    'pricing.id',
    issues,
  );
  checkUnique(
    bundle.faq.map((item) => item.id),
    'faq.id',
    issues,
  );
  checkUnique(
    bundle.faq.map((item) => item.question.trim().toLowerCase()),
    'faq.question',
    issues,
  );
  checkUnique(
    bundle.mentors.map((mentor) => mentor.id),
    'mentors.id',
    issues,
  );
  checkUnique(
    bundle.reviews.map((review) => review.id),
    'reviews.id',
    issues,
  );
  checkUnique(
    bundle.articles.map((article) => article.id),
    'articles.id',
    issues,
  );
  checkUnique(
    bundle.articles.map((article) => article.slug),
    'articles.slug',
    issues,
  );

  const categoryIds = new Set(bundle.categories.map((category) => category.id));
  const categorySlugs = new Set(bundle.categories.map((category) => category.slug));
  const courseSlugs = new Set(bundle.courses.map((course) => course.slug));
  const mentorIds = new Set(bundle.mentors.map((mentor) => mentor.id));

  checkVerifiedSource('site', bundle.site.verification, bundle.site.sourceRef, issues);
  const brandParts = bundle.site.brand.parts;
  if (`${brandParts.lead}${brandParts.accent}${brandParts.tail}` !== bundle.site.brand.name) {
    issues.push('site.brand.parts: части логотипа не складываются в название бренда');
  }
  for (const page of bundle.pages) {
    checkVerifiedSource(`pages.${page.route}`, page.verification, page.sourceRef, issues);
    checkSeoSource(`pages.${page.route}.seo`, page.seo, issues);
  }

  for (const category of bundle.categories) {
    checkVerifiedSource(
      `categories.${category.slug}`,
      category.verification,
      category.sourceRef,
      issues,
    );
  }

  for (const course of bundle.courses) {
    const path = `courses.${course.slug}`;
    checkVerifiedSource(path, course.verification, course.sourceRef, issues);
    checkSeoSource(`${path}.seo`, course.seo, issues);
    for (const item of course.faq) {
      checkVerifiedSource(`${path}.faq.${item.id}`, item.verification, item.sourceRef, issues);
    }
    for (const categoryId of course.categoryIds) {
      if (!categoryIds.has(categoryId)) {
        issues.push(`${path}.categoryIds: категория "${categoryId}" не найдена`);
      }
    }
    for (const mentorId of course.mentorIds) {
      if (!mentorIds.has(mentorId)) {
        issues.push(`${path}.mentorIds: ментор "${mentorId}" не найден`);
      }
    }
    if (course.lessonCount !== course.program.length) {
      issues.push(
        `${path}.lessonCount: указано ${course.lessonCount}, в программе ${course.program.length} уроков`,
      );
    }
    const durations = course.program.map((module) => module.durationMinutes);
    if (durations.every((value): value is number => typeof value === 'number')) {
      const total = durations.reduce((sum, value) => sum + value, 0);
      if (course.totalMinutes !== total) {
        issues.push(
          `${path}.totalMinutes: указано ${course.totalMinutes}, сумма длительностей уроков ${total}`,
        );
      }
    }
  }

  for (const plan of bundle.pricing) {
    checkVerifiedSource(`pricing.${plan.id}`, plan.verification, plan.sourceRef, issues);
  }

  for (const item of bundle.faq) {
    checkVerifiedSource(`faq.${item.id}`, item.verification, item.sourceRef, issues);
    if (
      item.category &&
      item.category !== 'general' &&
      !categorySlugs.has(item.category) &&
      !courseSlugs.has(item.category)
    ) {
      issues.push(`faq.${item.id}.category: неизвестная категория "${item.category}"`);
    }
  }

  for (const mentor of bundle.mentors) {
    checkVerifiedSource(`mentors.${mentor.id}`, mentor.verification, mentor.sourceRef, issues);
    for (const slug of mentor.courseSlugs ?? []) {
      if (!courseSlugs.has(slug)) {
        issues.push(`mentors.${mentor.id}.courseSlugs: курс «${slug}» не найден`);
      }
    }
  }
  for (const review of bundle.reviews) {
    checkVerifiedSource(`reviews.${review.id}`, review.verification, review.sourceRef, issues);
    if (!courseSlugs.has(review.courseSlug)) {
      issues.push(`reviews.${review.id}.courseSlug: курс «${review.courseSlug}» не найден`);
    }
    if (review.verification === 'verified' && !review.sourceUrl) {
      issues.push(
        `reviews.${review.id}.sourceUrl: для записи со статусом verified обязателен источник`,
      );
    }
    if (review.verification === 'draft' && (review.sourceUrl || review.sourceRef)) {
      issues.push(`reviews.${review.id}: у черновика не должно быть sourceUrl и sourceRef`);
    }
  }
  for (const article of bundle.articles) {
    checkVerifiedSource(
      `articles.${article.slug}`,
      article.verification,
      article.sourceRef,
      issues,
    );
    checkSeoSource(`articles.${article.slug}.seo`, article.seo, issues);
  }

  if (issues.length > 0) {
    throw new Error(
      `Контент не прошёл проверку:\n${issues.map((issue) => `- ${issue}`).join('\n')}`,
    );
  }
}
