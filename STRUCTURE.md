# Структура репозитория

Фактическое дерево и инвентарь на 2026-12-29. Корень содержит только конфигурационные файлы,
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
│   │   ├── recipe.md
│   │   └── theme.md
│   └── seo/
│       ├── descriptions.md
│       ├── keywords.md
│       └── briefs/
│           ├── README.md
│           └── recommendations.md
├── openspec/changes/front-ai-kursov-na-astro-react-seo-karkas-i-dizain-113/
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon.png
│   ├── assets/
│   │   ├── backgrounds/mesh-08.svg
│   │   ├── brand/{logo-aicraft-480.png, logo-aicraft.png}
│   │   ├── icons/*.svg (12 файлов)
│   │   └── illustrations/*.svg (8 файлов)
│   └── fonts/{OFL.txt, onest-cyrillic.woff2, onest-latin.woff2}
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
| `src/content/site.ts` | Бренд, навигация, футер, контакты, реквизиты, `uiCopy` | 1 сайт |
| `src/content/pages.ts` | Тексты и SEO страниц, включая `news` главной | 8 (7 индексируемых + 404) |
| `src/content/hub.ts` | Тексты главной/каталога, роли, шаги, FAQ, ключи | 1 хаб |
| `src/content/categories.ts` | Направления: описание, SEO, FAQ, ключи | 7 |
| `src/content/courses.ts` | Курсы: программа, обложки, SEO, FAQ, ключи | 6 |
| `src/content/pricing.ts` | Тариф-подписка | 1 |
| `src/content/faq.ts` | Общий FAQ и объединённый FAQ | 6 общих; 52 уникальных в объединённом |
| `src/content/mentors.ts` | Менторы | 0 |
| `src/content/reviews.ts` | Отзывы | 0 |
| `src/content/articles.ts` | Статьи | 0 |

Типы, схемы и адаптеры: `src/shared/api/content/types.ts`, `schema.ts`, `repository.ts`,
`local.ts`, `http.ts`, `index.ts`.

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
| `shared/ui` | 24 | 25 | 24 (`Icon` имеет Astro- и React-реализации) |
| `entities` | 12 | 12 | 12 |
| `features` | 5 | 5 | 5 |
| `widgets` | 23 | 23 | 23 |
| `layouts` | — (2 файла слоя) | 2 | 2 |
| **Итого** | **64 папки** | **67 файлов** | **66** |

Все 64 папки слоёв `shared/ui`, `entities`, `features` и `widgets` имеют публичный вход
`index.ts` (57 добавлено, 7 было ранее): Astro-компоненты реэкспортируют `default`, React —
именованные экспорты. `layouts` — два файла слоя без папок и `index.ts`. Без учёта `layouts`
— 64 папки, 65 файлов / 64 уникальных имени; требование «не менее 50» выполнено. Страницы
`_views` (9 файлов) в счёт не входят.

`Card.tsx` экспортирует шесть именованных примитивов (`Card`, `CardHeader`, `CardTitle`,
`CardDescription`, `CardContent`, `CardFooter`) и в базовом подсчёте считается одним
файлом/одним именем; при развороте на экспорты прибавляется ещё 5 имён (66 + 5 = 71
уникальное имя, что совпадает с уникальными именами `kit`).

`Icon` (`Icon.astro` + `Icon.tsx`) — один компонент с двумя рендерами; в таблицах ниже он
указан одной строкой.

## Инвентарь компонентов

### shared/ui — 24 папки, 25 файлов, 24 имени

| Компонент | Путь | Назначение и варианты |
|---|---|---|
| Badge | `src/shared/ui/badge/Badge.tsx` | Бейдж-пилюля; `variant`: `soft`, `outline`, `highlight`, `accent`; экспортирует `badgeVariants`. Сам компонент не импортируется, но `badgeVariants` используется в `CourseCard`, `LessonItem`, `CourseHero`. |
| Breadcrumbs | `src/shared/ui/breadcrumbs/Breadcrumbs.astro` | Навигация-крошки (`items`, `ariaLabel`); используется в `PageHero`, `CourseHero`. |
| Button | `src/shared/ui/button/Button.tsx` | React-кнопка; `variant`: `default`, `secondary`, `outline`, `ghost`, `highlight`; `size`: `sm`, `md`, `lg`, `icon`; `asChild`; используется в `CatalogFilter`. |
| Card | `src/shared/ui/card/Card.tsx` | Набор примитивов карточки: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`. В текущих страницах не импортируется: сущности рисуют карточки собственными `article`/`div`. |
| Container | `src/shared/ui/container/Container.astro` | Ограничивает ширину 1280px и задаёт боковые отступы; используется секциями и страницами. |
| Divider | `src/shared/ui/divider/Divider.astro` | Горизонтальная линия `hr`; не используется. |
| Eyebrow | `src/shared/ui/eyebrow/Eyebrow.astro` | Надзаголовок-пилюля; используется в `HeroSection`, `PageHero`, `SectionHeader`. |
| Field | `src/shared/ui/field/Field.astro` | Обёртка `label` + подсказка/ошибка; не используется (`CatalogFilter` собирает поля сам). |
| IconBadge | `src/shared/ui/icon-badge/IconBadge.astro` | Иконка в круглой подложке; `size`: `sm`, `md`, `lg`; `tone`: `accent`, `highlight`, `muted`; используется в `FeatureCard`, `ContactChannel`. |
| Icon | `src/shared/ui/icon/Icon.astro`, `Icon.tsx` | Инлайн-SVG из карты `icons.ts` (16 иконок); Astro- и React-версии; `name`, `size`, `strokeWidth`, `label`; используется в шапке/футере, карточках, меню, крошках, CTA. |
| ImageFrame | `src/shared/ui/image-frame/ImageFrame.astro` | Рамка изображения с мягким mesh-фоном; `tone`: `plain`, `accent`, `muted`, `ink`; `rounded`: `none`, `sm`, `md`, `lg`, `xl`, `2xl`, `full`; используется в `HeroSection`, `CourseHero`, `CourseCard`. |
| Input | `src/shared/ui/input/Input.tsx` | Поле ввода; используется в `CatalogFilter`. |
| Label | `src/shared/ui/label/Label.tsx` | Label на Radix; используется в `CatalogFilter`. |
| LinkArrow | `src/shared/ui/link-arrow/LinkArrow.astro` | Текстовая ссылка со стрелкой; внутренняя/внешняя; используется в `RoleTrackCard`, `CourseCard`, `CourseHero`, `CourseInstructorsSection`, `RelatedCoursesSection`, `FaqSection`, `PricingSection`, `FeaturedCoursesSection`, `MentorsNotice`, `NewsSection`. |
| LinkButton | `src/shared/ui/link-button/LinkButton.astro` | Ссылка в стиле кнопки; варианты и размеры берёт из `buttonVariants`; используется в `HeroSection`, `CtaSection`, `PlanCard`, `CourseHero`, `SiteHeader`, `MentorsNotice`, `NotFoundPage`. |
| Logo | `src/shared/ui/logo/Logo.astro` | Логотип-ссылка; не используется: шапка и футер рисуют `img` напрямую. |
| PageHero | `src/shared/ui/page-hero/PageHero.astro` | Hero внутренней страницы: крошки, eyebrow, H1, лид, слот действий; используется в `CoursesPage`, `PricingPage`, `FaqPage`, `AboutPage`, `MentorsPage`, `ContactsPage`, `NotFoundPage`. |
| Prose | `src/shared/ui/prose/Prose.astro` | Типографика для HTML-текста; используется через `SeoText`. |
| Section | `src/shared/ui/section/Section.astro` | Секция с тоном (`default`, `muted`, `ink`, `none`) и отступами (`default`, `tight`, `none`); используется большинством виджетов. |
| SectionHeader | `src/shared/ui/section-header/SectionHeader.astro` | Заголовок секции: eyebrow, H2/H3, лид, слот действий, `align`: `left`, `center`; используется в секциях и на страницах. |
| SkipLink | `src/shared/ui/skip-link/SkipLink.astro` | Ссылка «перейти к содержимому»; используется в `BaseLayout`. |
| StatItem | `src/shared/ui/stat-item/StatItem.astro` | Число/метка; используется в `HeroSection`, `StatCard`. |
| TagList | `src/shared/ui/tag-list/TagList.astro` | Список тегов; `variant`: `soft`, `outline`; не используется. |
| VisuallyHidden | `src/shared/ui/visually-hidden/VisuallyHidden.astro` | Визуально скрытый текст; не используется. |

### entities — 12 компонентов

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CategoryCard | `src/entities/category-card/CategoryCard.astro` | Карточка направления: иконка, название, число курсов, ссылка на фильтр | `CategoriesSection` |
| ContactChannel | `src/entities/contact-channel/ContactChannel.astro` | Канал связи: иконка, подпись, значение, ссылка, примечание | `ContactChannels` |
| CourseCard | `src/entities/course-card/CourseCard.astro` | Карточка курса: обложка в `ImageFrame`, направление, название, лид, мета (уровень, уроки, длительность), бейдж бесплатного урока, CTA | `FeaturedCoursesSection`, `CatalogGrid`, `RelatedCoursesSection` |
| CourseFacts | `src/entities/course-facts/CourseFacts.astro` | Факты курса: уровень, уроки, длительность, формат, бесплатный урок | `CourseHero` |
| FaqRow | `src/entities/faq-row/FaqRow.astro` | Один вопрос на нативном `details`/`summary` | `FaqAccordion` |
| FeatureCard | `src/entities/feature-card/FeatureCard.astro` | Преимущество: иконка, заголовок, текст | `FeaturesSection`, `PricingPage`, `AboutContent` |
| LessonItem | `src/entities/lesson-item/LessonItem.astro` | Урок программы: номер, название, темы, длительность, бейдж «бесплатно» | `CourseProgramSection` |
| PlanCard | `src/entities/plan-card/PlanCard.astro` | Карточка тарифа: название, описание, цена или «стоимость уточняется», список преимуществ с галочками (разметка внутри), CTA | `PricingSection`, `PricingPage` |
| RoleTrackCard | `src/entities/role-track-card/RoleTrackCard.astro` | Строка редакционного списка ролей: номер, роль, задача, ссылка | `RoleTracksSection` |
| SeoText | `src/entities/seo-text/SeoText.astro` | HTML-текст в `Prose`, опциональная ARIA-метка | `CourseInfoSection`, `SeoSection` |
| StatCard | `src/entities/stat-card/StatCard.astro` | Карточка статистики | `AboutContent` |
| StepItem | `src/entities/step-item/StepItem.astro` | Шаг с номером, заголовком и текстом | `StepsSection` |

### features — 5 компонентов

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CatalogFilter | `src/features/catalog-filter/CatalogFilter.tsx` | React-остров `client:visible`: поиск, фильтр направления, счётчик, URL-синхронизация, TanStack Query | `CoursesPage` |
| ContactChannels | `src/features/contact-channels/ContactChannels.astro` | Список каналов связи из `ContactChannel` | `ContactsContent` |
| CourseTabsNav | `src/features/course-tabs-nav/CourseTabsNav.astro` | Липкая якорная навигация по разделам курса | `CoursePage` |
| FaqAccordion | `src/features/faq-accordion/FaqAccordion.astro` | Список `FaqRow` с общей ARIA-меткой | `FaqSection` |
| MobileMenu | `src/features/mobile-menu/MobileMenu.astro` | Astro-компонент с нативным `details` и скриптом: Escape, клик вне, возврат фокуса, обновление `aria-label`; без директивы гидрации | `SiteHeader` |

### widgets — 23 компонента

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| AboutContent | `src/widgets/about-content/AboutContent.astro` | Блок «О школе»: метрики и секции страницы | `AboutPage` |
| CatalogGrid | `src/widgets/catalog-grid/CatalogGrid.astro` | Сетка карточек курса и пустое состояние | `CoursesPage` |
| CategoriesSection | `src/widgets/categories-section/CategoriesSection.astro` | Секция направлений | `HomePage` |
| ContactsContent | `src/widgets/contacts-content/ContactsContent.astro` | Каналы связи и реквизиты | `ContactsPage` |
| CourseHero | `src/widgets/course-hero/CourseHero.astro` | Hero курса: крошки, направление, H1, лид, факты, CTA, обложка в `ImageFrame` (разметка внутри) | `CoursePage` |
| CourseInfoSection | `src/widgets/course-info-section/CourseInfoSection.astro` | Раздел «О курсе» с HTML-описанием и SEO-текстом | `CoursePage` |
| CourseInstructorsSection | `src/widgets/course-instructors-section/CourseInstructorsSection.astro` | Нейтральный блок «Преподаватели и менторы» со ссылкой на `/mentors/` | `CoursePage` |
| CourseProgramSection | `src/widgets/course-program-section/CourseProgramSection.astro` | Программа курса из `LessonItem` | `CoursePage` |
| CourseReviewsSection | `src/widgets/course-reviews-section/CourseReviewsSection.astro` | Нейтральный блок «Отзывов пока нет» | `CoursePage` |
| CtaSection | `src/widgets/cta-section/CtaSection.astro` | Финальный тёмный CTA-баннер | `HomePage`, `CoursesPage`, `CoursePage`, `PricingPage`, `FaqPage`, `AboutPage`, `MentorsPage`, `ContactsPage` |
| FaqSection | `src/widgets/faq-section/FaqSection.astro` | Секция FAQ с `FaqAccordion`, ссылкой «Все вопросы» | `HomePage`, `CoursesPage`, `CoursePage`, `PricingPage`, `FaqPage` |
| FeaturedCoursesSection | `src/widgets/featured-courses-section/FeaturedCoursesSection.astro` | Подборка курсов сеткой | `HomePage` |
| FeaturesSection | `src/widgets/features-section/FeaturesSection.astro` | Преимущества в колонках | `HomePage` |
| HeroSection | `src/widgets/hero-section/HeroSection.astro` | Split-hero главной: заголовок, лид, CTA, метрики, иллюстрация | `HomePage` |
| MentorsNotice | `src/widgets/mentors-notice/MentorsNotice.astro` | Уведомление «состав уточняется» с CTA | `MentorsPage` |
| NewsSection | `src/widgets/news-section/NewsSection.astro` | Нейтральный блок «Статьи и новости»: заголовок, текст, ссылки на `/courses/` и `/faq/` | `HomePage` |
| PricingSection | `src/widgets/pricing-section/PricingSection.astro` | Секция тарифа с `PlanCard` | `HomePage`, `CoursesPage` |
| RelatedCoursesSection | `src/widgets/related-courses-section/RelatedCoursesSection.astro` | Похожие курсы | `CoursePage` |
| RoleTracksSection | `src/widgets/role-tracks-section/RoleTracksSection.astro` | Редакционный список ролей | `HomePage` |
| SeoSection | `src/widgets/seo-section/SeoSection.astro` | SEO-текст на приглушённом фоне | `CoursesPage` |
| SiteFooter | `src/widgets/site-footer/SiteFooter.astro` | Футер: логотип, описание, навигация, контакты, реквизиты | `PageLayout` |
| SiteHeader | `src/widgets/site-header/SiteHeader.astro` | Липкая шапка: логотип, мега-меню на `details` с inline-скриптом (одно открыто, Escape, клик вне), CTA, `MobileMenu` | `PageLayout` |
| StepsSection | `src/widgets/steps-section/StepsSection.astro` | Шаги обучения из `StepItem` | `HomePage` |

### layouts — 2 компонента

| Компонент | Путь | Назначение |
|---|---|---|
| BaseLayout | `src/layouts/BaseLayout.astro` | Каркас HTML: `lang="ru"`, мета, OG/Twitter, JSON-LD, preload шрифтов, skip-link, слоты header/main/footer |
| PageLayout | `src/layouts/PageLayout.astro` | Обёртка `BaseLayout` с `SiteHeader` и `SiteFooter` |

### pages/_views — 9 композиций (не входят в счёт компонентов)

`AboutPage.astro`, `ContactsPage.astro`, `CoursePage.astro`, `CoursesPage.astro`,
`FaqPage.astro`, `HomePage.astro`, `MentorsPage.astro`, `NotFoundPage.astro`,
`PricingPage.astro`.

## Сверка с `kit` в манифесте

`src/shared/theme/manifest.ts` содержит `kit` из **72 записей** (71 уникальное имя) по всем
слоям: `shared` — 30, `entities` — 12, `features` — 5, `widgets` — 23, `layouts` — 2.
Фактический инвентарь — 64 папки, 65 файлов компонентов + 2 файла `layouts` = 67 файлов /
66 уникальных имён. Разница объясняется тем, что `Card` развёрнут в 6 записей (`Card` + 5
подкомпонентов), а `Icon` указан дважды — `Icon.astro` и `Icon.tsx`: 66 фактических имён +
5 подкомпонентов `Card` = 71 уникальное имя в ките, а с повторным `Icon` — 72 записи. Все
фактические компоненты в ките перечислены; путей к несуществующим компонентам нет.

Наблюдения по содержанию кита:

- **`usedIn` для `Button`.** В ките перечислены маршруты `/courses/`, `/pricing/`, `/404/` и
  секции hero, pricing, cta, course-hero, mentors-notice, header. Фактически `Button`
  импортируется только в `CatalogFilter`; в остальных местах используется `LinkButton` с
  теми же вариантами. `LinkButton` в ките перечислен отдельно и корректно.
- **`Badge`.** Сам компонент не импортируется; `usedIn` перечисляет места, где применяется
  `badgeVariants` (`CourseCard`, `CourseHero`, `LessonItem`). Неиспользуемые `Card`,
  `Divider`, `Field`, `Logo`, `TagList`, `VisuallyHidden` имеют пустой `usedIn` — это
  совпадает с кодом.
- **`Icon.tsx`.** В ките две записи `Icon`: у `.astro`-версии заполнен `usedIn`, у
  `.tsx`-версии — пусто; React-версия в текущих островах не импортируется.
- **`NewsSection`.** Виджет в ките есть (`usedIn: /`), но в `usedIn` общих примитивов
  `Container`, `Section`, `SectionHeader` и `LinkArrow` секция `news` не добавлена, хотя
  `NewsSection` их использует. Это остаточная неточность манифеста.
- **Варианты.** Button, Badge, Section, SectionHeader, ImageFrame, LinkButton, TagList и
  IconBadge в ките соответствуют фактическим `variant`/`size`/`tone`; у Card, Container,
  PageHero и других вариантов в ките нет, и это совпадает с кодом.
- **Публичные входы.** У всех 64 папок компонентов есть `index.ts`: Astro-компоненты
  реэкспортируют `default`, React — именованные экспорты. `shared/ui/icon/index.ts`
  экспортирует React-реализацию `Icon`; Astro-версия импортируется из `Icon.astro`.
  Часть импортов по-прежнему идёт напрямую к `.astro`-файлу. `layouts` — два файла слоя без
  папок и `index.ts`. Кит это не регламентирует.

Документация сверена с текущим манифестом; код и манифест этим воркером не правились.
