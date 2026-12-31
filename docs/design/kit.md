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
| `shared/ui` | 17 | 18 | 17 (`Icon` — две реализации; в `heading` компонент `TitleParts` и утилита `splitTitle`) |
| `entities` | 10 | 12 | 12 (`mentor-card` — 3 компонента в одной папке) |
| `features` | 4 | 5 | 5 (`CatalogFilter` и `CatalogSearch` в одной папке) |
| `widgets` | 27 | 35 | 35 (`content-sections` — 9 компонентов в одной папке) |
| `layouts` | — (2 файла слоя) | 2 | 2 |
| **Итого** | **58 папок** | **72 файла** | **71 имя** (+ утилита `splitTitle`) |

У 57 из 58 папок слоёв `shared/ui`, `entities`, `features`, `widgets` есть публичный вход
`index.ts`; у `shared/ui/framed-image` его нет, `FramedImage` импортируется напрямую.
`Icon` имеет две реализации (`Icon.astro` и `Icon.tsx`) и считается одним
именем. `CatalogSearch` — отдельный компонент в папке `catalog-filter` вместе с
`CatalogFilter`; `LeadMentorCard`, `LeadMentorProfile` и `MentorMedia` — отдельные
компоненты в папке `entities/mentor-card`; в `widgets/content-sections` девять файлов:
`ContentSections`, `ContentSectionBody`, `ContentText`, `ContentTextContent`,
`ContentTextGroup`, `ContentCards`, `ContentSteps`, `ContentCompare`, `ContentFaq`.
Требование «не менее 50 переиспользуемых компонентов» выполнено.

## shared/ui

| Компонент | Путь | Варианты / пропсы | Где используется |
|---|---|---|---|
| Badge | `src/shared/ui/badge/Badge.tsx` | `variant`: `soft`, `accent`, `ink`; экспорт `badgeVariants`; `<span>` | `LessonItem` (бейдж «Бесплатно»); классы `.badge--*` также вручную в `SiteHeader`, `ReviewCard`, `CoursePage` |
| Breadcrumbs | `src/shared/ui/breadcrumbs/Breadcrumbs.astro` | `items`, `ariaLabel`, `class`; иконка home и шевроны, цель ссылки 44px | `PageHero` |
| Button | `src/shared/ui/button/Button.tsx` | `variant`: `primary`, `dark`, `outline`; `size`: `sm`, `md`, `pill`; `asChild`; экспорт `buttonVariants`; в разметке React-компонент не используется — через `buttonVariants` его классы берёт `LinkButton` | `LinkButton` (`buttonVariants`) |
| Container | `src/shared/ui/container/Container.astro` | `as`, `id`, `class`; `.container` = `max-width: min(80rem,1320px)` и поля `clamp(1.25rem,5vw,2.5rem)` | Страницы, секции и `ContentSections` |
| Eyebrow | `src/shared/ui/eyebrow/Eyebrow.astro` | `text` или слот; `.custom-eyebrow` — 16px 600 uppercase, `primaryInk`, на ink — `tertiary`, на жёлтом — ink | `HeroSection`, `SectionHeader`, `AboutSection`, `CountersSection`, `FeaturesSection`, `TestimonialsSection` |
| FramedImage | `src/shared/ui/framed-image/FramedImage.astro` | `image` (`src`, `alt?`, `width?`, `height?`), `class`; если для `src` есть bounds в `getIllustrationBounds`, обрезает SVG через `aspect-ratio` и абсолютное позиционирование, иначе выводит `<img>` на всю ширину; `alt=""` по умолчанию, `loading="lazy"`, `decoding="async"` | `ContentText`, `ContentCards` |
| Icon | `src/shared/ui/icon/Icon.astro`, `Icon.tsx`, `icons.ts` | `name` (21 инлайн-иконка), `size` (24), `strokeWidth` (1.8), `ariaHidden`, `label`; React-версия с тем же API, `index.ts` экспортирует React `Icon` (в острове не используется) | 21 Astro-потребитель: `AboutContent`, `AboutSection`, `Breadcrumbs`, `CatalogGrid`, `CatalogSearch`, `CategoryCard`, `ContactChannel`, `ContactsContent`, `CourseCard`, `CourseHero`, `CourseInstructorsSection`, `CourseReviewsSection`, `FaqRow`, `FeaturesSection`, `LeadMentorProfile`, `LessonItem`, `LinkButton`, `MobileMenu`, `PlanCard`, `SiteFooter`, `SiteHeader` |
| Input | `src/shared/ui/input/Input.tsx` | все пропсы `<input>`, `type="text"` по умолчанию; класс `.form-input` (50px, радиус 15, рамка `controlBorder`) | В разметке не используется: поле поиска каталога набрано `form-input` в `CatalogSearch.astro` |
| Label | `src/shared/ui/label/Label.tsx` | Radix Label, все пропсы; 16px 600 | В разметке не используется |
| LinkButton | `src/shared/ui/link-button/LinkButton.astro` | `href`, `variant`/`size` из `buttonVariants`, `external`, `target`, `rel`, `ariaLabel`, `id`, `arrow` (чип 36px `btn-chip-trailing`) | `/404/`, `AboutSection`, `ContactsContent`, `ContentCards`, `ContentCompare`, `ContentFaq`, `ContentSteps`, `ContentTextContent`, `CourseCard`, `CourseHero`, `CourseInstructorsSection`, `CtaSection`, `HeroSection`, `LeadMentorCard`, `LeadMentorProfile`, `MobileMenu`, `PlanCard`, `SiteHeader`, `TeachersSection`, `TestimonialsSection` |
| Logo | `src/shared/ui/logo/Logo.astro` | Текстовый логотип-ссылка: `href`, `brand` (`BrandInfo` с `parts.lead`/`accent`/`tail`), `size`: `header` (1,4rem) / `footer` (1,75rem), `class`; Unbounded 800, слово «КОД» — `primary`; растровый `/assets/brand/logo-pokodim-480.png` только в JSON-LD `Organization` | `SiteHeader`, `SiteFooter` |
| PageHero | `src/shared/ui/page-hero/PageHero.astro` | `title`, `titleAccent?`, `lead?`, `breadcrumbs?`, `breadcrumbsLabel`, `titleNowrap?`, `align`: `left`/`center`, `figure?` (`src`, `alt`, `width`, `height`, `loading`, `fetchpriority`), `class`; `.page-hero` с `.custom-glow`, padding `--page-hero-top` / `--section-space-split`, H1 `.type-page-title` (`clamp(1.75rem, 9.1vw, 5rem)` — 32,8/35,5/80 на 360/390/1440; центрированный 404 — `clamp(2.25rem, 1.414rem + 3.429vw, 4.5rem)`), лид `type-lead`, медиа 16:7 (≤767 — 4:3) radius 42 | Все внутренние страницы, включая курс, тарифы, FAQ, о школе (с медиа), руководителя, контакты, 404 и каталог |
| Prose | `src/shared/ui/prose/Prose.astro` | `as`: `div`/`article`/`section`, `class`; типографика `.custom-prose` | Через `SeoText` в `ContentTextContent`, `CourseInfoSection`, `SeoSection` |
| Section | `src/shared/ui/section/Section.astro` | `as`, `id`, `class`; `background`: `background`/`card`/`stage`/`ink`/`hot`; `spacing`: `default`/`both` (`.custom-section--top` — 96/60) | `ContentSections`, виджеты, `CoursesPage`/`NotFoundPage` |
| SectionHeader | `src/shared/ui/section-header/SectionHeader.astro` | `eyebrow?`, `title`, `titleAccent?`, `lead?`, `align`: `left`/`center`, `as`: `h2`/`h3`, `titleId?`, `titleNowrap?`, `class`, слот `actions` | `AboutContent`, `CategoriesSection`, `ContentCards`, `ContentCompare`, `ContentFaq`, `ContentSteps`, `ContentText`, `ContentTextContent`, `FaqSection`, `FeaturedCoursesSection`, `NewsSection`, `PricingSection`, `RelatedCoursesSection`, `StepsSection`, `TeachersSection` |
| SkipLink | `src/shared/ui/skip-link/SkipLink.astro` | `href`, `label`, `class`; sr-only до фокуса, цель `min-h-11`, pill `primary` | `BaseLayout` |
| `TitleParts` и `Heading` (утилита) | `src/shared/ui/heading/TitleParts.astro`, `title-parts.ts`, `index.ts` | `splitTitle(title, accent?, nowrap?)` режет заголовок на части, `groupTitleParts` группирует пунктуацию; `TitlePart`/`TitleSegment`; `TitleParts` рендерит части с плашкой `.custom-key` и `protectHyphenatedText`; в `kit` — запись `Heading` с `usedIn` | `TitleParts` — `PageHero`, `SectionHeader`, `AboutSection`, `CtaSection`, `HeroSection` |

## entities

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CategoryCard | `src/entities/category-card/CategoryCard.astro` | Карточка направления: radius 30, рамка, padding 34,4 (≤767 — 24), иконка 60px в круге stage, круглая стрелка 44px, H3 23,4/1,2 600, текст 17/1,55, счётчик курсов 16 600 `primaryInk`, ссылка на `/courses/?category=`; `data-category-card`, `data-category-slug` | `CategoriesSection` |
| ContactChannel | `src/entities/contact-channel/ContactChannel.astro` | Канал связи: иконка 44px в круге `card` с тенью `soft`, подпись 16 600, значение 16, ссылка 44px (`min-h-11`) или текст, примечание; `as` `div`/`li`, `flush` | `ContactsContent` (виджет в текущих страницах не используется) |
| CourseCard | `src/entities/course-card/CourseCard.astro` | Карточка курса: `custom-card` radius 30, padding 16/20, обложка 4:3 radius 30, чип категории, H3 24/30 600, мета 16 (уроки, длительность, уровень), «Первый урок бесплатно», цена 1 199 ₽/мес, pill-CTA `size="md"` 44px; `data-course-card`, `data-course-slug`, `data-course-category`; `priority` (eager/high) | `FeaturedCoursesSection`, `CatalogGrid`, `RelatedCoursesSection`, `MentorsContent` |
| FaqRow | `src/entities/faq-row/FaqRow.astro` | Вопрос на нативном `details`/`summary`, `name` (группа `faq`), `open`, `headingLevel`; `rounded-xl` (30px), рамка `line`, padding 18/18/18/20 (≤767) и 22/24/22/28; вопрос 19/1,6 600 через `protectHyphenatedText`; иконка-круг 40px `bg-stage` → `bg-hot` у открытого, плюс поворачивается на 45°; ответ 17/1,6 `soft` через `set:html` с `formatContentHtml`; `data-faq-row` | `FaqAccordion` |
| LessonItem | `src/entities/lesson-item/LessonItem.astro` | Урок программы: номер в круге 44px `stage`, название 19 600, темы 17, длительность 16, бейдж «Бесплатно» (`Badge variant="accent"`); `rounded-xl` (30px), рамка, padding 24/28 | `CourseProgramSection` |
| LeadMentorCard | `src/entities/mentor-card/LeadMentorCard.astro` | Карточка руководителя: 704px, `custom-card` radius 30, тень `soft`, padding 24/36, аватар 72/99 круг, имя Unbounded 24/1,7, роль 16 600 `primaryInk`, био 17/27,2, CTA-pill с чипом; `href`, `linkLabel`, `headingLevel` | `AboutPage` (медиа-слот `ContentSections` на `/about/`), `AboutContent` (неактивен), `CourseInstructorsSection`, `TeachersSection` |
| LeadMentorProfile | `src/entities/mentor-card/LeadMentorProfile.astro` | Расширенный профиль: сетка 5fr/7fr (gap 72), фото 4:5 radius 30 sticky, роль 17 600 `soft`, H2 36, био 17/27,2, темы stage-пилюлями, факты `dl` 2→3→4 колонки, ссылки outline 44px; блоки «Роль», «Где применяется», «Опыт» | `MentorsContent` (виджет в текущих страницах не используется) |
| MentorMedia | `src/entities/mentor-card/MentorMedia.astro` | Изображение из `avatar`: `width`/`height`, `loading="lazy"`, `decoding="async"`, `object-cover`, фон stage; скругление задаёт вызывающий | `LeadMentorCard`, `LeadMentorProfile` |
| PlanCard | `src/entities/plan-card/PlanCard.astro` | Карточка тарифа `data-plan-card`/`data-plan-id`: `variant`: `light`/`ink`, `rounded-2xl` (42px), рамка (у ink — `custom-ink`), padding 28–40, H2/H3 22/1,2 600, цена Unbounded 44–60 500, `/мес` 16, описание 17/1,6, пункты 17/1,35 с чеком 24 (`text-primary` на light, `text-accent` на ink), примечание 16, CTA внизу (`primary` с чипом у ink, `outline` у light); без бейджа популярности | `PricingSection` |
| ReviewCard | `src/entities/review-card/ReviewCard.astro` | Карточка отзыва: `custom-card` radius 30, padding 24/24/28, иконка `chat.svg` 44px в круге stage, метка «Пример отзыва» (`badge--accent`) у `draft`, текст 17/1,6 `soft`, курс 16 600 `primaryInk`; `data-review-card`/`data-review-status`; без имён, фото, звёзд и чисел | `TestimonialsSection` |
| SeoText | `src/entities/seo-text/SeoText.astro` | HTML в `Prose`, опциональная ARIA-метка | `ContentTextContent`, `CourseInfoSection`, `SeoSection` |
| StepItem | `src/entities/step-item/StepItem.astro` | Шаг: опциональная иллюстрация 4:3 (`custom-media`, `loading="lazy"`), линия `border-top`, жёлтая точка 14px на кромке, CSS-счётчик 01–04 Unbounded 18–24, H3 25/1,2 600, текст 17/26,4 `soft` max 18rem; `data-step-item`, `data-step-number`, `data-anim="fade-up"`; `reserveMedia` держит место под картинку | `StepsSection`, `ContentSteps` |

## features

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CatalogFilter | `src/features/catalog-filter/CatalogFilter.tsx` | React-остров `client:visible`: `QueryClient` (`staleTime` 300000, `refetchOnWindowFocus: false`), ключ `['courses', { q, category, level }]`, фильтрация из `state.ts`, синхронизация URL (`replaceState`), pill-фильтры «Направления» и «Уровень» на радио (44px, `.custom-pill`), сброс `btn btn-outline btn-sm`; радиокнопки привязаны к форме `catalog-search-form`; на ≤639 лента со snap | `CoursesPage` |
| CatalogSearch | `src/features/catalog-filter/CatalogSearch.astro` | Astro-тулбар каталога: счётчик `[data-catalog-count]` и GET-форма (`q`, кнопка 44px), inline JSON `#catalog-filter-data`, лёгкий скрипт на `state.ts` | `CoursesPage` |
| CourseTabsNav | `src/features/course-tabs-nav/CourseTabsNav.astro` | Якорные pill-ссылки на `#info`, `#program`, `#instructors`, `#reviews`; лента со snap (`custom-pills--rail`); скрипт ставит `.custom-pill--active` и `aria-current="location"` по hash (`hashchange`, открытие по ссылке) и по прокрутке (`IntersectionObserver`; если ни один раздел не пересекается — пересчёт по позиции, в т.ч. при загрузке) | `CoursePage` |
| FaqAccordion | `src/features/faq-accordion/FaqAccordion.astro` | Список `FaqRow`; `openFirst`, `name`, `ariaLabel`, `headingLevel` | `FaqSection` (`name="faq"`), `CourseInfoSection` (без `name`), `ContentFaq` (без `name`) |
| MobileMenu | `src/features/mobile-menu/MobileMenu.astro` | Нативное меню на `details` + скрипт: `aria-expanded`, подпись бургера `ui.menuLabel`, `aria-controls`, focus trap, Escape (сначала закрывает вложенное подменю) с возвратом фокуса, клик вне, закрытие по ссылке; при переходе через 1280px меню и вложенные `details` закрываются; бургер 44px; панель `top: 124px`, `max-height: calc(100dvh - var(--header-h) - 2.5rem)`; скрыто на ≥1280 (`xl:hidden`) | `SiteHeader` |

Общая логика каталога — `src/features/catalog-filter/state.ts`: типы, `LEVELS`,
`CATALOG_STATE_EVENT` (`catalog:state`), `CATALOG_FORM_ID`, `readCatalogState`,
`filterCourses`, `syncCatalogUrl`, `dispatchCatalogState`, `applyCatalogDom`, `normalize`,
`levelFromParam`.

## widgets

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| AboutContent | `src/widgets/about-content/AboutContent.astro` | `/about/`: вкладки на radio + `:has()`, счётчики (слот), 3 карточки навыков, `LeadMentorCard`, слот CTA | В текущих страницах не используется (`AboutPage` собирается через `ContentSections`) |
| AboutSection | `src/widgets/about-section/AboutSection.astro` | Секция о школе на главной: stage-сцена с `.custom-glow`, H2 с `.custom-key`, 3 пункта с иллюстрациями (`FeatureItem.image`, `custom-media` 4:3; квадрат 1300×1300 обрезается) и иконкой 48px, CTA | `HomePage` |
| CatalogGrid | `src/widgets/catalog-grid/CatalogGrid.astro` | Сетка карточек каталога 1/2/3 и пустое состояние `[data-catalog-empty]` | `CoursesPage` |
| CategoriesSection | `src/widgets/categories-section/CategoriesSection.astro` | Сетка направлений 1/2/3 на `#ffffff` | `HomePage` |
| ContactsContent | `src/widgets/contacts-content/ContactsContent.astro` | `/contacts/`: карточка помощи (7fr), sticky stage-панель каналов (5fr), реквизиты на `#e7e3ff`; без формы | В текущих страницах не используется (`ContactsPage` собирается через `ContentSections`) |
| ContentCards | `src/widgets/content-sections/ContentCards.astro` | Секция `kind: 'cards'`: `SectionHeader`, сетка 1/2/3 (3 карточки — 3, 4 — 2/4), карточка `custom-card` p-4 с `FramedImage` или иконкой 48px, H3 20px через `protectHyphenatedText`, текст через `formatContentHtml`, ссылка на всю карточку при `href`; `note`, `cta` | `ContentSectionBody` |
| ContentCompare | `src/widgets/content-sections/ContentCompare.astro` | Секция `kind: 'compare'`: `SectionHeader`, таблица `compare-table` `rounded-xl` (30px) с `caption` sr-only, шапка `bg-ink`/`on-ink`, label строки `th`, значения `td` с `data-label`; контент через `formatContentHtml`; на 641–1023 `table-layout: auto`, на ≤640 шапка sr-only, строки — блоки; `note`, `cta`; число значений в строке равно числу колонок без первой (проверяет схема) | `ContentSectionBody` |
| ContentFaq | `src/widgets/content-sections/ContentFaq.astro` | Секция `kind: 'faq'`: сетка 5fr/7fr (в `embedded` — колонка), заголовок с `cta`, `FaqAccordion` (h3, без `name`) | `ContentSectionBody` |
| ContentSectionBody | `src/widgets/content-sections/ContentSectionBody.astro` | Выбирает рендер по `kind` (`text`, `cards`, `steps`, `compare`, `faq`) | `ContentSections` |
| ContentSections | `src/widgets/content-sections/ContentSections.astro` | Собирает секции контента: выбирает `ContentSection` из `sections`, группирует подряд идущие `text` с одинаковым `group` в `ContentTextGroup`, чередует фоны (`assignContentBackgrounds`, `before`/`after`), передаёт `imageLeft` текстам с картинкой, поддерживает `embedded`, слот `mentor` (`mentorAfterId`) и `Section`/`Container` | `CoursesPage`, `PricingPage`, `AboutPage`, `MentorsPage`, `ContactsPage`, `CourseInfoSection` (`embedded`) |
| ContentSteps | `src/widgets/content-sections/ContentSteps.astro` | Секция `kind: 'steps'`: `SectionHeader`, `StepItem` c иллюстрациями, сетка по числу шагов (2 — 2, 3 — 3, 4 — 2/4), `cta` | `ContentSectionBody` |
| ContentText | `src/widgets/content-sections/ContentText.astro` | Секция `kind: 'text'`: с картинкой — сетка 7fr/5fr (медиа 5 sticky, чередование сторон, full-bleed для `scene-*`/`cover-*`/`mentors/`, иначе `FramedImage`), без картинки — 5fr/7fr; `embedded` — колонка, медиа над текстом; короткий текст без медиа — крупнее заголовок | `ContentSectionBody` |
| ContentTextContent | `src/widgets/content-sections/ContentTextContent.astro` | Заголовок `SectionHeader` и абзацы `paragraphs` (`heading` → H3, HTML через `SeoText` с `formatContentHtml`); `cta` — `LinkButton` pill с чипом | `ContentText` |
| ContentTextGroup | `src/widgets/content-sections/ContentTextGroup.astro` | Группа `text`-секций с `group`: `ul` 1/2 колонки (3 секции — 3), карточка `custom-card` p-6 с иконкой 48px (если есть), H2 названия секции, абзацы через `formatContentHtml`; `paragraphs[].heading` не выводится | `ContentSections` |
| CountersSection | `src/widgets/counters-section/CountersSection.astro` | Ink-панель `.custom-ink` на переданном фоне: значения и подписи 16, сетка 2 колонки, числа Unbounded `clamp(2.125rem,1.25rem+3.4vw,4.3rem)`; стикера и растра нет; `background` `background`/`card`/`stage`, опциональный `heading` (4fr/7fr на ≥1024; на главной передан, на `/about/` нет) | `HomePage` (`card`), `AboutPage` (`card`) |
| CourseHero | `src/widgets/course-hero/CourseHero.astro` | Обложка 16:7/4:3 radius 42, sticky карточка деталей (5 фактов, цена, CTA), слот контента | `CoursePage` |
| CourseInfoSection | `src/widgets/course-info-section/CourseInfoSection.astro` | «О курсе»: H2 «Описание», описание (HTML в `SeoText` или абзац), устаревший `seoText` (если задан), слот контента (`ContentSections embedded`), H2 «Вопросы и ответы» и FAQ курса | `CoursePage` |
| CourseInstructorsSection | `src/widgets/course-instructors-section/CourseInstructorsSection.astro` | Руководитель курса: `LeadMentorCard` на персональную анкор-ссылку, fallback — нейтральная панель | `CoursePage` |
| CourseProgramSection | `src/widgets/course-program-section/CourseProgramSection.astro` | Программа из `LessonItem` | `CoursePage` |
| CourseReviewsSection | `src/widgets/course-reviews-section/CourseReviewsSection.astro` | Нейтральная карточка отзывов | `CoursePage` |
| CtaSection | `src/widgets/cta-section/CtaSection.astro` | Жёлтая панель `.custom-hot` на переданном фоне: заголовок с `.custom-key--ink`, текст, кнопки, 7 направлений pill-плашками | `HomePage` (`card`), `AboutPage` (`stage`), `MentorsPage` (`stage`), `PricingPage` (`card`), `ContactsPage` (`card`) |
| FaqSection | `src/widgets/faq-section/FaqSection.astro` | Секция FAQ: сетка 5fr/7fr (gap-x 86,4), sticky-заголовок с действием и опциональной иллюстрацией в stage-панели (≥lg), `FaqAccordion`; если у вопросов есть `group` (или человекочитаемая `category`), группы становятся H2 с id `faq-group-N` и nav pill-ссылками; `name="faq"`, `openFirst`, `background`, `action` | `HomePage` (4 вопроса `homeFaq`), `FaqPage` (20 вопросов, 5 групп) |
| FeaturedCoursesSection | `src/widgets/featured-courses-section/FeaturedCoursesSection.astro` | Подборка курсов сеткой 1/2/3 и ссылка «Все курсы (N)» | `HomePage` |
| FeaturesSection | `src/widgets/features-section/FeaturesSection.astro` | Панель на stage с H2 (без акцента), иллюстрацией в левой колонке (`image`, обрезка по bounds), списком пунктов с чеком и стикером «24 урока» | `HomePage` |
| HeroSection | `src/widgets/hero-section/HeroSection.astro` | Hero главной: H1 `.type-hero` с `.custom-key`, лид, CTA, сцена 42px с двумя вертикальными marquee из обложек, 3 стикера, кнопка паузы 44px; `.custom-glow` | `HomePage` |
| MentorsContent | `src/widgets/mentors-content/MentorsContent.astro` | `/mentors/`: `LeadMentorProfile`, блок «Курсы направления» с `CourseCard` | В текущих страницах не используется (`MentorsPage` собирается через `ContentSections`) |
| NewsSection | `src/widgets/news-section/NewsSection.astro` | Нейтральный callout-блок новостей со ссылками на `/courses/` и `/faq/` | `HomePage` |
| PricingSection | `src/widgets/pricing-section/PricingSection.astro` | Две `PlanCard` (`light`/`ink`) сеткой 1/2 (gap 24/40), опциональный заголовок с действием и лидом; `featuresTitle`, `background` | `HomePage`, `PricingPage` |
| RelatedCoursesSection | `src/widgets/related-courses-section/RelatedCoursesSection.astro` | До 3 похожих курсов на `#e7e3ff` | `CoursePage` |
| SeoSection | `src/widgets/seo-section/SeoSection.astro` | SEO-текст в колонке 704px на `#e7e3ff` | В текущих страницах не используется (каталог собирается через `ContentSections`) |
| SiteFooter | `src/widgets/site-footer/SiteFooter.astro` | Футер: фон `#f7f5ff`, `border-top`, 4 колонки с `lg` (padding 96), 1 колонка на мобиле (48); бренд/описание/почта/Telegram, «Полезные ссылки» (5), «Разделы» (3), контакты и реквизиты; нижняя строка 24px; без формы, маркизы и CTA | `PageLayout` |
| SiteHeader | `src/widgets/site-header/SiteHeader.astro` | Одна sticky-шапка: topbar 48 (`bg-stage`, промо + бейдж, почта/Telegram на ≥1024) и navbar 76 (`bg-card`, `border-b`), логотип, pill-меню «Главная / Курсы (dropdown) / О школе / Вопросы / Тарифы / Контакты» на ≥1280, поиск-ссылка 44px, CTA-pill 50px с чипом на ≥1024, бургер ≤1279; скрипт: схлопывание topbar и тень при `scrollY > 60`, пока фокус не в topbar (`inert` на topbar), закрытие меню при переходе через 1280px, скрытие при скролле вниз >6px, возврат при скролле вверх/фокусе, не скрывается при открытом меню; Escape и клик вне закрывают dropdown | `PageLayout` |
| StepsSection | `src/widgets/steps-section/StepsSection.astro` | Секция `id="steps"` с 4 шагами-линиями (`StepItem` с иллюстрациями), сетка 1/2/4 | `HomePage` |
| TeachersSection | `src/widgets/teachers-section/TeachersSection.astro` | Блок руководителя: `LeadMentorCard` 704px, `titleNowrap`, fallback — нейтральная панель | `HomePage` |
| TestimonialsSection | `src/widgets/testimonials-section/TestimonialsSection.astro` | Отзывы: сетка 1 колонка / `xl` 4fr/8fr, sticky-заголовок, стена `ReviewCard` (6 черновых примеров; `md` — 2 колонки, ниже — snap-лента 84%: в HTML `role="region"`, `tabindex="0"`, `aria-label`; скрипт снимает их, когда лента не прокручивается, и возвращает при прокрутке), пояснение `reviewsExampleNote`, при пустом списке — нейтральная панель с CTA | `HomePage` |

## layouts

| Компонент | Путь | Назначение |
|---|---|---|
| BaseLayout | `src/layouts/BaseLayout.astro` | HTML-каркас: `lang="ru"`, мета, OG/Twitter, JSON-LD, preload двух woff2 (`unbounded-cyrillic-latin`, `inter-cyrillic-latin`), `theme-color: #f7f5ff`, skip-link, слоты header/main/footer, скрипт `@/shared/lib/motion` |
| PageLayout | `src/layouts/PageLayout.astro` | `BaseLayout` + `SiteHeader` + `SiteFooter` |

`src/pages/_views/*.astro` (9 файлов) — композиции страниц, не входят в кит.

## Соответствие рецепту

| Секция рецепта | Компоненты |
|---|---|
| hero (`glow-marquee`) | `HeroSection`, `Eyebrow`, `LinkButton` |
| categories (`card-grid`) | `CategoriesSection`, `CategoryCard`, `SectionHeader` |
| featured-courses (`insight-grid`) | `FeaturedCoursesSection`, `CourseCard`, `LinkButton` |
| about (`stage-panel`) | `AboutSection`, `Eyebrow`, `Icon`, `LinkButton` |
| counters (`ink-panel`) | `CountersSection` |
| teachers (`bio-card`) | `TeachersSection`, `LeadMentorCard`, `SectionHeader` |
| steps (`steps-line`) | `StepsSection`, `StepItem`, `SectionHeader` |
| features (`stage-panel`) | `FeaturesSection`, `Icon`, `Eyebrow` |
| pricing (`plan-cards`) | `PricingSection`, `PlanCard`, `SectionHeader` |
| testimonials (`review-wall`) | `TestimonialsSection`, `ReviewCard`, `Eyebrow` |
| faq (`accordion`) | `FaqSection`, `FaqAccordion`, `FaqRow`, `SectionHeader` |
| news (`callout`) | `NewsSection`, `SectionHeader` |
| cta (`hot-panel`) | `CtaSection`, `LinkButton` |
| page-hero (`page-head`) | `PageHero`, `Breadcrumbs`, `Container` |
| catalog (`filters-search-grid`) | `CatalogFilter`, `CatalogSearch`, `CatalogGrid`, `CourseCard` |
| seo (`prose`) | `ContentSections` (секции `text`/`compare`/`faq`); `SeoSection`/`SeoText` вне рецепта |
| course-hero (`cover-details-tabs`) | `CourseHero`, `CourseTabsNav`, `CourseInfoSection`, `CourseProgramSection`, `CourseInstructorsSection`, `CourseReviewsSection` |
| course-info (`prose`) | `CourseInfoSection`, `ContentSections` (`embedded`), `SeoText`, `Prose`, `FaqAccordion`, `FaqRow` |
| course-program (`lesson-cards`) | `CourseProgramSection`, `LessonItem`, `Badge` |
| course-instructors (`bio-card`) | `CourseInstructorsSection`, `LeadMentorCard` |
| course-reviews (`notice`) | `CourseReviewsSection` |
| related-courses (`insight-grid`) | `RelatedCoursesSection`, `CourseCard` |
| about (контентные секции) | `ContentSections`, `ContentText`, `ContentCards`, `ContentFaq`, `LeadMentorCard` (слот медиа) |
| mentors-content (контентные секции) | `ContentSections`, `ContentText` (секция с портретом `denis-mitrofanov.webp`), `ContentCards`; `MentorsContent`/`LeadMentorProfile` не используются |
| pricing (контентные секции) | `ContentSections`, `ContentCompare`, `ContentCards`, `ContentTextGroup`, `ContentFaq` |
| contacts (контентные секции) | `ContentSections`, `ContentCards`, `ContentText` |
| not-found (`error-404`) | `PageHero`, `Section`, `Container`, `LinkButton` |

## Варианты базовых примитивов

### Button и LinkButton

- База `.btn`: `inline-flex`, `min-height: 44px`, `padding: 0.85rem 1.625rem`, pill,
  Inter 600 16px, `white-space: nowrap`, `cursor: pointer`;
  `disabled`/`aria-disabled` — `pointer-events: none; opacity: 0.5`.
- `variant`: `primary` — `bg-primary`/белый текст, hover `primaryHover` + `shadow-hover`,
  active `primaryActive`; `dark` — `bg-ink`/`on-ink`, hover `shadow-hover`, active
  `primaryActive`; `outline` — рамка `controlBorder`, `card`, hover рамка/текст `primary`,
  active `stage`, на ink — светлая рамка, на жёлтом — ink.
- `size`: `sm` 44px (padding 0.45/1.125rem), `md` 44px (0.85/1.625rem), `pill` 50px
  (0.85/1.75rem).
- `Button` (`shared/ui/button/Button.tsx`): `asChild` через Radix Slot, `type="button"` по
  умолчанию; используется только через `buttonVariants` в `LinkButton`.
- `LinkButton`: те же классы на `<a>`; `external` ставит `target="_blank"` и
  `rel="noopener noreferrer"`; `arrow` добавляет `btn-chip-trailing` (padding 6/6/6/26) и
  чип 36×36 с иконкой `arrow-right` (`btn-chip`; у `dark` — жёлтый, у `primary` —
  белый с `primaryInk`, у `outline` — `primary`). `LinkButton` — основная кнопка-ссылка во
  всех секциях и контентных секциях с `cta`.

### Ссылки и пилюли

- `.btn-link-arrow`: `min-height: 44px`, Inter 600 16px, `primaryInk`, подчёркивание,
  `::after` — линия 20×2px, при hover/focus `scaleX(1.5)`; на ink — `on-ink`, на жёлтом —
  ink.
- `.custom-pill`: 44px, 16px 600, pill, рамка `controlBorder`, `card`; hover —
  рамка/текст `primary`; активная — `ink`/`on-ink`; лента `.custom-pills--rail` — без
  переносов, `overflow-x: auto`, snap, скрытый скроллбар.
- `.badge`: 16px 600, pill, `min-height: 2rem`; `soft` — stage/`primaryInk`; `accent` —
  жёлтый/ink; `ink` — ink/`on-ink`; интерактивные `a.badge`/`button.badge` — 44px.

### Input и Label

- `.form-input`: 50px, радиус 15, рамка 1.5px `controlBorder`, `card`, 16px; hover —
  `primary`; focus-visible — рамка `primary` + кольцо 4px (16% primary); `aria-invalid` —
  `destructive` + кольцо 20%; `disabled` — opacity 0.5.
- `Input` оборачивает класс `.form-input`; `Label` — Radix Label 16px 600. В разметке они
  не используются; в `CatalogSearch` поле набрано `.form-input`, подпись — `sr-only`.

### Остальные составные

- `Section`: `background` и `spacing`; `SectionHeader`: `align`, `as`, слот `actions`,
  `titleAccent`, `titleNowrap`.
- `PageHero`: `title`, `titleAccent`, `lead`, `breadcrumbs`, `breadcrumbsLabel`, `figure`,
  `align`. `Prose`: `as` и `class`.
- `Container`: `as`, без вариантов. `Eyebrow`: `text` или слот.
- `FramedImage`: `image`, `class`; обрезка по `getIllustrationBounds`, иначе `<img>`.
- Контентные секции (`ContentSections`): `sections`, `before`, `after`, `embedded`,
  `mentorAfterId`, слот `mentor`; поля секций — `id`, `kind`, `eyebrow?`, `title`,
  `lead?`, `image?`, `cta?`, а по видам: `text` — `paragraphs[]` (`heading?`, `html`),
  `icon?`, `group?`; `cards` — `items[]` (`title`, `text`, `href?`, `icon?`, `image?`,
  минимум 3 и максимум 6, у каждой иконка или картинка), `note?`; `steps` — `items[]`
  (`title`, `text`, `image?`); `compare` — `columns[]` (от 2), `rows[]` (`label`,
  `values[]`), `note?`; `faq` — `items[]` (`id?`, `question`, `answer`, `category?`,
  `group?`).
- `Card`, `IconBadge`, `FeatureCard`, `CourseFacts`, `RoleTrackCard`,
  `StatCard`, `ContactChannels`, `RoleTracksSection` и неиспользуемые примитивы #114 в
  ките отсутствуют.

## Правила добавления компонента

1. Определите слой: примитив без домена — `shared/ui`; элемент домена — `entities`;
   пользовательское действие — `features`; секция страницы — `widgets`; каркас — `layouts`.
2. Заведите отдельную папку с доменным именем (`CourseCard`, `FaqAccordion`,
   `CatalogFilter`), без `Block1`, `Wrapper`, `ComponentX`.
3. Используйте токены темы: цвета, радиусы, тени, шрифты, отступы, motion — из CSS-переменных
   и Tailwind-утилит. Не хардкодьте HEX, радиусы и тени вне `manifest.ts`/`global.css`
   (исключение — `theme-color` в `BaseLayout.astro` и палитра OG-карточек в `og-card.ts`).
4. Тексты и подписи берите из `src/content/*`/`UiCopy` через пропсы; в разметке не должно
   быть пользовательских литералов.
5. В папке компонента обязателен `index.ts`: для Astro-компонента —
   `export { default } from './Name.astro'`; для React-примитива — именованные экспорты, как
   в `badge`, `button`, `input`. Импорт может идти через `index.ts` или напрямую к
   `.astro`-файлу; проверка FSD смотрит слой и слайс, а не способ импорта. В текущем коде
   исключение — `src/shared/ui/framed-image` (папка без `index.ts`, импорт напрямую).
6. Интерактив — только если без него нельзя: сначала `details`/`summary`, якоря, нативная
   форма; остров — с `client:visible` (других директив в проекте нет).
7. Обеспечьте доступность: семантический тег, видимый фокус (3px `ring`, на ink — жёлтый,
   на жёлтом — ink), `aria-*` по необходимости, цель ≥ 44×44, клавиатура,
   `prefers-reduced-motion`, текст ≥ 16px.
8. Не используйте эмодзи, glassmorphism/`backdrop-filter`, тени с blur > 24px и
   opacity > 0.12, стоковые фото, чужие логотипы, Phosphor и ручные SVG-иконки сверх
   `icons.ts`/`public/assets/icons`.
9. Обновите `STRUCTURE.md`, `docs/design/kit.md`, при необходимости `recipe.md` и
   `manifest.ts` (`kit`). Проверьте, что счёт компонентов остаётся ≥ 50 и совпадает с
   инвентарём.
10. Прогоните `npm run lint` (ESLint + `check:fsd`), `npm run typecheck`, `npm run build`,
    `npm run budget`, `npm run seo:check`; для интерактивных изменений — `npm run lhci`.

## Сверка с `kit` манифеста

Фактический инвентарь: 58 папок, 72 файла компонентов (18 + 12 + 5 + 35 + 2), 71
уникальное имя компонентов (`shared/ui` — 17, `entities` — 12, `features` — 5,
`widgets` — 35, `layouts` — 2) плюс утилита `splitTitle` (`Heading`).

`kit` в `src/shared/theme/manifest.ts` до переписывания текстов содержал 61 запись
(`shared` — 16, `entities` — 12, `features` — 5, `widgets` — 26, `layouts` — 2). После
добавления `FramedImage`, `TitleParts` и виджета `content-sections` (9 компонентов)
манифест не обновлён: в нём нет этих 11 компонентов и не пересобраны `usedIn` у
`SectionHeader`, `Section`, `Container`, `LinkButton`, `Icon`, `SeoText`, `StepItem`,
`FaqAccordion`, `LeadMentorCard`. Манифест и код правятся отдельно; актуальный список
компонентов — в таблицах выше и в [STRUCTURE.md](../../STRUCTURE.md).

Не используются текущими страницами: `AboutContent`, `ContactsContent`, `MentorsContent`
(и `LeadMentorProfile`) и `SeoSection`; их файлы оставлены в коде. `SeoText` используется
в `ContentTextContent`, `CourseInfoSection` и `SeoSection`. Удалённые ранее компоненты
(`Card`, `IconBadge`, `FeatureCard`, `CourseFacts`, `RoleTrackCard`, `StatCard`,
`ContactChannels`, `RoleTracksSection`, `Divider`, `Field`, `ImageFrame`, `LinkArrow`,
`StatItem`, `TagList`, `VisuallyHidden`) в ките отсутствуют.
