# Кит компонентов

Инвентарь и правила использования. Источник — фактические файлы `src/shared/ui`,
`src/entities`, `src/features`, `src/widgets`, `src/layouts`; сверка с `kit` в
`src/shared/theme/manifest.ts` — в конце документа. Полное дерево и методика подсчёта — в
[STRUCTURE.md](../../STRUCTURE.md).

## Состав и счёт

Компонентные файлы (`.astro`/`.tsx`) без маршрутных файлов, страниц `_views`, `index.ts`,
данных иконок и конфигов:

| Слой | Папок | Файлов компонентов | Уникальных имён |
|---|---:|---:|---:|
| `shared/ui` | 15 | 16 | 15 (`Icon` — две реализации) |
| `entities` | 10 | 12 | 12 (`mentor-card` — 3 компонента в одной папке) |
| `features` | 4 | 5 | 5 (`CatalogFilter` и `CatalogSearch` в одной папке) |
| `widgets` | 26 | 27 | 27 (`HeroSection` и `HeroLessonsChart` в одной папке) |
| `layouts` | — (2 файла слоя) | 2 | 2 |
| **Итого** | **55 папок** | **62 файла** | **61 имя** |

У всех 55 папок слоёв `shared/ui`, `entities`, `features`, `widgets` есть публичный вход
`index.ts`. `Icon` имеет две реализации (`Icon.astro` и `Icon.tsx`) и считается одним
именем. `CatalogSearch` и `HeroLessonsChart` — отдельные компоненты в общих папках с
`CatalogFilter` и `HeroSection`; `LeadMentorCard`, `LeadMentorProfile` и `MentorMedia` —
отдельные компоненты в папке `entities/mentor-card`. Удалённые в редизайне
`Card`, `IconBadge`, `FeatureCard` и неиспользуемые примитивы из кита убраны. Требование
«не менее 50 переиспользуемых компонентов» выполнено.

## shared/ui

| Компонент | Путь | Варианты / пропсы | Где используется |
|---|---|---|---|
| Badge | `src/shared/ui/badge/Badge.tsx` | `variant`: `soft`, `outline`, `highlight`, `accent`; экспорт `badgeVariants` | `LessonItem` (бейдж «Бесплатно») |
| Breadcrumbs | `src/shared/ui/breadcrumbs/Breadcrumbs.astro` | `items`, `ariaLabel`, `class`; иконка home и шевроны | `PageHero` |
| Button | `src/shared/ui/button/Button.tsx` | `variant`: `default`, `secondary`, `outline`, `ghost`, `highlight`; `size`: `sm`, `md`, `lg`, `pill`, `icon`; `asChild`; экспорт `buttonVariants` | `CatalogFilter` (поиск и сброс); `buttonVariants` — также в `LinkButton` |
| Container | `src/shared/ui/container/Container.astro` | `as`, `id`, `class`; `max-w-[var(--container-page)]` (1320px), `px-3` (12px) | Страницы и секции |
| Eyebrow | `src/shared/ui/eyebrow/Eyebrow.astro` | `text` или слот; `size`: `default` (38px), `hero` (40px); иконка `spark` | `HeroSection`, `SectionHeader` |
| Icon | `src/shared/ui/icon/Icon.astro`, `Icon.tsx`, `icons.ts` | `name` (21 иконка), `size` (24), `strokeWidth` (1.8), `ariaHidden`, `label`; React-версия имеет тот же API | Astro-компоненты; React-версия — `CatalogFilter`; `index.ts` экспортирует React `Icon` |
| Input | `src/shared/ui/input/Input.tsx` | все пропсы `<input>`, `type="text"` по умолчанию; `h-12`, `rounded-sm`, `border-input`, `aria-invalid` | `CatalogFilter` |
| Label | `src/shared/ui/label/Label.tsx` | Radix Label, все пропсы; `text-sm`, `font-medium` | `CatalogFilter` |
| LinkButton | `src/shared/ui/link-button/LinkButton.astro` | `href`, `variant`/`size` из `buttonVariants`, `external`, `target`, `rel`, `ariaLabel`, `id`, `arrow` | `AboutSection`, `ContactsContent`, `CourseCard`, `CourseHero`, `CourseInstructorsSection`, `CtaSection`, `FeaturedCoursesSection`, `HeroSection`, `LeadMentorCard`, `MobileMenu`, `NewsSection`, `NotFoundPage`, `PlanCard`, `SiteHeader`, `TeachersSection`, `TestimonialsSection` |
| Logo | `src/shared/ui/logo/Logo.astro` | Текстовый логотип-ссылка: `href`, `brand` (`BrandInfo` с частями `lead`/`accent`/`tail`), `tone`: `default`/`inverse`, `size`: `header`/`footer`, `class`; растровый `/assets/brand/logo-pokodim-480.png` используется только в JSON-LD `Organization` | `SiteHeader`, `SiteFooter` |
| PageHero | `src/shared/ui/page-hero/PageHero.astro` | `title`, `lead?`, `breadcrumbs?`, `breadcrumbsLabel`, `titleNowrap?` (подстрока H1 без переноса), `class`; H1 48px, затем крошки и лид; фон `bg-hero-rays`; `min-h-[444px]` (≤767 — 407) | Все внутренние страницы, включая курс и 404 |
| Prose | `src/shared/ui/prose/Prose.astro` | `as`: `div`/`article`/`section`, `class`; типографика HTML | Через `SeoText` в `SeoSection`, `CourseInfoSection` |
| Section | `src/shared/ui/section/Section.astro` | `as`, `id`, `class`; `tone`: `default`/`muted`/`ink`/`none`; `spacing`: `default`/`tight`/`top`/`bottom`/`none` | Виджеты и `CoursesPage`/`NotFoundPage` |
| SectionHeader | `src/shared/ui/section-header/SectionHeader.astro` | `eyebrow`, `title`, `lead`, `align`: `left`/`center`, `as`: `h2`/`h3`, `titleId`, `titleNowrap?` (подстрока заголовка без переноса), `class`, слот `actions` | `AboutContent`, `AboutSection`, `CategoriesSection`, `FeaturedCoursesSection`, `FeaturesSection`, `NewsSection`, `StepsSection`, `TeachersSection`, `TestimonialsSection` |
| SkipLink | `src/shared/ui/skip-link/SkipLink.astro` | `href`, `label`, `class`; цель `min-h-11` | `BaseLayout` |

## entities

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CategoryCard | `src/entities/category-card/CategoryCard.astro` | Карточка направления: 201×237, padding 29, radius 16, 7 тонов (первый — `#56755e`), иконка 40px, номер-круг 30px, ссылка на `/courses/?category=`; `data-category-slug` | `CategoriesSection` |
| ContactChannel | `src/entities/contact-channel/ContactChannel.astro` | Канал связи: иконка 50×50, подпись, значение, ссылка или текст, примечание; `as` div/li, `flush`; текстовая ссылка значения — `min-h-6` | `ContactsContent` |
| CourseCard | `src/entities/course-card/CourseCard.astro` | Карточка курса: обложка 414/236, направление и уровень, H3, нижний блок на `secondary` с ценой, уроками/длительностью, «Первый урок бесплатно», CTA `size="sm"` (44px); `data-course-card`, `data-course-slug`, `data-course-category`; `priority` | `FeaturedCoursesSection`, `CatalogGrid`, `RelatedCoursesSection` |
| FaqRow | `src/entities/faq-row/FaqRow.astro` | Один вопрос на нативном `details`/`summary`; блок radius 14, открытый — `bg-primary`, иконка-круг 35px | `FaqAccordion` |
| LessonItem | `src/entities/lesson-item/LessonItem.astro` | Урок программы: номер, название, темы, длительность, бейдж «Бесплатно» (`Badge variant="highlight"`) | `CourseProgramSection` |
| LeadMentorCard | `src/entities/mentor-card/LeadMentorCard.astro` | Карточка руководителя: фото, роль, имя, био, темы, highlights и CTA; `variant`: `feature`/`compact`, `showHighlights`, `linkLabel`, `headingLevel`, `href` | `AboutContent`, `CourseInstructorsSection`, `TeachersSection` |
| LeadMentorProfile | `src/entities/mentor-card/LeadMentorProfile.astro` | Расширенный профиль руководителя на `/mentors/`: фото, роль, имя, био, темы, «Опыт», блоки «Роль», «Где применяется», ссылки и курсы направления | `MentorsContent` |
| MentorMedia | `src/entities/mentor-card/MentorMedia.astro` | Изображение из `avatar`: `width`/`height`, `loading`/`decoding`, `object-cover`, hover-zoom | `LeadMentorCard`, `LeadMentorProfile` |
| PlanCard | `src/entities/plan-card/PlanCard.astro` | Карточка тарифа `data-plan-card`/`data-plan-id`: название, цена или «Стоимость уточняется», описание, кнопка, преимущества (список внутри), примечание; `variant`: `default` (тёмная кнопка) / `accent` (зелёная кнопка); радиус 18, `bg-secondary`, padding 24/40×36 | `PricingSection` |
| ReviewCard | `src/entities/review-card/ReviewCard.astro` | Карточка отзыва: `review`, `courseTitle`, `ui`; `data-review-card`/`data-review-status`: видимая метка «Пример отзыва» (`ui.reviewExampleLabel`) у `draft`, текст, подпись автора и курса; без звёзд и чисел | `TestimonialsSection` |
| SeoText | `src/entities/seo-text/SeoText.astro` | HTML в `Prose`, опциональная ARIA-метка | `CourseInfoSection`, `SeoSection` |
| StepItem | `src/entities/step-item/StepItem.astro` | Шаг: круг 420px на ≥1400 (пастельные тона, пунктирное кольцо), ниже — карточка radius 16; `overlap`, номер, иконка | `StepsSection` |

## features

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CatalogFilter | `src/features/catalog-filter/CatalogFilter.tsx` | React-остров `client:visible`: `QueryClient` (`staleTime` 300000, `refetchOnWindowFocus: false`), ключ `['courses', { q, category, level }]`, фильтрация из `state.ts`, синхронизация URL (`replaceState`), GET-форма, панели поиска/направлений/уровня, кнопка поиска (`Button size="icon"`) и сброс (`Button asChild variant="outline"`) | `CoursesPage` |
| CatalogSearch | `src/features/catalog-filter/CatalogSearch.astro` | Astro-тулбар каталога: счётчик `[data-catalog-count]` и GET-форма 367×50; inline JSON `#catalog-filter-data`; лёгкий скрипт на `state.ts` (поиск, URL, событие `catalog:state`) | `CoursesPage` |
| CourseTabsNav | `src/features/course-tabs-nav/CourseTabsNav.astro` | Якорная навигация по 4 разделам курса; активная первая ссылка; горизонтальная прокрутка | `CoursePage` |
| FaqAccordion | `src/features/faq-accordion/FaqAccordion.astro` | Список `FaqRow`; `openFirst`, `name`, `ariaLabel` | `FaqSection`, `CourseInfoSection` |
| MobileMenu | `src/features/mobile-menu/MobileMenu.astro` | Нативное меню на `details` + скрипт: `aria-expanded`, `aria-label`, блокировка прокрутки, focus trap, Escape с возвратом фокуса, клик вне, закрытие по ссылке; `tone`: `default`/`inverse`; цели `size-11`/`min-h-12` | `SiteHeader` (скрыто на ≥1200) |

Общая логика каталога — `src/features/catalog-filter/state.ts`: типы, `LEVELS`,
`readCatalogState`, `filterCourses`, `syncCatalogUrl`, `dispatchCatalogState`,
`applyCatalogDom`, `normalize`, `levelFromParam`.

## widgets

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| AboutContent | `src/widgets/about-content/AboutContent.astro` | `/about/`: блок «О школе» с вкладками на radio, счётчики, 3 карточки навыков, карточка руководителя Дениса Митрофанова, затем слот CTA | `AboutPage` |
| AboutSection | `src/widgets/about-section/AboutSection.astro` | Секция о школе на главной: `bg-hero-rays`, коллаж из `scene-about-web-designing.svg`, `scene-about-app-development.svg`, `scene-about-machine-learning.svg`, 3 пункта, CTA | `HomePage` |
| CatalogGrid | `src/widgets/catalog-grid/CatalogGrid.astro` | Сетка карточек каталога и пустое состояние `[data-catalog-empty]` | `CoursesPage` |
| CategoriesSection | `src/widgets/categories-section/CategoriesSection.astro` | Лента направлений `scroll-rail` с `snap-x` | `HomePage` |
| ContactsContent | `src/widgets/contacts-content/ContactsContent.astro` | `/contacts/`: карточка помощи (7), каналы (5), реквизиты; кнопки mailto и Telegram; формы нет | `ContactsPage` |
| CountersSection | `src/widgets/counters-section/CountersSection.astro` | Тёмно-зелёная панель `bg-band` (radius 24/30) с фоном `counters-waves.webp` и градиентным оверлеем: белые числа до 60px (≤1199 — до 45), три точки, стеклянная pill-подпись 34px; сетка 2/3/5 | `HomePage` |
| CourseHero | `src/widgets/course-hero/CourseHero.astro` | Обложка, карточка деталей с 5 фактами, цена и CTA, слот контента (категория, H2, табы, панели) | `CoursePage` |
| CourseInfoSection | `src/widgets/course-info-section/CourseInfoSection.astro` | «О курсе»: описание, SEO-текст, FAQ курса | `CoursePage` |
| CourseInstructorsSection | `src/widgets/course-instructors-section/CourseInstructorsSection.astro` | Блок «Руководитель» курса: карточка Дениса Митрофанова (`LeadMentorCard`, `showHighlights={false}`), ссылка на `/mentors/#denis-mitrofanov`; fallback — нейтральная панель | `CoursePage` |
| CourseProgramSection | `src/widgets/course-program-section/CourseProgramSection.astro` | Программа из `LessonItem` | `CoursePage` |
| CourseReviewsSection | `src/widgets/course-reviews-section/CourseReviewsSection.astro` | Нейтральный блок отзывов | `CoursePage` |
| CtaSection | `src/widgets/cta-section/CtaSection.astro` | Тёмная полоса `band`: сетка направлений (если переданы), заголовок, текст, кнопки; проп `ui` не принимает | `HomePage`, `AboutPage` |
| FaqSection | `src/widgets/faq-section/FaqSection.astro` | Секция FAQ: контейнер 1080px, скрытый заголовок по `hideHeading`, `FaqAccordion`, опциональная ссылка «Все вопросы» | `FaqPage` |
| FeaturedCoursesSection | `src/widgets/featured-courses-section/FeaturedCoursesSection.astro` | Подборка курсов сеткой и кнопка «Все курсы (N)» | `HomePage` |
| FeaturesSection | `src/widgets/features-section/FeaturesSection.astro` | Split с иллюстрацией `color-app-development.svg`, круглой плашкой и pill-пунктами | `HomePage` |
| HeroSection | `src/widgets/hero-section/HeroSection.astro` | Hero-3 главной: фон `bg-hero-rays`, волна, H1, CTA, `hero-robot.svg`, карточка графика и бейдж | `HomePage` |
| HeroLessonsChart | `src/widgets/hero-section/HeroLessonsChart.astro` | SVG-график уроков по курсам (столбцы + кривая), `role="img"` и `ariaLabel` | `HeroSection` |
| MentorsContent | `src/widgets/mentors-content/MentorsContent.astro` | `/mentors/`: расширенный профиль Дениса Митрофанова (`LeadMentorProfile`) | `MentorsPage` |
| NewsSection | `src/widgets/news-section/NewsSection.astro` | Нейтральный блок новостей на `secondary` со ссылками на каталог и FAQ | `HomePage` |
| PricingSection | `src/widgets/pricing-section/PricingSection.astro` | Пропсы `plans` (список `PricingPlan`), `ui`, `featuresTitle`; список тарифов: две карточки `PlanCard` одной высоты в сетке `max-w-[856px]`, от 768px в два столбца; у второй `variant="accent"` — зелёная кнопка | `PricingPage` |
| RelatedCoursesSection | `src/widgets/related-courses-section/RelatedCoursesSection.astro` | До 3 похожих курсов | `CoursePage` |
| SeoSection | `src/widgets/seo-section/SeoSection.astro` | SEO-текст (`max-w-[1000px]`) в `SeoText` | `CoursesPage` |
| SiteFooter | `src/widgets/site-footer/SiteFooter.astro` | Футер: мятный фон, линия 5px, 4 колонки, «Полезные ссылки» (5, включая «Руководитель» → `/mentors/`), контакты, реквизиты; ссылки `min-h-11`; формы подписки нет | `PageLayout` |
| SiteHeader | `src/widgets/site-header/SiteHeader.astro` | Шапка: `variant="default"` (промо 45px + ряд 88px) и `variant="floating"` (плавающая зелёная); меню на `details`, поиск-ссылка 47px, CTA, `MobileMenu` (скрыт на ≥1200); скрипт `is-compact` при прокрутке > 250px | `PageLayout` |
| StepsSection | `src/widgets/steps-section/StepsSection.astro` | Секция `id="steps"` с шагами-кругами (≥1400) и карточками ниже; проп `ui` не принимает | `HomePage` |
| TeachersSection | `src/widgets/teachers-section/TeachersSection.astro` | Блок руководителя: карточка Дениса Митрофанова (`LeadMentorCard`), CTA «Подробнее о Денисе»; fallback — нейтральная панель | `HomePage` |
| TestimonialsSection | `src/widgets/testimonials-section/TestimonialsSection.astro` | Пропсы `reviews`, `courses`, `ui` и заголовки/CTA; лента карточек отзывов `ReviewCard` из `src/content/reviews.ts` (6 черновых примеров с видимой меткой «Пример отзыва»); ключи `ui`: `reviewExampleLabel`, `reviewsExampleNote`, `reviewPrevLabel`, `reviewNextLabel`; при пустом списке — прежняя нейтральная панель на `secondary` с CTA; на экране от 1000px лента стартует со средней позиции, на узком — с первой карточки | `HomePage` |

## layouts

| Компонент | Путь | Назначение |
|---|---|---|
| BaseLayout | `src/layouts/BaseLayout.astro` | HTML-каркас: `lang="ru"`, мета, OG/Twitter, JSON-LD, preload двух Inter, `theme-color: #618169`, skip-link, слоты header/main/footer |
| PageLayout | `src/layouts/PageLayout.astro` | `BaseLayout` + `SiteHeader` (`headerVariant`: `default`/`floating`) + `SiteFooter` |

`src/pages/_views/*.astro` (9 файлов) — композиции страниц, не входят в кит.

## Соответствие рецепту

| Секция рецепта | Компоненты |
|---|---|
| hero (`hero-3`) | `HeroSection`, `HeroLessonsChart`, `Eyebrow`, `LinkButton` |
| categories (`scroll-rail`) | `CategoriesSection`, `CategoryCard`, `SectionHeader` |
| featured-courses (`card-grid`) | `FeaturedCoursesSection`, `CourseCard`, `LinkButton` |
| about (`collage-split`) | `AboutSection`, `SectionHeader`, `LinkButton` |
| counters (`stat-row`) | `CountersSection` |
| teachers (`lead-card`) | `TeachersSection`, `AboutContent`, `LeadMentorCard`, `SectionHeader`, `LinkButton` |
| steps (`step-circles`) | `StepsSection`, `StepItem`, `SectionHeader` |
| cta (`brand-band`) | `CtaSection`, `LinkButton` |
| features (`pill-split`) | `FeaturesSection`, `Icon`, `SectionHeader` |
| testimonials (`review-rail`) | `TestimonialsSection`, `ReviewCard`, `SectionHeader`, `LinkButton` |
| news (`notice`) | `NewsSection`, `SectionHeader`, `LinkButton` |
| page-hero (`compact`/`breadcrumb`) | `PageHero`, `Breadcrumbs` |
| catalog-sidebar (`filter-panel`) | `CatalogFilter`, `Input`, `Label`, `Button`, `Icon` |
| catalog-grid (`card-grid`) | `CatalogSearch`, `CatalogGrid`, `CourseCard`, `Icon` |
| seo (`editorial`) | `SeoSection`, `SeoText`, `Prose` |
| course-hero (`cover-overlap`) | `CourseHero`, `CourseInfoSection`, `CourseProgramSection`, `CourseInstructorsSection`, `CourseReviewsSection`, `CourseTabsNav` |
| course-tabs (`tabs`) | `CourseTabsNav` |
| course-info (`prose`) | `CourseInfoSection`, `SeoText`, `Prose`, `FaqAccordion`, `FaqRow` |
| course-program (`list`) | `CourseProgramSection`, `LessonItem`, `Badge` |
| course-instructors (`card`) | `CourseInstructorsSection`, `LeadMentorCard`, `LinkButton` |
| course-reviews (`notice`) | `CourseReviewsSection` |
| related-courses (`card-grid`) | `RelatedCoursesSection`, `CourseCard` |
| pricing (`two-plan-cards`) | `PricingSection`, `PlanCard` |
| faq (`accordion`) | `FaqSection`, `FaqAccordion`, `FaqRow` |
| about (`split-tabs`) | `AboutContent`, `SectionHeader`, `Icon`, `LinkButton` |
| about-features (`feature-icons`) | `AboutContent`, `Icon` |
| contacts (`card-split`) | `ContactsContent`, `ContactChannel`, `LinkButton`, `Icon` |
| mentors-content (`profile`) | `MentorsContent`, `LeadMentorProfile` |
| not-found (`error-404`) | `PageHero`, `Section`, `Container`, `LinkButton` |

## Варианты базовых примитивов

### Button и LinkButton

- База: `inline-flex`, `cursor-pointer`, `items-center`, `justify-center`, `gap-2`,
  `whitespace-nowrap`, `rounded-full`, `font-semibold`, `transition-colors duration-200
  ease-out`, `focus-visible:ring-2 ring-ring ring-offset-2`,
  `disabled:pointer-events-none disabled:opacity-50`.
- `variant`: `default` — `bg-primary text-primary-foreground`, hover `primary-hover`,
  active `primary-active`; `secondary` — `bg-secondary text-secondary-foreground`, hover
  `accent`/`accent-foreground`; `outline` — рамка `border-border`, hover `primary`;
  `ghost` — прозрачный, hover `secondary`; `highlight` — `bg-card text-primary`, hover
  `highlight`/`accent-foreground`.
- `size`: `sm` 44px/px-5/14px, `md` 48px/px-6/16px, `lg` 56px/px-8/18px, `pill`
  62px/px-9/20px, `icon` 48×48.
- `Button`: `asChild` через Radix Slot; `type="button"` по умолчанию; используется в
  `CatalogFilter` (поиск и сброс).
- `LinkButton`: те же классы на `<a>`; `external` ставит `target="_blank"` и
  `rel="noopener noreferrer"`; `arrow` добавляет иконку `arrow-right` со сдвигом 2px при
  hover. `LinkButton` — основная кнопка-ссылка во всех секциях.

### Badge

- База: `inline-flex`, `rounded-full`, `px-3 py-1`, `text-xs`, `font-semibold`.
- Варианты: `soft` и `accent` — `bg-accent text-accent-foreground`; `outline` — рамка
  `border-border`; `highlight` — `bg-highlight text-highlight-foreground`. На страницах
  применяется `<Badge variant="highlight">` в `LessonItem`.

### Input и Label

- `Input`: `h-12` (48px), `rounded-sm` (14px), `border-input`, `bg-card`, `px-4`,
  `text-base`, `placeholder:text-muted-foreground`, фокус — `ring-2 ring-ring`,
  `aria-invalid` — `border-destructive` и `ring-destructive/30`.
- `Label`: Radix Label, `text-sm`, `font-medium`, `peer-disabled` стили.

### Остальные составные

- `Section`: `tone` и `spacing`; `SectionHeader`: `align`, `as`, слот действий.
- `PageHero`: `title`, `lead`, `breadcrumbs`, `breadcrumbsLabel`. `Prose`: `as` и `class`.
- `Container`: `as`, без вариантов. `Eyebrow`: `size` `default`/`hero`.
- `Card`, `IconBadge` и `FeatureCard` удалены в редизайне #114 и в ките отсутствуют.

## Правила добавления компонента

1. Определите слой: примитив без домена — `shared/ui`; элемент домена — `entities`;
   пользовательское действие — `features`; секция страницы — `widgets`; каркас — `layouts`.
2. Заведите отдельную папку с доменным именем (`CourseCard`, `FaqAccordion`,
   `CatalogFilter`), без `Block1`, `Wrapper`, `ComponentX`.
3. Используйте токены темы: цвета, радиусы, тени, шрифты, отступы, motion — из CSS-переменных
   и Tailwind-утилит. Не хардкодьте HEX, радиусы и тени вне `manifest.ts`/`global.css`.
4. Тексты и подписи берите из `src/content/*`/`UiCopy` через пропсы; в разметке не должно
   быть пользовательских литералов.
5. В папке компонента обязателен `index.ts`: для Astro-компонента —
   `export { default } from './Name.astro'`; для React-примитива — именованные экспорты, как
   в `badge`, `button`, `input`. Импорт может идти через `index.ts` или напрямую к
   `.astro`-файлу; проверка FSD смотрит слой и слайс, а не способ импорта.
6. Интерактив — только если без него нельзя: сначала `details`/`summary`, якоря, нативная
   форма; остров — с `client:visible` или `client:idle`, без `client:load`/`client:only`.
7. Обеспечьте доступность: семантический тег, видимый фокус, `aria-*` только по
   необходимости, цель ≥ 44×44 (в проекте `min-h-11`, `size-11`), клавиатура,
   `prefers-reduced-motion`.
8. Не используйте эмодзи, glassmorphism, тяжёлые тени, стоковые фото, чужие логотипы.
9. Обновите `STRUCTURE.md`, `docs/design/kit.md`, при необходимости `recipe.md` и
   `manifest.ts` (`kit`). Проверьте, что счёт компонентов остаётся ≥ 50 и совпадает с
   инвентарём.
10. Прогоните `npm run lint` (ESLint + `check:fsd`), `npm run typecheck`, `npm run build`,
    `npm run budget`, `npm run seo:check`; для интерактивных изменений — `npm run lhci`.

`ReviewCard` (`src/entities/review-card/ReviewCard.astro`) создан для ленты отзывов на
главной; записи отзывов сейчас черновые, с видимой меткой «Пример отзыва», без имён, фото,
звёзд и чисел. `ArticleCard`, рейтинги и звёзды не созданы: нет подтверждённых данных.
Появятся данные — появятся и сущности по этим правилам.

## Сверка с `kit` манифеста

`kit` содержит 61 запись и 61 уникальное имя: `shared` — 15, `entities` — 12,
`features` — 5, `widgets` — 27, `layouts` — 2. Все пути в `kit` существуют; удалённые
компоненты (`Card`, `IconBadge`, `FeatureCard`, `CourseFacts`, `RoleTrackCard`, `StatCard`,
`ContactChannels`, `RoleTracksSection`, `Divider`, `Field`, `ImageFrame`, `LinkArrow`,
`StatItem`, `TagList`, `VisuallyHidden`) из кита убраны. Фактический инвентарь — 55 папок,
62 файла, 61 уникальное имя; он совпадает с `kit` один в один (61 = 61).

`usedIn` пересобраны по фактическим импортам: `Badge` — `LessonItem`; `Button` —
`CatalogFilter` и `LinkButton` (через `buttonVariants`); `Logo` — `SiteFooter`,
`SiteHeader`; `Icon` — 22 потребителя, включая React-версию в `CatalogFilter`
(`StepsSection` передаёт `IconName` в `StepItem` и `Icon` не импортирует); `PageHero`
— маршруты от `/courses/` до `/404/`; `SectionHeader`/`Section`/`Container` — виджеты и
`CoursesPage`/`NotFoundPage`; `LinkButton` — 16 потребителей. Запись `Icon` ведёт на
`Icon.astro`, при этом React-версия `Icon.tsx` — публичный вход `shared/ui/icon` для
`CatalogFilter`; `CatalogSearch` и `HeroLessonsChart` учтены отдельными именами.
`recipe` соответствует логическому порядку секций: на `/courses/[slug]/` табы и панели
вложены в `CourseHero`, на `/contacts/` реквизиты входят в секцию `contacts`, на `/about/`
порядок — `about`, `counters`, `about-features`, `teachers`, `cta`.

Документация сверена с текущим манифестом; код и манифест этим воркером не правились.
