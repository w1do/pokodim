# Кит компонентов

Инвентарь и правила использования. Источник — фактические файлы `src/shared/ui`,
`src/entities`, `src/features`, `src/widgets`, `src/layouts`; сверка с `kit` в
`src/shared/theme/manifest.ts` — в конце документа. Полное дерево и методика подсчёта — в
[STRUCTURE.md](../../STRUCTURE.md).

## Состав и счёт

По методике из `STRUCTURE.md`: компонентные файлы (`.astro`/`.tsx`) без маршрутных файлов,
страниц `_views`, `index.ts`, данных иконок и конфигов.

| Слой | Папок | Файлов | Уникальных имён |
|---|---:|---:|---:|
| `shared/ui` | 24 | 25 | 24 |
| `entities` | 12 | 12 | 12 |
| `features` | 5 | 5 | 5 |
| `widgets` | 23 | 23 | 23 |
| `layouts` | — (2 файла слоя) | 2 | 2 |
| **Итого** | **64 папки** | **67 файлов** | **66** |

Требование «не менее 50 переиспользуемых компонентов» выполнено. У всех 64 папок есть
публичный вход `index.ts`. `Icon` имеет две реализации (`Icon.astro`, `Icon.tsx`) и
считается одним именем. `Card.tsx` экспортирует шесть примитивов и считается одной
позицией; при развороте на экспорты — 71 имя.

## shared/ui

| Компонент | Путь | Варианты / пропсы | Где используется |
|---|---|---|---|
| Badge | `src/shared/ui/badge/Badge.tsx` | `variant`: `soft`, `outline`, `highlight`, `accent`; экспорт `badgeVariants` | Компонент не импортируется; `badgeVariants` — в `CourseCard`, `LessonItem`, `CourseHero` |
| Breadcrumbs | `src/shared/ui/breadcrumbs/Breadcrumbs.astro` | `items`, `ariaLabel` | `PageHero`, `CourseHero` |
| Button | `src/shared/ui/button/Button.tsx` | `variant`: `default`, `secondary`, `outline`, `ghost`, `highlight`; `size`: `sm`, `md`, `lg`, `icon`; `asChild` | `CatalogFilter` |
| Card | `src/shared/ui/card/Card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | Не используется; сущности рисуют карточки собственными элементами |
| Container | `src/shared/ui/container/Container.astro` | `as`, `id`, `class`; ширина 1280px и адаптивные отступы | Секции и страницы |
| Divider | `src/shared/ui/divider/Divider.astro` | — | Не используется |
| Eyebrow | `src/shared/ui/eyebrow/Eyebrow.astro` | `text` или слот | `HeroSection`, `PageHero`, `SectionHeader` |
| Field | `src/shared/ui/field/Field.astro` | `for`, `label`, `hint`, `error` | Не используется |
| IconBadge | `src/shared/ui/icon-badge/IconBadge.astro` | `size`: `sm`, `md`, `lg`; `tone`: `accent`, `highlight`, `muted` | `FeatureCard`, `ContactChannel` |
| Icon | `src/shared/ui/icon/Icon.astro`, `Icon.tsx` | `name` (16 иконок), `size`, `strokeWidth`, `label` | Шапка, футер, меню, карточки, крошки, CTA, контакты |
| ImageFrame | `src/shared/ui/image-frame/ImageFrame.astro` | `tone`: `plain`, `accent`, `muted`, `ink`; `rounded`: `none`, `sm`, `md`, `lg`, `xl`, `2xl`, `full` | `HeroSection`, `CourseHero`, `CourseCard` |
| Input | `src/shared/ui/input/Input.tsx` | `type`, все пропсы `<input>`; высота 48px, `aria-invalid` | `CatalogFilter` |
| Label | `src/shared/ui/label/Label.tsx` | Radix Label, все пропсы | `CatalogFilter` |
| LinkArrow | `src/shared/ui/link-arrow/LinkArrow.astro` | `href`, `label`, `external`, `class` | `RoleTrackCard`, `CourseCard`, `CourseHero`, `CourseInstructorsSection`, `RelatedCoursesSection`, `FaqSection`, `PricingSection`, `FeaturedCoursesSection`, `MentorsNotice`, `NewsSection` |
| LinkButton | `src/shared/ui/link-button/LinkButton.astro` | `variant`/`size` из `buttonVariants`; `href`, `external`, `ariaLabel` | `HeroSection`, `CtaSection`, `PlanCard`, `CourseHero`, `SiteHeader`, `MentorsNotice`, `NotFoundPage` |
| Logo | `src/shared/ui/logo/Logo.astro` | `href`, `name`, `imageSrc`, `imageAlt`, `compact` | Не используется: шапка и футер рендерят `img` напрямую |
| PageHero | `src/shared/ui/page-hero/PageHero.astro` | `eyebrow`, `title`, `lead`, `breadcrumbs`, `breadcrumbsLabel`, слот `actions` | `CoursesPage`, `PricingPage`, `FaqPage`, `AboutPage`, `MentorsPage`, `ContactsPage`, `NotFoundPage` |
| Prose | `src/shared/ui/prose/Prose.astro` | `as`, `class`; стили для HTML | Через `SeoText` в `CourseInfoSection`, `SeoSection` |
| Section | `src/shared/ui/section/Section.astro` | `tone`: `default`, `muted`, `ink`, `none`; `spacing`: `default`, `tight`, `none` | `HomePage`, `CoursesPage`, страницы и виджеты |
| SectionHeader | `src/shared/ui/section-header/SectionHeader.astro` | `eyebrow`, `title`, `lead`, `align`: `left`, `center`; `as`: `h2`/`h3`; слот `actions` | `CategoriesSection`, `FeaturedCoursesSection`, `StepsSection`, `FeaturesSection`, `PricingSection`, `FaqSection`, `CourseProgramSection` и др. |
| SkipLink | `src/shared/ui/skip-link/SkipLink.astro` | `href`, `label` | `BaseLayout` |
| StatItem | `src/shared/ui/stat-item/StatItem.astro` | `value`, `label` | `HeroSection`, `StatCard` |
| TagList | `src/shared/ui/tag-list/TagList.astro` | `items`, `variant`: `soft`, `outline` | Не используется |
| VisuallyHidden | `src/shared/ui/visually-hidden/VisuallyHidden.astro` | — | Не используется |

## entities

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CategoryCard | `src/entities/category-card/CategoryCard.astro` | Карточка направления: иконка, название, число курсов, ссылка на фильтр | `CategoriesSection` |
| ContactChannel | `src/entities/contact-channel/ContactChannel.astro` | Канал связи: иконка, подпись, значение, ссылка, примечание | `ContactChannels` |
| CourseCard | `src/entities/course-card/CourseCard.astro` | Карточка курса: обложка в `ImageFrame`, направление, название, лид, мета (уровень, уроки, длительность), бейдж бесплатного урока, CTA «Подробнее» | `FeaturedCoursesSection`, `CatalogGrid`, `RelatedCoursesSection` |
| CourseFacts | `src/entities/course-facts/CourseFacts.astro` | Факты курса: уровень, уроки, длительность, формат, бесплатный первый урок | `CourseHero` |
| FaqRow | `src/entities/faq-row/FaqRow.astro` | Один вопрос на нативном `details`/`summary` | `FaqAccordion` |
| FeatureCard | `src/entities/feature-card/FeatureCard.astro` | Преимущество: иконка, заголовок, текст | `FeaturesSection`, `PricingPage`, `AboutContent` |
| LessonItem | `src/entities/lesson-item/LessonItem.astro` | Урок программы: номер, название, темы, длительность, бейдж «Бесплатно» | `CourseProgramSection` |
| PlanCard | `src/entities/plan-card/PlanCard.astro` | Тариф: название, описание, цена или «стоимость уточняется», список преимуществ с галочками (разметка внутри), CTA, примечание | `PricingSection`, `PricingPage` |
| RoleTrackCard | `src/entities/role-track-card/RoleTrackCard.astro` | Строка роли: номер, роль, задача, ссылка | `RoleTracksSection` |
| SeoText | `src/entities/seo-text/SeoText.astro` | HTML в `Prose`; `ariaLabel` | `CourseInfoSection`, `SeoSection` |
| StatCard | `src/entities/stat-card/StatCard.astro` | Карточка метрики | `AboutContent` |
| StepItem | `src/entities/step-item/StepItem.astro` | Шаг с номером, заголовком, текстом | `StepsSection` |

## features

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CatalogFilter | `src/features/catalog-filter/CatalogFilter.tsx` | React-остров `client:visible`: поиск, фильтр направления, счётчик, URL, TanStack Query | `CoursesPage` |
| ContactChannels | `src/features/contact-channels/ContactChannels.astro` | Список каналов связи из `ContactChannel` | `ContactsContent` |
| CourseTabsNav | `src/features/course-tabs-nav/CourseTabsNav.astro` | Липкая якорная навигация по разделам курса | `CoursePage` |
| FaqAccordion | `src/features/faq-accordion/FaqAccordion.astro` | Список `FaqRow` | `FaqSection` |
| MobileMenu | `src/features/mobile-menu/MobileMenu.astro` | Astro-компонент: нативное меню на `details` и скрипт (Escape, клик вне, возврат фокуса, обновление `aria-label`); без директивы гидрации | `SiteHeader` |

## widgets

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| AboutContent | `src/widgets/about-content/AboutContent.astro` | Метрики и секции страницы «О школе» | `AboutPage` |
| CatalogGrid | `src/widgets/catalog-grid/CatalogGrid.astro` | Сетка курсов и пустое состояние | `CoursesPage` |
| CategoriesSection | `src/widgets/categories-section/CategoriesSection.astro` | Направления | `HomePage` |
| ContactsContent | `src/widgets/contacts-content/ContactsContent.astro` | Каналы связи и реквизиты | `ContactsPage` |
| CourseHero | `src/widgets/course-hero/CourseHero.astro` | Hero курса | `CoursePage` |
| CourseInfoSection | `src/widgets/course-info-section/CourseInfoSection.astro` | Описание курса и SEO-текст | `CoursePage` |
| CourseInstructorsSection | `src/widgets/course-instructors-section/CourseInstructorsSection.astro` | Нейтральный блок преподавателей | `CoursePage` |
| CourseProgramSection | `src/widgets/course-program-section/CourseProgramSection.astro` | Программа курса | `CoursePage` |
| CourseReviewsSection | `src/widgets/course-reviews-section/CourseReviewsSection.astro` | Нейтральный блок отзывов | `CoursePage` |
| CtaSection | `src/widgets/cta-section/CtaSection.astro` | Тёмный CTA-баннер | Все содержательные страницы |
| FaqSection | `src/widgets/faq-section/FaqSection.astro` | FAQ-секция | `HomePage`, `CoursesPage`, `CoursePage`, `PricingPage`, `FaqPage` |
| FeaturedCoursesSection | `src/widgets/featured-courses-section/FeaturedCoursesSection.astro` | Подборка курсов | `HomePage` |
| FeaturesSection | `src/widgets/features-section/FeaturesSection.astro` | Преимущества | `HomePage` |
| HeroSection | `src/widgets/hero-section/HeroSection.astro` | Split-hero главной | `HomePage` |
| MentorsNotice | `src/widgets/mentors-notice/MentorsNotice.astro` | Уведомление о составе | `MentorsPage` |
| NewsSection | `src/widgets/news-section/NewsSection.astro` | Нейтральный блок «Статьи и новости» со ссылками на каталог и FAQ | `HomePage` |
| PricingSection | `src/widgets/pricing-section/PricingSection.astro` | Секция тарифа | `HomePage`, `CoursesPage` |
| RelatedCoursesSection | `src/widgets/related-courses-section/RelatedCoursesSection.astro` | Похожие курсы | `CoursePage` |
| RoleTracksSection | `src/widgets/role-tracks-section/RoleTracksSection.astro` | Редакционный список ролей | `HomePage` |
| SeoSection | `src/widgets/seo-section/SeoSection.astro` | SEO-текст | `CoursesPage` |
| SiteFooter | `src/widgets/site-footer/SiteFooter.astro` | Футер | `PageLayout` |
| SiteHeader | `src/widgets/site-header/SiteHeader.astro` | Шапка | `PageLayout` |
| StepsSection | `src/widgets/steps-section/StepsSection.astro` | Шаги обучения | `HomePage` |

## layouts

| Компонент | Путь | Назначение |
|---|---|---|
| BaseLayout | `src/layouts/BaseLayout.astro` | HTML-каркас: `lang="ru"`, мета, OG/Twitter, JSON-LD, preload шрифтов, skip-link, слоты header/main/footer |
| PageLayout | `src/layouts/PageLayout.astro` | `BaseLayout` + `SiteHeader`/`SiteFooter` |

`src/pages/_views/*.astro` (9 файлов) — композиции страниц, не входят в кит.

## Соответствие рецепту

| Секция рецепта | Компоненты |
|---|---|
| hero (split-hero) | `HeroSection`, `LinkButton`, `Eyebrow`, `StatItem`, `ImageFrame` |
| categories (category-grid) | `CategoriesSection`, `CategoryCard` |
| featured-courses (card-grid) | `FeaturedCoursesSection`, `CourseCard` |
| role-tracks (editorial-list) | `RoleTracksSection`, `RoleTrackCard`, `LinkArrow` |
| steps (step-grid) | `StepsSection`, `StepItem` |
| features (feature-grid) | `FeaturesSection`, `FeatureCard`, `IconBadge` |
| pricing (split) | `PricingSection`, `PlanCard` |
| faq (native-details) | `FaqSection`, `FaqAccordion`, `FaqRow` |
| news (notice) | `NewsSection`, `LinkArrow` |
| seo (editorial-band) | `SeoSection`, `SeoText`, `Prose` |
| cta (band) | `CtaSection`, `LinkButton` |
| page-hero (compact) | `PageHero`, `Breadcrumbs`, `Eyebrow` |
| catalog (filter-grid) | `CatalogFilter`, `CatalogGrid`, `CourseCard`, `Input`, `Label`, `Button` |
| course-hero (split) | `CourseHero`, `CourseFacts`, `Breadcrumbs`, `ImageFrame` |
| course-tabs (tabs) | `CourseTabsNav` |
| course-info (prose) | `CourseInfoSection`, `SeoText`, `Prose` |
| course-program (list) | `CourseProgramSection`, `LessonItem` |
| course-instructors (notice) | `CourseInstructorsSection` |
| course-reviews (notice) | `CourseReviewsSection` |
| related-courses (card-grid) | `RelatedCoursesSection` |
| plan (single-card) | `PlanCard` |
| pricing-details (feature-grid) | `FeatureCard` |
| about-metrics (stat-band) | `AboutContent`, `StatCard` |
| about-sections (editorial-sections) | `AboutContent`, `SectionHeader`, `FeatureCard` |
| contacts (split) | `ContactsContent`, `ContactChannels`, `ContactChannel` |
| requisites (definition-list) | `ContactsContent` (`dl`) |
| mentors-notice (notice) | `MentorsNotice` |

`recipe` в манифесте синхронизирован с фактической композицией; сохраняющиеся мелкие
отличия (крошки внутри `CourseHero` и т. п.) описаны в [recipe.md](recipe.md).

## Варианты базовых примитивов

### Button и LinkButton

- База: `inline-flex`, `items-center`, `justify-center`, `gap-2`, `rounded-full`,
  `font-medium`, `transition-colors`, `duration-200`, `ease-out`, `focus-visible:ring-2`,
  `disabled:opacity-50`.
- `variant`:
  - `default` — `bg-primary text-primary-foreground`, hover `primary-hover`, active
    `primary-active`;
  - `secondary` — `bg-secondary text-secondary-foreground`, hover `accent`/`accent-foreground`;
  - `outline` — `border border-border bg-card text-foreground`, hover `secondary`;
  - `ghost` — прозрачный, hover `secondary`;
  - `highlight` — `bg-highlight text-highlight-foreground`, hover `brightness-95`.
- `size`: `sm` 36px/px-4/14px, `md` 44px/px-5/14px, `lg` 52px/px-6/16px, `icon` 44×44.
- `Button`: `asChild` через Radix Slot; `type="button"` по умолчанию.
- `LinkButton`: те же классы на `<a>`; `external` ставит `target="_blank"` и
  `rel="noopener noreferrer"`; поддерживает `ariaLabel`.

### Badge

- База: `inline-flex`, `rounded-full`, `px-3 py-1`, `text-xs`, `font-medium`.
- Варианты: `soft` (secondary), `outline` (прозрачный с рамкой),
  `highlight` (лаймовый), `accent` (сиреневый).

### Card

- `Card`: `flex flex-col gap-6`, `rounded-lg` (28px), `border-border`, `bg-card`, `py-6`;
  тени по умолчанию нет — карточки сущностей добавляют `shadow-card`.
- `CardHeader` (`px-6`), `CardTitle` (`h3`, `text-xl`, `font-semibold`),
  `CardDescription` (`text-sm`, `muted-foreground`), `CardContent` (`px-6`),
  `CardFooter` (`flex`, `px-6`).
- Примитив не используется на страницах; если подключать, следите за единым радиусом,
  отступами и тенью.

### Input и Label

- `Input`: `h-12` (48px), `rounded-md` (20px), `border-input`, `bg-card`, `px-4`,
  `text-base`, `placeholder:text-muted-foreground`, фокус — `ring-2 ring-ring`,
  `aria-invalid` — `border-destructive` и `ring-destructive/30`.
- `Label`: Radix Label, `text-sm`, `font-medium`, `peer-disabled` стили.

### Остальные составные

- `Section`: `tone` и `spacing`; `SectionHeader`: `align`, `as`, слот действий.
- `ImageFrame`: `tone` и `rounded`.
- `IconBadge`: `size` и `tone`; `TagList`: `soft`/`outline` (не используется).
- `PageHero`: `eyebrow`, `title`, `lead`, `breadcrumbs`, `actions`.
- `Container`: `as`, без вариантов.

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
   необходимости, цель ≥ 24×24 (в проекте — `min-h-11`), клавиатура, `prefers-reduced-motion`.
8. Не используйте эмодзи, glassmorphism, тяжёлые тени, стоковые фото, чужие логотипы.
9. Обновите `STRUCTURE.md`, `docs/design/kit.md`, при необходимости `recipe.md` и
   `manifest.ts` (`kit`). Проверьте, что счёт компонентов остаётся ≥ 50 и совпадает с
   инвентарём.
10. Прогоните `npm run lint` (ESLint + `check:fsd`), `npm run typecheck`, `npm run build`,
    `npm run budget`, `npm run seo:check`; для интерактивных изменений — `npm run lhci`.

Намеренно не созданы `MentorCard`, `ReviewCard`, `ArticleCard`, рейтинги и звёзды: нет
подтверждённых данных. Появятся данные — появятся и сущности по этим правилам.

## Расхождения манифеста `kit`

- В `kit` 72 записи (71 уникальное имя) по всем слоям: `shared` — 30, `entities` — 12,
  `features` — 5, `widgets` — 23, `layouts` — 2. Фактически — 64 папки, 65 файлов компонентов
  и 2 файла `layouts` = 67 файлов / 66 уникальных имён. Разница — `Card` развёрнут в 6
  записей (`Card` + 5 подкомпонентов), `Icon` указан дважды (`Icon.astro` и `Icon.tsx`):
  66 + 5 = 71 уникальное имя, с повторным `Icon` — 72 записи. Все фактические компоненты в
  ките есть, путей к несуществующим файлам нет.
- `usedIn` у `Button` перечисляет маршруты `/courses/`, `/pricing/`, `/404/` и секции hero,
  pricing, cta, course-hero, mentors-notice, header, но сам `Button` импортируется только в
  `CatalogFilter`; в остальных местах используется `LinkButton`. У `Badge` заполнен
  `usedIn` по местам применения `badgeVariants` (`CourseCard`, `CourseHero`, `LessonItem`),
  хотя сам компонент не импортируется. У неиспользуемых `Card`, `Divider`, `Field`, `Logo`,
  `TagList`, `VisuallyHidden` `usedIn` пуст — это совпадает с кодом.
- `NewsSection` в ките есть (`usedIn: /`), но в `usedIn` общих примитивов `Container`,
  `Section`, `SectionHeader` и `LinkArrow` секция `news` не указана, хотя виджет их
  использует. Это остаточная неточность манифеста.
- У `Icon.tsx` пустой `usedIn`: React-версия иконки в островах не импортируется.
- Варианты, перечисленные в ките для Button, Badge, Section, SectionHeader, ImageFrame,
  LinkButton, TagList, IconBadge, совпадают с кодом.
- Публичные входы: `index.ts` есть у всех 64 папок слоёв `shared/ui`, `entities`, `features`
  и `widgets` (Astro — `export { default }`, React — именованные экспорты). `layouts` — два
  файла слоя без папок и `index.ts`. `shared/ui/icon/index.ts` экспортирует React-реализацию
  `Icon`; Astro-версия импортируется из `Icon.astro`. Часть потребителей по-прежнему
  импортирует `.astro` напрямую — FSD-проверка это допускает.

Документация сверена с текущим манифестом; код и манифест этим воркером не правились.
