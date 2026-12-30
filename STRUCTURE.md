# Структура репозитория

Фактическое дерево и инвентарь на 2026-12-30. Корень содержит только конфигурационные файлы,
исходники, `public/`, `scripts/`, `docs/` и `openspec/`; `node_modules`, `dist`, `.astro`,
`.lighthouseci` и `.env` в git не входят.

## Дерево каталогов

```text
.
├── .env.example
├── .github/workflows/ci.yml
├── .gitignore
├── .prettierignore
├── .prettierrc
├── astro.config.mjs
├── components.json
├── eslint.config.js
├── lighthouserc.json
├── package.json
├── package-lock.json
├── README.md
├── ARCHITECTURE.md
├── STRUCTURE.md
├── MAP.md
├── docs/
│   ├── design/
│   │   ├── assets.md
│   │   ├── kit.md
│   │   ├── mystudy-audit.md
│   │   ├── recipe.md
│   │   └── theme.md
│   └── seo/
│       ├── descriptions.md
│       ├── keywords.md
│       └── briefs/
│           ├── README.md
│           └── recommendations.md
├── openspec/changes/
│   ├── front-ai-kursov-na-astro-react-seo-karkas-i-dizain-113/
│   └── polnyi-redizain-fronta-kursov-po-referensam-mystudy-114/
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon.png
│   ├── assets/
│   │   ├── backgrounds/{counters-waves.webp, mesh-08.svg}
│   │   ├── brand/{logo-pokodim-480.png}
│   │   ├── icons/*.svg (12 файлов)
│   │   ├── illustrations/*.svg (13 файлов)
│   │   └── mentors/denis-mitrofanov.webp
│   └── fonts/{OFL.txt, inter-cyrillic.woff2, inter-latin.woff2}
├── scripts/
│   ├── check-budget.mjs
│   ├── check-fsd.mjs
│   ├── check-seo.mjs
│   └── lighthouse.mjs
└── src/
    ├── content/
    ├── entities/
    ├── features/
    ├── layouts/
    ├── pages/
    │   ├── _views/
    │   ├── courses/
    │   ├── og/
    │   ├── robots.txt.ts
    │   ├── sitemap.xml.ts
    │   └── *.astro
    ├── shared/
    │   ├── api/content/
    │   ├── config/
    │   ├── lib/
    │   ├── seo/
    │   ├── theme/
    │   └── ui/
    ├── styles/global.css
    ├── widgets/
    └── env.d.ts
```

## Маршруты

| Маршрут | Вход | Композиция |
|---|---|---|
| `/` | `src/pages/index.astro` | `src/pages/_views/HomePage.astro` |
| `/courses/` | `src/pages/courses/index.astro` | `src/pages/_views/CoursesPage.astro` |
| `/courses/[slug]/` | `src/pages/courses/[slug].astro` (`getStaticPaths`) | `src/pages/_views/CoursePage.astro` |
| `/pricing/` | `src/pages/pricing.astro` | `src/pages/_views/PricingPage.astro` |
| `/faq/` | `src/pages/faq.astro` | `src/pages/_views/FaqPage.astro` |
| `/about/` | `src/pages/about.astro` | `src/pages/_views/AboutPage.astro` |
| `/mentors/` | `src/pages/mentors.astro` | `src/pages/_views/MentorsPage.astro` |
| `/contacts/` | `src/pages/contacts.astro` | `src/pages/_views/ContactsPage.astro` |
| `/404/` | `src/pages/404.astro` | `src/pages/_views/NotFoundPage.astro` |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | — |
| `/robots.txt` | `src/pages/robots.txt.ts` | — |
| `/og/[slug].png` | `src/pages/og/[slug].png.ts` (`getStaticPaths`) | — |

Курсы (6 плоских URL): `/courses/chatgpt-dlya-raboty/`, `/courses/neyroseti-s-nulya/`,
`/courses/video-s-ii/`, `/courses/sayt-s-ii/`, `/courses/avtomatizatsiya-s-ii/`,
`/courses/ii-agenty-i-mcp/`.

## Контент-файлы

| Файл | Содержимое | Записей |
|---|---|---|
| `src/content/index.ts` | Сборка `contentBundle` из остальных файлов | — |
| `src/content/site.ts` | Бренд, навигация, `promo`, `footerNav`, `footerSections`, контакты, реквизиты, `uiCopy` | 1 сайт |
| `src/content/pages.ts` | Тексты и SEO страниц, секции главной и внутренних, `news` главной, включая 404 | 8 (7 индексируемых + 404) |
| `src/content/hub.ts` | Тексты главной/каталога, шаги, FAQ, ключи | 1 хаб |
| `src/content/categories.ts` | Направления: описание, SEO, FAQ, ключи, иконки | 7 |
| `src/content/courses.ts` | Курсы: программа, обложки `cover-*`, SEO, FAQ, ключи | 6 |
| `src/content/pricing.ts` | Два тарифа: `courses` — «Подписка» 1 199 ₽/мес и `courses-support` — «Подписка с сопровождением» 4 999 ₽/мес (через `/contacts/`). В карточке второго тарифа три пункта: «Всё, что входит в подписку», «Сопровождение по ходу обучения», «Помощь с уроками и практикой на вашей задаче»; отдельного описания формата нет | 2 |
| `src/content/faq.ts` | Общий FAQ (6 вопросов) и объединённый FAQ | 6 общих; 49 уникальных в объединённом |
| `src/content/mentors.ts` | Профиль руководителя и основателя ПоКОДим.РФ Дениса Митрофанова | 1 |
| `src/content/reviews.ts` | Отзывы: 6 черновых примеров с видимой меткой «Пример отзыва»; карточка — `src/entities/review-card/ReviewCard.astro`, секция — `src/widgets/testimonials-section/` | 6 (черновые) |
| `src/content/articles.ts` | Статьи | 0 |

На `/pricing/` в контенте остались только `hero` и секция `pricing-details` (`pricing`,
`faq`, `cta` удалены, helper `pricingFaq` убран); на `/about/` удалён `about.cta`, CTA-полоса
приходит из корневого `cta`. Поля `pricing` в `PageContent` больше нет; на главной
остаётся `faq`, но `HomePage` его не рендерит. Из `UiCopy` удалён 31 неиспользуемый ключ
(включая `courseEyebrow`, `languageLabel`, `languageValue`, `accessLabel`); в словаре
осталось 91 поле. Данные ролей `roleTracks` удалены из контента, типов и схем. `StepsSection`
и `CtaSection` не принимают проп `ui`.

Типы, схемы и адаптеры: `src/shared/api/content/types.ts`, `schema.ts`, `repository.ts`,
`local.ts`, `http.ts`, `index.ts`. Общая логика каталога — `src/features/catalog-filter/state.ts`.

## Скрипты

| Файл | Команда | Назначение |
|---|---|---|
| `scripts/check-seo.mjs` | `npm run seo:check` | SEO-инварианты собранного `dist/` |
| `scripts/check-budget.mjs` | `npm run budget` | Бюджеты JS/CSS/первого экрана/woff2 на всех 14 HTML-страницах, включая 404 |
| `scripts/check-fsd.mjs` | `npm run check:fsd` (также в `npm run lint`) | Порядок слоёв FSD и запрет межслайсовых импортов в entities/features/widgets |
| `scripts/lighthouse.mjs` | `npm run lhci` | Локальный сервер над `dist/` + `@lhci/cli` |
| `package.json` (`check`) | `npm run check` | lint → typecheck → build → budget → seo:check → lhci; для lhci нужен Chrome |
| `.github/workflows/ci.yml` | — | CI: Node 22, install, lint (ESLint + FSD), typecheck, build, budget, seo:check, Chrome, lhci |

## Методика подсчёта компонентов

Считаются папки компонентов и файлы компонентов (`.astro` и `.tsx`) в слоях `src/shared/ui`,
`src/entities`, `src/features`, `src/widgets`, `src/layouts`. Не считаются: маршрутные файлы
`src/pages/**`, страницы-композиции `src/pages/_views/**`, публичные входы `index.ts`, данные
иконок `icons.ts`, стили, конфиги, контент.

| Слой | Папок | Файлов компонентов | Уникальных имён |
|---|---:|---:|---:|
| `shared/ui` | 15 | 16 | 15 (`Icon` имеет Astro- и React-реализации) |
| `entities` | 10 | 12 | 12 (`mentor-card` — 3 компонента в одной папке) |
| `features` | 4 | 5 | 5 (`CatalogFilter`, `CatalogSearch` в одной папке) |
| `widgets` | 26 | 27 | 27 (`HeroSection`, `HeroLessonsChart` в одной папке) |
| `layouts` | — (2 файла слоя) | 2 | 2 |
| **Итого** | **55 папок** | **62 файла** | **61** |

Все 55 папок слоёв `shared/ui`, `entities`, `features` и `widgets` имеют публичный вход
`index.ts`: Astro-компоненты реэкспортируют `default`, React — именованные экспорты.
`layouts` — два файла слоя без папок и `index.ts`. Без учёта `layouts` — 55 папок, 60 файлов /
59 уникальных имён; требование «не менее 50» выполнено. Страницы `_views` (9 файлов) в счёт
не входят.

`Icon` (`Icon.astro` + `Icon.tsx`) — один компонент с двумя рендерами; `Icon.tsx` — публичный
вход `shared/ui/icon` для React-острова `CatalogFilter`. `CatalogSearch` и
`HeroLessonsChart` — отдельные компоненты в общих папках. `Card`, `IconBadge`, `FeatureCard`
удалены и в счёт не входят.

## Инвентарь компонентов

### shared/ui — 15 папок, 16 файлов, 15 имён

| Компонент | Путь | Назначение и варианты |
|---|---|---|
| Badge | `src/shared/ui/badge/Badge.tsx` | Бейдж-пилюля; `variant`: `soft`, `outline`, `highlight`, `accent`; экспортирует `badgeVariants`; используется в `LessonItem`. |
| Breadcrumbs | `src/shared/ui/breadcrumbs/Breadcrumbs.astro` | Навигация-крошки (`items`, `ariaLabel`); используется в `PageHero`. |
| Button | `src/shared/ui/button/Button.tsx` | React-кнопка; `variant`: `default`, `secondary`, `outline`, `ghost`, `highlight`; `size`: `sm` (44px), `md` (48px), `lg` (56px), `pill` (62px), `icon` (48px); `asChild`; экспортирует `buttonVariants`; используется в `CatalogFilter`, а `buttonVariants` — в `LinkButton`. |
| Container | `src/shared/ui/container/Container.astro` | Ширина 1320px и боковые отступы 12px; используется страницами и секциями. |
| Eyebrow | `src/shared/ui/eyebrow/Eyebrow.astro` | Надзаголовок-пилюля (`default` 38px, `hero` 40px); используется в `HeroSection`, `SectionHeader`. |
| Icon | `src/shared/ui/icon/Icon.astro`, `Icon.tsx` | Инлайн-SVG из `icons.ts` (21 иконка); `name`, `size`, `strokeWidth`, `ariaHidden`, `label`; Astro- и React-версии; `index.ts` экспортирует React-версию. |
| Input | `src/shared/ui/input/Input.tsx` | Поле ввода 48px, `rounded-sm`, `border-input`, `aria-invalid`; используется в `CatalogFilter`. |
| Label | `src/shared/ui/label/Label.tsx` | Label на Radix; используется в `CatalogFilter`. |
| LinkButton | `src/shared/ui/link-button/LinkButton.astro` | Ссылка в стиле кнопки; варианты и размеры из `buttonVariants`, `arrow`, `external`; используется во всех секциях. |
| Logo | `src/shared/ui/logo/Logo.astro` | Текстовый логотип-ссылка: `href`, `brand`, `tone` (`default`/`inverse`), `size` (`header`/`footer`); используется в `SiteHeader` и `SiteFooter`; растровый `/assets/brand/logo-pokodim-480.png` остаётся только для JSON-LD `Organization`. |
| PageHero | `src/shared/ui/page-hero/PageHero.astro` | Hero внутренней страницы: H1 48px, крошки, лид, `bg-hero-rays`; проп `titleNowrap` не даёт переносить подстроку H1; используется во всех внутренних страницах, включая курс и 404. |
| Prose | `src/shared/ui/prose/Prose.astro` | Типографика для HTML-текста; используется через `SeoText`. |
| Section | `src/shared/ui/section/Section.astro` | Секция; `tone`: `default`/`muted`/`ink`/`none`, `spacing`: `default`/`tight`/`top`/`bottom`/`none`; используется большинством виджетов и страницами. |
| SectionHeader | `src/shared/ui/section-header/SectionHeader.astro` | Заголовок секции: eyebrow, H2/H3, лид, слот действий, `align`: `left`/`center`; проп `titleNowrap` не даёт переносить подстроку заголовка; используется секциями и `AboutContent`. |
| SkipLink | `src/shared/ui/skip-link/SkipLink.astro` | Ссылка «перейти к содержимому» (`min-h-11`); используется в `BaseLayout`. |

### entities — 10 папок, 12 компонентов

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CategoryCard | `src/entities/category-card/CategoryCard.astro` | Карточка направления 201×237, radius 16, 7 тонов (первый `#56755e`), номер-круг 30px, ссылка на фильтр | `CategoriesSection` |
| ContactChannel | `src/entities/contact-channel/ContactChannel.astro` | Канал связи: иконка 50×50, подпись, значение, ссылка/примечание; ссылка значения `min-h-6` | `ContactsContent` |
| CourseCard | `src/entities/course-card/CourseCard.astro` | Карточка курса: обложка 414/236, направление, уровень, H3, цена, уроки, длительность, бесплатный урок, CTA `size="sm"` 44px | `FeaturedCoursesSection`, `CatalogGrid`, `RelatedCoursesSection` |
| FaqRow | `src/entities/faq-row/FaqRow.astro` | Вопрос на нативном `details`/`summary`; блок radius 14, активный блок `bg-primary`, иконка-круг 35px | `FaqAccordion` |
| LessonItem | `src/entities/lesson-item/LessonItem.astro` | Урок программы: номер, название, темы, длительность, бейдж «Бесплатно» (`Badge`) | `CourseProgramSection` |
| LeadMentorCard | `src/entities/mentor-card/LeadMentorCard.astro` | Карточка руководителя (Денис Митрофанов): фото, роль, имя, био, темы, highlights, CTA; `variant`: `feature`/`compact`, `showHighlights`, `linkLabel` | `AboutContent`, `CourseInstructorsSection`, `TeachersSection` |
| LeadMentorProfile | `src/entities/mentor-card/LeadMentorProfile.astro` | Расширенный профиль руководителя: фото, роль, имя, био, темы, «Опыт», блоки «Роль», «Где применяется», ссылки и курсы направления | `MentorsContent` |
| MentorMedia | `src/entities/mentor-card/MentorMedia.astro` | Изображение из `avatar`: размеры, `loading`/`decoding`, `object-cover`, hover-zoom | `LeadMentorCard`, `LeadMentorProfile` |
| PlanCard | `src/entities/plan-card/PlanCard.astro` | Карточка тарифа (`data-plan-card`): название, цена, описание, кнопка, преимущества, примечание; `variant`: `default`/`accent` (у второй карточки зелёная кнопка) | `PricingSection` |
| ReviewCard | `src/entities/review-card/ReviewCard.astro` | Карточка отзыва: видимая метка «Пример отзыва» у `draft`, текст, подпись автора и курса; без звёзд и чисел | `TestimonialsSection` |
| SeoText | `src/entities/seo-text/SeoText.astro` | HTML в `Prose`, опциональная ARIA-метка | `CourseInfoSection`, `SeoSection` |
| StepItem | `src/entities/step-item/StepItem.astro` | Шаг: круг 420px на ≥1400 с пунктирным кольцом или карточка radius 16 | `StepsSection` |

### features — 4 папки, 5 компонентов

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CatalogFilter | `src/features/catalog-filter/CatalogFilter.tsx` | React-остров `client:visible`: поиск, направления, уровень, сброс, URL-синхронизация, TanStack Query; кнопки — `Button`; логика — в `state.ts` | `CoursesPage` |
| CatalogSearch | `src/features/catalog-filter/CatalogSearch.astro` | Astro-тулбар: счётчик и GET-форма поиска; inline JSON и лёгкий скрипт на `state.ts` | `CoursesPage` |
| CourseTabsNav | `src/features/course-tabs-nav/CourseTabsNav.astro` | Якорная навигация по разделам курса | `CoursePage` |
| FaqAccordion | `src/features/faq-accordion/FaqAccordion.astro` | Список `FaqRow` с общей ARIA-меткой | `FaqSection`, `CourseInfoSection` |
| MobileMenu | `src/features/mobile-menu/MobileMenu.astro` | Нативное меню на `details` + скрипт: focus trap, Escape, `aria-expanded`, `aria-label`, блокировка прокрутки; без директивы гидрации; скрыто на ≥1200 в шапках | `SiteHeader` |

### widgets — 26 папок, 27 компонентов

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| AboutContent | `src/widgets/about-content/AboutContent.astro` | `/about/`: блок «О школе» с вкладками, счётчики, 3 карточки навыков, карточка руководителя Дениса Митрофанова, затем слот CTA | `AboutPage` |
| AboutSection | `src/widgets/about-section/AboutSection.astro` | Секция о школе на главной: коллаж из `scene-about-*`, 3 пункта, CTA | `HomePage` |
| CatalogGrid | `src/widgets/catalog-grid/CatalogGrid.astro` | Сетка карточек курса и пустое состояние | `CoursesPage` |
| CategoriesSection | `src/widgets/categories-section/CategoriesSection.astro` | Лента направлений `scroll-rail` | `HomePage` |
| ContactsContent | `src/widgets/contacts-content/ContactsContent.astro` | Карточка помощи, каналы связи, реквизиты; без формы | `ContactsPage` |
| CountersSection | `src/widgets/counters-section/CountersSection.astro` | Тёмная панель счётчиков (`bg-band`, фон `counters-waves.webp`): белые числа, стеклянная pill-подпись; сетка 2/3/5 | `HomePage` |
| CourseHero | `src/widgets/course-hero/CourseHero.astro` | Обложка, карточка деталей, слот контента (категория, H2, табы, панели) | `CoursePage` |
| CourseInfoSection | `src/widgets/course-info-section/CourseInfoSection.astro` | «О курсе»: описание, SEO-текст, FAQ курса | `CoursePage` |
| CourseInstructorsSection | `src/widgets/course-instructors-section/CourseInstructorsSection.astro` | Блок «Руководитель» курса: карточка Дениса Митрофанова (`LeadMentorCard`, `showHighlights={false}`), ссылка на `/mentors/#denis-mitrofanov`; fallback — нейтральная панель | `CoursePage` |
| CourseProgramSection | `src/widgets/course-program-section/CourseProgramSection.astro` | Программа из `LessonItem` | `CoursePage` |
| CourseReviewsSection | `src/widgets/course-reviews-section/CourseReviewsSection.astro` | Нейтральный блок отзывов (не меняется) | `CoursePage` |
| CtaSection | `src/widgets/cta-section/CtaSection.astro` | Тёмная полоса `band` с направлениями и CTA | `HomePage`, `AboutPage` |
| FaqSection | `src/widgets/faq-section/FaqSection.astro` | Секция FAQ с `FaqAccordion` | `FaqPage` |
| FeaturedCoursesSection | `src/widgets/featured-courses-section/FeaturedCoursesSection.astro` | Подборка курсов сеткой и ссылка «Все курсы (N)» | `HomePage` |
| FeaturesSection | `src/widgets/features-section/FeaturesSection.astro` | Split с `color-app-development.svg`, круглой плашкой и 5 pill-пунктами | `HomePage` |
| HeroSection | `src/widgets/hero-section/HeroSection.astro` | Hero-3: фон `bg-hero-rays`, волна, H1, CTA, иллюстрация, график и бейдж | `HomePage` |
| HeroLessonsChart | `src/widgets/hero-section/HeroLessonsChart.astro` | SVG-график уроков по курсам | `HeroSection` |
| MentorsContent | `src/widgets/mentors-content/MentorsContent.astro` | `/mentors/`: расширенный профиль Дениса Митрофанова (`LeadMentorProfile`) | `MentorsPage` |
| NewsSection | `src/widgets/news-section/NewsSection.astro` | Нейтральный блок новостей со ссылками на `/courses/` и `/faq/` | `HomePage` |
| PricingSection | `src/widgets/pricing-section/PricingSection.astro` | Пропсы `plans` (список `PricingPlan`), `ui`, `featuresTitle`; две карточки `PlanCard` одной высоты, от 768px в два столбца, вторая с `variant="accent"` (зелёная кнопка); без «Популярный» и переключателя месяц/год | `PricingPage` |
| RelatedCoursesSection | `src/widgets/related-courses-section/RelatedCoursesSection.astro` | Похожие курсы (до 3) | `CoursePage` |
| SeoSection | `src/widgets/seo-section/SeoSection.astro` | SEO-текст `max-w-[1000px]` | `CoursesPage` |
| SiteFooter | `src/widgets/site-footer/SiteFooter.astro` | Футер: мятный фон, 4 колонки, контакты, реквизиты; ссылки `min-h-11` | `PageLayout` |
| SiteHeader | `src/widgets/site-header/SiteHeader.astro` | Шапка: `default` (два яруса) и `floating` (плавающая зелёная), меню на `details`, `MobileMenu` (скрыт на ≥1200), скрипт `is-compact` | `PageLayout` |
| StepsSection | `src/widgets/steps-section/StepsSection.astro` | Шаги-круги (`id="steps"`) | `HomePage` |
| TeachersSection | `src/widgets/teachers-section/TeachersSection.astro` | Блок руководителя на главной: карточка Дениса Митрофанова (`LeadMentorCard`), CTA «Подробнее о Денисе»; fallback — нейтральная панель | `HomePage` |
| TestimonialsSection | `src/widgets/testimonials-section/TestimonialsSection.astro` | Пропсы `reviews`, `courses`, `ui`, заголовки и CTA секции; лента карточек отзывов `ReviewCard` из `src/content/reviews.ts` (6 черновых примеров с видимой меткой «Пример отзыва»); при пустом списке — прежний нейтральный блок; на экране от 1000px лента стартует со средней позиции, на узком — с первой карточки | `HomePage` |

### layouts — 2 компонента

| Компонент | Путь | Назначение |
|---|---|---|
| BaseLayout | `src/layouts/BaseLayout.astro` | Каркас HTML: `lang="ru"`, мета, OG/Twitter, JSON-LD, preload двух Inter, `theme-color #618169`, skip-link, слоты header/main/footer |
| PageLayout | `src/layouts/PageLayout.astro` | Обёртка `BaseLayout` с `SiteHeader` (`headerVariant`) и `SiteFooter` |

### pages/_views — 9 композиций (не входят в счёт компонентов)

`AboutPage.astro`, `ContactsPage.astro`, `CoursePage.astro`, `CoursesPage.astro`,
`FaqPage.astro`, `HomePage.astro`, `MentorsPage.astro`, `NotFoundPage.astro`,
`PricingPage.astro`.

## Сверка с `kit` в манифесте

`src/shared/theme/manifest.ts` содержит `kit` из **61 записи** (61 уникальное имя) по всем
слоям: `shared` — 15, `entities` — 12, `features` — 5, `widgets` — 27, `layouts` — 2.
Фактический инвентарь — 55 папок, 60 файлов компонентов + 2 файла `layouts` = 62 файла /
61 уникальное имя; совпадение один в один (61 = 61). Все пути в `kit` существуют;
удалённые компоненты (`Card`, `IconBadge`, `FeatureCard`, `CourseFacts`, `RoleTrackCard`,
`StatCard`, `ContactChannels`, `RoleTracksSection`, `Divider`, `Field`, `ImageFrame`,
`LinkArrow`, `StatItem`, `TagList`, `VisuallyHidden`) из кита убраны.

`usedIn` пересобраны по фактическим импортам и соответствуют коду: `Badge` — `LessonItem`;
`Button` — `CatalogFilter` и `LinkButton`; `Logo` — `SiteHeader` и `SiteFooter`; `Icon` —
22 потребителя, включая React-версию в `CatalogFilter` (`StepsSection` передаёт `IconName`
в `StepItem` и `Icon` не импортирует); `PageHero` — все внутренние
маршруты; `SectionHeader`/`Section`/`Container` — виджеты и `CoursesPage`/`NotFoundPage`;
`LinkButton` — 16 потребителей. `Icon.tsx` входит в одну запись `Icon` как React-реализация,
`CatalogSearch` и `HeroLessonsChart` — отдельные имена в общих папках. `recipe` соответствует
логическому порядку секций: на `/courses/[slug]/` табы и панели вложены в `CourseHero`, на
`/contacts/` реквизиты входят в `contacts`, на `/about/` порядок — `about`, `counters`,
`about-features`, `teachers`, `cta`.

Публичные входы: `index.ts` есть у всех 55 папок слоёв `shared/ui`, `entities`, `features` и
`widgets`; `layouts` — два файла слоя без папок и `index.ts`. Часть импортов идёт напрямую к
`.astro`-файлу — FSD-проверка это допускает.

Документация сверена с текущим манифестом; код и манифест этим воркером не правились.
