export const theme = {
  name: 'framo-light',
  colors: {
    background: '#f7f5ff',
    foreground: '#16132b',
    card: '#ffffff',
    cardForeground: '#16132b',
    popover: '#ffffff',
    popoverForeground: '#16132b',
    primary: '#6754e9',
    primaryHover: '#5a48d8',
    primaryActive: '#4a3bb5',
    primaryForeground: '#ffffff',
    primaryInk: '#4f3dc9',
    secondary: '#16132b',
    ink: '#16132b',
    onInk: '#f4f2ff',
    onInkMuted: '#adabbb',
    stage: '#e7e3ff',
    mutedForeground: '#56516e',
    soft: '#56516e',
    tertiary: '#b1b3ff',
    quaternary: '#a9caff',
    accent: '#ffbd14',
    accentForeground: '#16132b',
    hot: '#ffbd14',
    destructive: '#b42318',
    destructiveForeground: '#ffffff',
    border: '#e2ddf5',
    line: '#e2ddf5',
    controlBorder: '#7c75a6',
    ring: '#6754e9',
    focusOnDark: '#ffbd14',
    focusOnAccent: '#16132b',
  },
  typography: {
    family: 'Inter',
    displayFamily: 'Unbounded',
    fallback: "'Inter Fallback', system-ui, sans-serif",
    displayFallback: "'Unbounded Fallback', 'Inter Fallback', system-ui, sans-serif",
    files: {
      display: '/fonts/unbounded-cyrillic-latin.woff2',
      body: '/fonts/inter-cyrillic-latin.woff2',
    },
    scale: {
      hero: 'clamp(2.625rem, 1.575rem + 4.3vw, 5.18125rem)',
      pageTitle: 'clamp(1.75rem, 9.1vw, 5rem)',
      h2: 'clamp(2rem, 1.257rem + 3.048vw, 4rem)',
      h3: 'clamp(1.375rem, 1.25rem + 0.4vw, 1.5625rem)',
      lead: 'clamp(1.075rem, 1rem + 0.5vw, 1.25rem)',
      leadSection: 'clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)',
      body: '1rem',
      prose: 'clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)',
      counter: 'clamp(2.125rem, 1.37rem + 3.3vw, 4.5rem)',
      small: '1rem',
    },
    weights: {
      display: '400 800',
      body: '400 700',
      heading: 400,
      emphasis: 600,
      logo: 800,
    },
    lineHeights: {
      hero: 1.02,
      pageTitle: 1.06,
      h2: 1.0406,
      h3: 1.2,
      lead: 1.6,
      body: 1.625,
      prose: 1.7,
      counter: 1.5,
    },
    letterSpacing: {
      hero: '-0.055em',
      pageTitle: '-0.05em',
      h2: '-0.045em',
      body: '-0.01em',
      eyebrow: '0.12em',
    },
    heroBreakpoints: {
      wide: '82.9px',
      mobile: '42px',
    },
  },
  spacing: {
    '3xs': '0.25rem',
    '2xs': '0.5rem',
    xs: '0.75rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
    '2xl': '4rem',
    section: '160px',
    sectionMobile: '100px',
    sectionFluid: 'calc(clamp(5rem, 10vw, 8rem) * 1.25)',
    sectionSplit: '96px',
    sectionSplitMobile: '60px',
    sectionSplitFluid: 'calc(clamp(5rem, 10vw, 8rem) * 0.75)',
    head: 'clamp(2.5rem, 1.5rem + 3vw, 4.5rem)',
    pageHeroTop: 'clamp(2.5rem, 1.3rem + 4.4vw, 5.25rem)',
    container: 'min(80rem, 1320px)',
    content: '1200px',
    gutter: 'clamp(1.25rem, 5vw, 2.5rem)',
  },
  radii: {
    input: '15px',
    control: '15px',
    chip: '24px',
    card: '30px',
    stage: '42px',
    sm: '15px',
    md: '18px',
    lg: '24px',
    xl: '30px',
    '2xl': '42px',
    pill: '9999px',
    full: '9999px',
  },
  shadows: {
    soft: '0 1px 2px rgb(22 19 43 / 0.06), 0 8px 24px -12px rgb(22 19 43 / 0.12)',
    card: '0 1px 2px rgb(22 19 43 / 0.06), 0 8px 24px -12px rgb(22 19 43 / 0.12)',
    hover: '0 8px 20px -10px rgb(22 19 43 / 0.12)',
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },
  viewports: {
    mobile: 360,
    compact: 390,
    wide: 1440,
  },
  motion: {
    duration: {
      fast: '150ms',
      base: '200ms',
      slow: '800ms',
      reveal: '1100ms',
      counter: '2000ms',
    },
    easing: {
      standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
      out: 'cubic-bezier(0.22, 1, 0.36, 1)',
    },
    revealShift: '32px',
    stagger: '110ms',
    marqueeSpeed: '22-36px/s',
  },
} as const;

export type Theme = typeof theme;

export type RecipeRoute =
  | '/'
  | '/courses/'
  | '/courses/[slug]/'
  | '/pricing/'
  | '/faq/'
  | '/about/'
  | '/mentors/'
  | '/contacts/'
  | '/404/';

export interface RecipeSection {
  section: string;
  variant: string;
  constraints?: string;
}

export const recipe: Record<RecipeRoute, readonly RecipeSection[]> = {
  '/': [
    { section: 'hero', variant: 'glow-marquee', constraints: 'H1 82.9/42, сцена 42, 2 вертикальные ленты' },
    { section: 'categories', variant: 'card-grid' },
    { section: 'featured-courses', variant: 'insight-grid' },
    { section: 'about', variant: 'stage-panel' },
    { section: 'counters', variant: 'ink-panel' },
    { section: 'teachers', variant: 'bio-card' },
    { section: 'steps', variant: 'steps-line', constraints: 'id="steps"' },
    { section: 'features', variant: 'stage-panel' },
    { section: 'pricing', variant: 'plan-cards', constraints: '2 карточки, от 768px' },
    { section: 'testimonials', variant: 'review-wall' },
    { section: 'faq', variant: 'accordion', constraints: 'первый открыт, FAQPage' },
    { section: 'news', variant: 'callout' },
    { section: 'cta', variant: 'hot-panel' },
  ],
  '/courses/': [
    { section: 'page-hero', variant: 'page-head' },
    {
      section: 'catalog',
      variant: 'filters-search-grid',
      constraints: 'фильтры и поиск над сеткой 3/2/1, 6 карточек, client:visible',
    },
    { section: 'content-sections', variant: 'compare-text-faq' },
  ],
  '/courses/[slug]/': [
    { section: 'page-hero', variant: 'page-head' },
    {
      section: 'course-hero',
      variant: 'cover-details-tabs',
      constraints: 'cover 16:7 radius 42, details 4 cols, anchors info/program/instructors/reviews',
    },
    {
      section: 'course-info',
      variant: 'prose',
      constraints: 'включает ContentSections и FAQ курса',
    },
    { section: 'course-program', variant: 'lesson-cards' },
    { section: 'course-instructors', variant: 'bio-card' },
    { section: 'course-reviews', variant: 'notice' },
    { section: 'related-courses', variant: 'insight-grid', constraints: 'до 3 курсов' },
  ],
  '/pricing/': [
    { section: 'page-hero', variant: 'page-head' },
    {
      section: 'pricing',
      variant: 'plan-cards',
      constraints: '2 карточки light/ink, CTA внизу, от 768px',
    },
    { section: 'content-sections', variant: 'compare-cards-text-faq' },
    { section: 'cta', variant: 'hot-panel' },
  ],
  '/faq/': [
    { section: 'page-hero', variant: 'page-head' },
    {
      section: 'faq',
      variant: 'accordion',
      constraints: 'первый открыт, FAQPage',
    },
  ],
  '/about/': [
    { section: 'page-hero', variant: 'page-head', constraints: 'иллюстрация figure' },
    { section: 'counters', variant: 'ink-panel' },
    { section: 'content-sections', variant: 'text-cards-faq', constraints: 'карточка руководителя after about-team' },
    { section: 'cta', variant: 'hot-panel', constraints: 'сетка направлений' },
  ],
  '/mentors/': [
    { section: 'page-hero', variant: 'page-head' },
    { section: 'content-sections', variant: 'text-cards' },
    { section: 'cta', variant: 'hot-panel' },
  ],
  '/contacts/': [
    { section: 'page-hero', variant: 'page-head' },
    { section: 'content-sections', variant: 'cards-text', constraints: 'почта, Telegram и факты без формы' },
    { section: 'cta', variant: 'hot-panel' },
  ],
  '/404/': [
    { section: 'page-hero', variant: 'centered-page-head', constraints: 'H1 72/36, noindex' },
    { section: 'not-found', variant: 'error-404', constraints: 'декоративная 404, CTA' },
  ],
};
export type KitLayer = 'shared' | 'entities' | 'features' | 'widgets' | 'layouts' | 'pages';

export interface KitItem {
  name: string;
  path: string;
  layer: KitLayer;
  variants?: readonly string[];
  props?: Readonly<Record<string, readonly string[]>>;
  usedIn?: readonly string[];
}

export type Kit = KitItem[];

export const kit: Kit = [
  {
    name: 'Badge',
    path: 'src/shared/ui/badge/Badge.tsx',
    layer: 'shared',
    variants: ['soft', 'accent', 'ink'],
    usedIn: ['LessonItem'],
  },
  {
    name: 'Breadcrumbs',
    path: 'src/shared/ui/breadcrumbs/Breadcrumbs.astro',
    layer: 'shared',
    usedIn: ['PageHero'],
  },
  {
    name: 'Button',
    path: 'src/shared/ui/button/Button.tsx',
    layer: 'shared',
    variants: ['primary', 'dark', 'outline', 'sm', 'md', 'pill'],
    usedIn: ['LinkButton'],
  },
  {
    name: 'Container',
    path: 'src/shared/ui/container/Container.astro',
    layer: 'shared',
    usedIn: ['/404/', '/courses/', 'AboutSection', 'CategoriesSection', 'ContentSections', 'CountersSection', 'CourseHero', 'CtaSection', 'FaqSection', 'FeaturedCoursesSection', 'FeaturesSection', 'HeroSection', 'NewsSection', 'PageHero', 'PricingSection', 'RelatedCoursesSection', 'SiteFooter', 'StepsSection', 'TeachersSection', 'TestimonialsSection'],
  },
  {
    name: 'Eyebrow',
    path: 'src/shared/ui/eyebrow/Eyebrow.astro',
    layer: 'shared',
    usedIn: ['AboutSection', 'CountersSection', 'FeaturesSection', 'HeroSection', 'SectionHeader', 'TestimonialsSection'],
  },
  {
    name: 'FramedImage',
    path: 'src/shared/ui/framed-image/FramedImage.astro',
    layer: 'shared',
    usedIn: ['ContentCards', 'ContentText'],
  },
  {
    name: 'Icon',
    path: 'src/shared/ui/icon/Icon.astro',
    layer: 'shared',
    usedIn: ['AboutSection', 'Breadcrumbs', 'CatalogGrid', 'CatalogSearch', 'CategoryCard', 'CourseCard', 'CourseHero', 'CourseInstructorsSection', 'CourseReviewsSection', 'FaqRow', 'FeaturesSection', 'LessonItem', 'LinkButton', 'MobileMenu', 'PlanCard', 'SiteFooter', 'SiteHeader'],
  },
  {
    name: 'Input',
    path: 'src/shared/ui/input/Input.tsx',
    layer: 'shared',
    usedIn: [],
  },
  {
    name: 'Label',
    path: 'src/shared/ui/label/Label.tsx',
    layer: 'shared',
    usedIn: [],
  },
  {
    name: 'LinkButton',
    path: 'src/shared/ui/link-button/LinkButton.astro',
    layer: 'shared',
    variants: ['primary', 'dark', 'outline', 'sm', 'md', 'pill'],
    usedIn: ['/404/', 'AboutSection', 'ContentCards', 'ContentCompare', 'ContentFaq', 'ContentSteps', 'ContentTextContent', 'CourseCard', 'CourseHero', 'CourseInstructorsSection', 'CtaSection', 'HeroSection', 'LeadMentorCard', 'MobileMenu', 'PlanCard', 'SiteHeader', 'TeachersSection', 'TestimonialsSection'],
  },
  {
    name: 'Logo',
    path: 'src/shared/ui/logo/Logo.astro',
    layer: 'shared',
    usedIn: ['SiteFooter', 'SiteHeader'],
  },
  {
    name: 'PageHero',
    path: 'src/shared/ui/page-hero/PageHero.astro',
    layer: 'shared',
    usedIn: ['/404/', '/about/', '/contacts/', '/courses/', '/courses/[slug]/', '/faq/', '/mentors/', '/pricing/'],
  },
  {
    name: 'Prose',
    path: 'src/shared/ui/prose/Prose.astro',
    layer: 'shared',
    usedIn: ['SeoText'],
  },
  {
    name: 'SectionHeader',
    path: 'src/shared/ui/section-header/SectionHeader.astro',
    layer: 'shared',
    variants: ['left', 'center'],
    usedIn: ['CategoriesSection', 'ContentCards', 'ContentCompare', 'ContentFaq', 'ContentSteps', 'ContentText', 'ContentTextContent', 'FaqSection', 'FeaturedCoursesSection', 'NewsSection', 'PricingSection', 'RelatedCoursesSection', 'StepsSection', 'TeachersSection'],
  },
  {
    name: 'Section',
    path: 'src/shared/ui/section/Section.astro',
    layer: 'shared',
    props: {
      background: ['background', 'card', 'stage', 'ink', 'hot'],
      spacing: ['default', 'both'],
    },
    usedIn: ['/404/', '/courses/', 'AboutSection', 'CategoriesSection', 'ContentSections', 'CountersSection', 'CourseHero', 'CtaSection', 'FaqSection', 'FeaturedCoursesSection', 'FeaturesSection', 'NewsSection', 'PricingSection', 'RelatedCoursesSection', 'StepsSection', 'TeachersSection', 'TestimonialsSection'],
  },
  {
    name: 'TitleParts',
    path: 'src/shared/ui/heading/TitleParts.astro',
    layer: 'shared',
    usedIn: ['AboutSection', 'CtaSection', 'HeroSection', 'PageHero', 'SectionHeader'],
  },
  {
    name: 'SkipLink',
    path: 'src/shared/ui/skip-link/SkipLink.astro',
    layer: 'shared',
    usedIn: ['BaseLayout'],
  },
  {
    name: 'CategoryCard',
    path: 'src/entities/category-card/CategoryCard.astro',
    layer: 'entities',
    usedIn: ['CategoriesSection'],
  },
  {
    name: 'CourseCard',
    path: 'src/entities/course-card/CourseCard.astro',
    layer: 'entities',
    usedIn: ['CatalogGrid', 'FeaturedCoursesSection', 'RelatedCoursesSection'],
  },
  {
    name: 'FaqRow',
    path: 'src/entities/faq-row/FaqRow.astro',
    layer: 'entities',
    usedIn: ['FaqAccordion'],
  },
  {
    name: 'LessonItem',
    path: 'src/entities/lesson-item/LessonItem.astro',
    layer: 'entities',
    usedIn: ['CourseProgramSection'],
  },
  {
    name: 'LeadMentorCard',
    path: 'src/entities/mentor-card/LeadMentorCard.astro',
    layer: 'entities',
    usedIn: ['/about/', 'CourseInstructorsSection', 'TeachersSection'],
  },
  {
    name: 'MentorMedia',
    path: 'src/entities/mentor-card/MentorMedia.astro',
    layer: 'entities',
    usedIn: ['/about/', 'CourseInstructorsSection', 'LeadMentorCard', 'TeachersSection'],
  },
  {
    name: 'PlanCard',
    path: 'src/entities/plan-card/PlanCard.astro',
    layer: 'entities',
    variants: ['light', 'ink'],
    usedIn: ['PricingSection'],
  },
  {
    name: 'ReviewCard',
    path: 'src/entities/review-card/ReviewCard.astro',
    layer: 'entities',
    usedIn: ['TestimonialsSection'],
  },
  {
    name: 'SeoText',
    path: 'src/entities/seo-text/SeoText.astro',
    layer: 'entities',
    usedIn: ['ContentTextContent', 'CourseInfoSection'],
  },
  {
    name: 'StepItem',
    path: 'src/entities/step-item/StepItem.astro',
    layer: 'entities',
    usedIn: ['ContentSteps', 'StepsSection'],
  },
  {
    name: 'CatalogFilter',
    path: 'src/features/catalog-filter/CatalogFilter.tsx',
    layer: 'features',
    usedIn: ['/courses/'],
  },
  {
    name: 'CatalogSearch',
    path: 'src/features/catalog-filter/CatalogSearch.astro',
    layer: 'features',
    usedIn: ['/courses/'],
  },
  {
    name: 'CourseTabsNav',
    path: 'src/features/course-tabs-nav/CourseTabsNav.astro',
    layer: 'features',
    usedIn: ['/courses/[slug]/'],
  },
  {
    name: 'FaqAccordion',
    path: 'src/features/faq-accordion/FaqAccordion.astro',
    layer: 'features',
    usedIn: ['ContentFaq', 'CourseInfoSection', 'FaqSection'],
  },
  {
    name: 'MobileMenu',
    path: 'src/features/mobile-menu/MobileMenu.astro',
    layer: 'features',
    usedIn: ['SiteHeader'],
  },
  {
    name: 'CatalogGrid',
    path: 'src/widgets/catalog-grid/CatalogGrid.astro',
    layer: 'widgets',
    usedIn: ['/courses/'],
  },
  {
    name: 'ContentSections',
    path: 'src/widgets/content-sections/ContentSections.astro',
    layer: 'widgets',
    usedIn: ['/about/', '/contacts/', '/courses/', '/courses/[slug]/', '/mentors/', '/pricing/'],
  },
  {
    name: 'ContentSectionBody',
    path: 'src/widgets/content-sections/ContentSectionBody.astro',
    layer: 'widgets',
    usedIn: ['ContentSections'],
  },
  {
    name: 'ContentText',
    path: 'src/widgets/content-sections/ContentText.astro',
    layer: 'widgets',
    usedIn: ['ContentSectionBody'],
  },
  {
    name: 'ContentTextContent',
    path: 'src/widgets/content-sections/ContentTextContent.astro',
    layer: 'widgets',
    usedIn: ['ContentText'],
  },
  {
    name: 'ContentTextGroup',
    path: 'src/widgets/content-sections/ContentTextGroup.astro',
    layer: 'widgets',
    usedIn: ['ContentSections'],
  },
  {
    name: 'ContentCards',
    path: 'src/widgets/content-sections/ContentCards.astro',
    layer: 'widgets',
    usedIn: ['ContentSectionBody'],
  },
  {
    name: 'ContentCompare',
    path: 'src/widgets/content-sections/ContentCompare.astro',
    layer: 'widgets',
    usedIn: ['ContentSectionBody'],
  },
  {
    name: 'ContentFaq',
    path: 'src/widgets/content-sections/ContentFaq.astro',
    layer: 'widgets',
    usedIn: ['ContentSectionBody'],
  },
  {
    name: 'ContentSteps',
    path: 'src/widgets/content-sections/ContentSteps.astro',
    layer: 'widgets',
    usedIn: ['ContentSectionBody'],
  },
  {
    name: 'CategoriesSection',
    path: 'src/widgets/categories-section/CategoriesSection.astro',
    layer: 'widgets',
    usedIn: ['/'],
  },
  {
    name: 'AboutSection',
    path: 'src/widgets/about-section/AboutSection.astro',
    layer: 'widgets',
    usedIn: ['/'],
  },
  {
    name: 'CountersSection',
    path: 'src/widgets/counters-section/CountersSection.astro',
    layer: 'widgets',
    usedIn: ['/', '/about/'],
  },
  {
    name: 'TeachersSection',
    path: 'src/widgets/teachers-section/TeachersSection.astro',
    layer: 'widgets',
    usedIn: ['/'],
  },
  {
    name: 'CourseHero',
    path: 'src/widgets/course-hero/CourseHero.astro',
    layer: 'widgets',
    usedIn: ['/courses/[slug]/'],
  },
  {
    name: 'CourseInfoSection',
    path: 'src/widgets/course-info-section/CourseInfoSection.astro',
    layer: 'widgets',
    usedIn: ['/courses/[slug]/'],
  },
  {
    name: 'CourseInstructorsSection',
    path: 'src/widgets/course-instructors-section/CourseInstructorsSection.astro',
    layer: 'widgets',
    usedIn: ['/courses/[slug]/'],
  },
  {
    name: 'CourseProgramSection',
    path: 'src/widgets/course-program-section/CourseProgramSection.astro',
    layer: 'widgets',
    usedIn: ['/courses/[slug]/'],
  },
  {
    name: 'CourseReviewsSection',
    path: 'src/widgets/course-reviews-section/CourseReviewsSection.astro',
    layer: 'widgets',
    usedIn: ['/courses/[slug]/'],
  },
  {
    name: 'CtaSection',
    path: 'src/widgets/cta-section/CtaSection.astro',
    layer: 'widgets',
    usedIn: ['/', '/about/', '/contacts/', '/mentors/', '/pricing/'],
  },
  {
    name: 'FaqSection',
    path: 'src/widgets/faq-section/FaqSection.astro',
    layer: 'widgets',
    usedIn: ['/', '/faq/'],
  },
  {
    name: 'FeaturedCoursesSection',
    path: 'src/widgets/featured-courses-section/FeaturedCoursesSection.astro',
    layer: 'widgets',
    usedIn: ['/'],
  },
  {
    name: 'FeaturesSection',
    path: 'src/widgets/features-section/FeaturesSection.astro',
    layer: 'widgets',
    usedIn: ['/'],
  },
  {
    name: 'HeroSection',
    path: 'src/widgets/hero-section/HeroSection.astro',
    layer: 'widgets',
    usedIn: ['/'],
  },
  {
    name: 'NewsSection',
    path: 'src/widgets/news-section/NewsSection.astro',
    layer: 'widgets',
    usedIn: ['/'],
  },
  {
    name: 'PricingSection',
    path: 'src/widgets/pricing-section/PricingSection.astro',
    layer: 'widgets',
    usedIn: ['/', '/pricing/'],
  },
  {
    name: 'RelatedCoursesSection',
    path: 'src/widgets/related-courses-section/RelatedCoursesSection.astro',
    layer: 'widgets',
    usedIn: ['/courses/[slug]/'],
  },
  {
    name: 'SiteFooter',
    path: 'src/widgets/site-footer/SiteFooter.astro',
    layer: 'widgets',
    usedIn: ['PageLayout'],
  },
  {
    name: 'SiteHeader',
    path: 'src/widgets/site-header/SiteHeader.astro',
    layer: 'widgets',
    usedIn: ['PageLayout'],
  },
  {
    name: 'StepsSection',
    path: 'src/widgets/steps-section/StepsSection.astro',
    layer: 'widgets',
    usedIn: ['/'],
  },
  {
    name: 'TestimonialsSection',
    path: 'src/widgets/testimonials-section/TestimonialsSection.astro',
    layer: 'widgets',
    usedIn: ['/'],
  },
  {
    name: 'BaseLayout',
    path: 'src/layouts/BaseLayout.astro',
    layer: 'layouts',
    usedIn: ['PageLayout'],
  },
  {
    name: 'PageLayout',
    path: 'src/layouts/PageLayout.astro',
    layer: 'layouts',
    usedIn: ['/', '/404/', '/about/', '/contacts/', '/courses/', '/courses/[slug]/', '/faq/', '/mentors/', '/pricing/'],
  },
];
