# Структура репозитория

Фактическое дерево и инвентарь на 2026-12-30 (после редизайна в стиле Framo, #116). Корень
содержит только конфигурационные файлы, исходники, `public/`, `scripts/`, `docs/` и
`openspec/`; `node_modules`, `dist`, `.astro`, `.lighthouseci` и `.env` в git не входят.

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
│   │   ├── framo-audit.md
│   │   ├── kit.md
│   │   ├── mystudy-audit.md
│   │   ├── recipe.md
│   │   └── theme.md
│   └── seo/
│       ├── descriptions.md
│       ├── keywords.md
│       ├── landing-keymap.md
│       └── briefs/
│           ├── README.md
│           └── recommendations.md
├── openspec/changes/
│   ├── front-ai-kursov-na-astro-react-seo-karkas-i-dizain-113/
│   ├── polnyi-redizain-fronta-kursov-po-referensam-mystudy-114/
│   └── redizain-fronta-v-stile-framo-116/
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon.png
│   ├── assets/
│   │   ├── backgrounds/{counters-waves.webp, mesh-08.svg}
│   │   ├── brand/{logo-pokodim-480.png}
│   │   ├── icons/*.svg (12 файлов)
│   │   ├── illustrations/*.svg (13 файлов)
│   │   └── mentors/denis-mitrofanov.webp
│   └── fonts/{OFL-Inter.txt, OFL-Unbounded.txt,
│              inter-cyrillic-latin.woff2, unbounded-cyrillic-latin.woff2}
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
    ├── middleware.ts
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
| `src/content/pages.ts` | Тексты и SEO страниц, секции главной и внутренних (`sections`: `text`, `cards`, `compare`, `faq`), `news` главной, включая 404 | 8 (7 индексируемых + 404) |
| `src/content/hub.ts` | Тексты главной/каталога (`h1`, `intro`, шаги с иллюстрациями, FAQ, ключи) | 1 хаб |
| `src/content/categories.ts` | Направления: описание, SEO, FAQ, ключи, иконки | 7 |
| `src/content/courses.ts` | Курсы: программа, обложки `cover-*`, секции (`text`, `cards`, `compare`), SEO, FAQ, ключи | 6 |
| `src/content/pricing.ts` | Два тарифа: `courses` — «Подписка» 1 199 ₽/мес и `courses-support` — «Подписка с сопровождением» 4 999 ₽/мес (через `/contacts/`). В карточке второго тарифа три пункта: «Всё, что входит в подписку», «Сопровождение по ходу обучения», «Помощь с уроками и практикой на вашей задаче»; отдельного описания формата нет | 2 |
| `src/content/faq.ts` | `faq` (20 вопросов, 5 групп по `group`), `homeFaq` (4 вопроса главной), `generalFaq` (6 общих, в текущих страницах не выводится) | 20 + 4 + 6 |
| `src/content/mentors.ts` | Профиль руководителя и основателя ПоКОДим.РФ Дениса Митрофанова | 1 |
| `src/content/reviews.ts` | Отзывы: 6 черновых примеров с видимой меткой «Пример отзыва»; карточка — `src/entities/review-card/ReviewCard.astro`, секция — `src/widgets/testimonials-section/` | 6 (черновые) |
| `src/content/articles.ts` | Статьи | 0 |

Структура `PageContent` включает `hero` (`eyebrow?`, `title`, `titleAccent?`,
`titleNowrap?`, `lead`), `categories`, `courses`, `about`, `counters`, `teachers`,
`features`, `steps`, `pricing`, `faq`, `news`, `testimonials`, `cta`, `sections`.
Поля `hero.lessons` и `hero.benefits` удалены из типа, схемы и контента. Секции
контента (`sections` у страницы и курса) — `ContentSection`: `text` (`paragraphs[]` с
`heading?`/`html`, `icon?`, `group?`), `cards` (`items[]` с `title`, `text`, `href?`,
`icon?`, `image?`, 3–6 штук, `note?`), `steps` (`items[]` с `image?`), `compare`
(`columns[]`, `rows[]`, `note?`), `faq` (`items[]`); общие поля — `id`, `kind`,
`eyebrow?`, `title`, `lead?`, `image?`, `cta?`. Поле `seoText` осталось в типах и схеме
(`PageContent`, `Course`), но в `pages.ts` и `courses.ts` не задано; `PageSection` в
объединении оставлен, в контенте не используется.
На главной рендерятся `pricing` (две карточки), `faq` (4 вопроса `homeFaq`) и `cta`;
счётчики получают `heading={page.counters}` и 4 значения. На `/pricing/`, `/about/`,
`/mentors/`, `/contacts/` тексты собраны в `sections`; на `/faq/` — 20 вопросов
`faq.ts` (5 групп), на `/courses/` и в курсах — `sections` и FAQ секций.
`StepsSection` и `CtaSection`
не принимают проп `ui`; подписи приходят отдельными пропсами. В `UiCopy` 97 полей, все
используются разметкой; поля `categoriesLabel`, `reviewPrevLabel`, `reviewNextLabel`,
`openMenu`, `closeMenu` удалены, добавлен `menuLabel`. Общие значения по умолчанию для
девяти подписей (`allPlans`, `marqueePause`, `askQuestion`, `menuLabel`, `mentorRoleTitle`,
`mentorApplicationsTitle`, `mentorExperienceTitle`, `mentorCoursesTitle`, `mentorMoreLabel`)
лежат в `src/shared/api/content/ui-copy-defaults.ts` (`uiCopyFallbacks`): их берёт
`src/content/site.ts`, а `cmsUiCopySchema` подставляет их для старого ответа CMS без новых
полей. Данные ролей `roleTracks` удалены из контента, типов и схем.

Типы, схемы и адаптеры: `src/shared/api/content/types.ts`, `schema.ts`, `repository.ts`,
`local.ts`, `http.ts`, `index.ts`, `ui-copy-defaults.ts`. Общая логика каталога —
`src/features/catalog-filter/state.ts`. Контентные секции: `src/shared/lib/content-sections.ts`
(выбор, группы, фоны, FAQ из секций, финальный CTA), `src/shared/lib/illustrations.ts`
(bounds и full-bleed), `src/shared/lib/email.ts` (`toAsciiEmail`, `linkifyEmails`),
`src/shared/lib/typography.ts` (`normalizePriceSpacing`, `normalizeContentTypography`,
`escapeHtml`, `protectHyphenatedText`, `protectHyphenatedWords`, `formatContentHtml`);
`src/middleware.ts` оборачивает дефисные слова в HTML-ответах.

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
иконок `icons.ts`, утилита `src/shared/ui/heading/title-parts.ts` (папка без компонента),
стили, конфиги, контент.

| Слой | Папок | Файлов компонентов | Уникальных имён |
|---|---:|---:|---:|
| `shared/ui` | 17 | 18 | 17 (`Icon` имеет Astro- и React-реализации) |
| `entities` | 10 | 12 | 12 (`mentor-card` — 3 компонента в одной папке) |
| `features` | 4 | 5 | 5 (`CatalogFilter`, `CatalogSearch` в одной папке) |
| `widgets` | 27 | 35 | 35 (`content-sections` — 9 компонентов в одной папке) |
| `layouts` | — (2 файла слоя) | 2 | 2 |
| **Итого** | **58 папок** | **72 файла** | **71** |

57 из 58 папок слоёв `shared/ui`, `entities`, `features` и `widgets` имеют публичный вход
`index.ts`: Astro-компоненты реэкспортируют `default`, React — именованные экспорты;
`shared/ui/framed-image` входа не имеет, компонент импортируется напрямую.
`layouts` — два файла слоя без папок и `index.ts`. Без учёта `layouts` — 58 папок, 70
файлов / 69 уникальных имён; требование «не менее 50» выполнено. Страницы `_views` (9
файлов) в счёт не входят.

`Icon` (`Icon.astro` + `Icon.tsx`) — один компонент с двумя рендерами; `Icon.tsx` — публичный
вход `shared/ui/icon` для React (в разметке не используется). `CatalogSearch` — отдельный
компонент в папке `catalog-filter`. В `shared/ui` также `FramedImage` и `TitleParts`
(в `heading` рядом с утилитой `splitTitle`). `Card`, `IconBadge`,
`FeatureCard` удалены ещё в #114 и в счёт не входят.

## Инвентарь компонентов

### shared/ui — 17 папок, 18 файлов, 17 имён

| Компонент | Путь | Назначение и варианты |
|---|---|---|
| Badge | `src/shared/ui/badge/Badge.tsx` | Бейдж-пилюля; `variant`: `soft`, `accent`, `ink`; экспортирует `badgeVariants`; используется в `LessonItem`. |
| Breadcrumbs | `src/shared/ui/breadcrumbs/Breadcrumbs.astro` | Навигация-крошки (`items`, `ariaLabel`); ссылки 44px; используется в `PageHero`. |
| Button | `src/shared/ui/button/Button.tsx` | React-кнопка; `variant`: `primary`, `dark`, `outline`; `size`: `sm` (44px), `md` (44px), `pill` (50px); `asChild`; экспортирует `buttonVariants`; в разметке используется только через `buttonVariants` в `LinkButton`. |
| Container | `src/shared/ui/container/Container.astro` | Ширина `min(80rem, 1320px)` (1280) и поля `clamp(1.25rem, 5vw, 2.5rem)`; используется страницами и секциями. |
| Eyebrow | `src/shared/ui/eyebrow/Eyebrow.astro` | Надзаголовок 16px 600 uppercase `primaryInk` (на ink — `tertiary`, на жёлтом — ink); используется в `HeroSection`, `SectionHeader`, `AboutSection`, `CountersSection`, `FeaturesSection`, `TestimonialsSection`. |
| FramedImage | `src/shared/ui/framed-image/FramedImage.astro` | Иллюстрация секции: при наличии bounds в `getIllustrationBounds` обрезает SVG через `aspect-ratio` и абсолютное позиционирование, иначе выводит `<img>` на всю ширину; `alt=""` по умолчанию, `loading="lazy"`; используется в `ContentText` и `ContentCards`. |
| Icon | `src/shared/ui/icon/Icon.astro`, `Icon.tsx` | Инлайн-SVG из `icons.ts` (21 иконка); `name`, `size`, `strokeWidth`, `ariaHidden`, `label`; Astro- и React-версии; `index.ts` экспортирует React-версию. |
| Input | `src/shared/ui/input/Input.tsx` | Поле `.form-input` (50px, радиус 15, рамка `controlBorder`, `aria-invalid`); в разметке не используется. |
| Label | `src/shared/ui/label/Label.tsx` | Label на Radix, 16px 600; в разметке не используется. |
| LinkButton | `src/shared/ui/link-button/LinkButton.astro` | Ссылка в стиле кнопки; варианты и размеры из `buttonVariants`, `arrow` (чип 36px), `external`; используется во всех секциях. |
| Logo | `src/shared/ui/logo/Logo.astro` | Текстовый логотип-ссылка: `href`, `brand`, `size` (`header`/`footer`), Unbounded 800, слово «КОД» — `primary`; используется в `SiteHeader` и `SiteFooter`; растровый `/assets/brand/logo-pokodim-480.png` остаётся только для JSON-LD `Organization`. |
| PageHero | `src/shared/ui/page-hero/PageHero.astro` | Hero внутренней страницы: `.custom-glow`, крошки, H1 `.type-page-title` (`clamp(1.75rem, 9.1vw, 5rem)` — 32,8/35,5/80 на 360/390/1440), лид, опциональное медиа 16:7/4:3; пропсы `titleAccent`, `titleNowrap`, `align`, `figure`; используется на всех внутренних страницах, включая `/about/` (с медиа) и 404 (центр, свой clamp 36–72). |
| Prose | `src/shared/ui/prose/Prose.astro` | Типографика `.custom-prose` для HTML-текста; используется через `SeoText`. |
| Section | `src/shared/ui/section/Section.astro` | Секция; `background`: `background`/`card`/`stage`/`ink`/`hot`, `spacing`: `default`/`both` (`both` — 96/60); используется большинством виджетов и страницами. |
| SectionHeader | `src/shared/ui/section-header/SectionHeader.astro` | Заголовок секции: `eyebrow`, H2/H3, лид, слот `actions`, `align`, `titleAccent`, `titleNowrap`, `titleId`; используется секциями, `ContentText`, `ContentTextContent`, `ContentCards`, `ContentSteps`, `ContentCompare`, `ContentFaq`. |
| SkipLink | `src/shared/ui/skip-link/SkipLink.astro` | Ссылка «перейти к содержимому» (`min-h-11`); используется в `BaseLayout`. |

`src/shared/ui/heading/` — компонент `TitleParts.astro` (рендер частей заголовка с
`.custom-key`) и утилита `splitTitle` (`title-parts.ts`, `index.ts`); используется в
`PageHero`, `SectionHeader`, `HeroSection`, `AboutSection`, `CtaSection`; в `kit` входит
запись `Heading`.

### entities — 10 папок, 12 компонентов

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CategoryCard | `src/entities/category-card/CategoryCard.astro` | Карточка направления radius 30, padding 34,4 (≤767 — 24), иконка 60px в круге stage, стрелка 44px, H3 23,4 600, текст 17, счётчик курсов; ссылка на фильтр | `CategoriesSection` |
| ContactChannel | `src/entities/contact-channel/ContactChannel.astro` | Канал связи: иконка 44px в круге `card`, подпись, значение, ссылка/примечание; ссылка 44px | `ContactsContent` (виджет в текущих страницах не используется) |
| CourseCard | `src/entities/course-card/CourseCard.astro` | Карточка курса: `custom-card` radius 30, padding 16/20, обложка 4:3 radius 30, чип категории, H3 24/30 600, мета 16, «Первый урок бесплатно», цена, pill-CTA 44px | `FeaturedCoursesSection`, `CatalogGrid`, `RelatedCoursesSection`, `MentorsContent` |
| FaqRow | `src/entities/faq-row/FaqRow.astro` | Вопрос на нативном `details`/`summary` с `name`; блок radius 30, открытый — иконка `bg-hot`; вопрос 19/1,6 600, ответ 17/1,6 через `set:html` и `linkifyEmails` | `FaqAccordion` |
| LessonItem | `src/entities/lesson-item/LessonItem.astro` | Урок программы: номер в круге 44px, название 19 600, темы 17, длительность 16, бейдж «Бесплатно» (`Badge accent`), карточка radius 30 padding 24/28 | `CourseProgramSection` |
| LeadMentorCard | `src/entities/mentor-card/LeadMentorCard.astro` | Карточка руководителя Дениса Митрофанова: 704px, radius 30, тень `soft`, аватар 72/99, имя Unbounded 24, роль 16 `primaryInk`, био 17/27,2, CTA-pill | `AboutPage` (медиа-слот `ContentSections`), `AboutContent` (не используется), `CourseInstructorsSection`, `TeachersSection` |
| LeadMentorProfile | `src/entities/mentor-card/LeadMentorProfile.astro` | Расширенный профиль: фото 4:5 sticky, роль, имя, био, темы, факты `dl` 2→3→4, ссылки, блоки «Роль», «Где применяется», «Опыт» | `MentorsContent` (виджет в текущих страницах не используется) |
| MentorMedia | `src/entities/mentor-card/MentorMedia.astro` | Изображение из `avatar`: размеры, `loading`/`decoding`, `object-cover`, фон stage | `LeadMentorCard`, `LeadMentorProfile` |
| PlanCard | `src/entities/plan-card/PlanCard.astro` | Карточка тарифа (`data-plan-card`/`data-plan-id`): `variant` `light`/`ink`, radius 42, padding 28–40, цена 44–60, пункты с чеком 24 (`text-primary` на light, `text-accent` на ink), CTA внизу; без бейджа популярности | `PricingSection` |
| ReviewCard | `src/entities/review-card/ReviewCard.astro` | Карточка отзыва: метка «Пример отзыва» у `draft`, иконка `chat.svg` 44px, текст 17/1,6, курс 16 600; без имён/фото/звёзд/чисел | `TestimonialsSection` |
| SeoText | `src/entities/seo-text/SeoText.astro` | HTML в `Prose`, опциональная ARIA-метка | `ContentTextContent`, `CourseInfoSection`, `SeoSection` (не используется) |
| StepItem | `src/entities/step-item/StepItem.astro` | Шаг: опциональная иллюстрация 4:3 (`custom-media`), линия `border-top`, жёлтая точка 14px, CSS-счётчик 01–04 Unbounded, H3 25/30 600, текст 17/26,4 `soft` max 18rem; `reserveMedia` держит место под картинку | `StepsSection`, `ContentSteps` |

### features — 4 папки, 5 компонентов

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| CatalogFilter | `src/features/catalog-filter/CatalogFilter.tsx` | React-остров `client:visible`: pill-фильтры «Направления» и «Уровень» на радио (44px), сброс, URL-синхронизация, TanStack Query, радиокнопки привязаны к форме `catalog-search-form`; логика — в `state.ts` | `CoursesPage` |
| CatalogSearch | `src/features/catalog-filter/CatalogSearch.astro` | Astro-тулбар: счётчик и GET-форма поиска (`q`, 50px, кнопка 44px); inline JSON и лёгкий скрипт на `state.ts` | `CoursesPage` |
| CourseTabsNav | `src/features/course-tabs-nav/CourseTabsNav.astro` | Якорные pill-ссылки по разделам курса (`#info`, `#program`, `#instructors`, `#reviews`), лента со snap; активная вкладка подсвечивается по hash и прокрутке скриптом `IntersectionObserver`, а если пересечений нет — пересчётом по позиции; ей ставится `aria-current="location"` | `CoursePage` |
| FaqAccordion | `src/features/faq-accordion/FaqAccordion.astro` | Список `FaqRow`; `openFirst`, `name`, `ariaLabel`, `headingLevel` | `FaqSection` (`name="faq"`), `CourseInfoSection`, `ContentFaq` (без `name`) |
| MobileMenu | `src/features/mobile-menu/MobileMenu.astro` | Нативное меню на `details` + скрипт: focus trap, Escape (сначала вложенное подменю), `aria-expanded`, фиксированная подпись `ui.menuLabel`, клик вне; при переходе через 1280px меню и вложенные `details` закрываются; бургер 44px; без директивы гидрации; скрыто на ≥1280 | `SiteHeader` |

### widgets — 27 папок, 35 компонентов

| Компонент | Путь | Назначение | Где используется |
|---|---|---|---|
| AboutContent | `src/widgets/about-content/AboutContent.astro` | `/about/` по прежней версии: вкладки на radio + `:has()`, счётчики (слот), 3 карточки навыков, карточка руководителя, слот CTA | В текущих страницах не используется |
| AboutSection | `src/widgets/about-section/AboutSection.astro` | Секция о школе на главной: stage-сцена с glow, H2 с `.custom-key`, 3 пункта с иллюстрациями (`FeatureItem.image`) и иконкой 48px, CTA | `HomePage` |
| CatalogGrid | `src/widgets/catalog-grid/CatalogGrid.astro` | Сетка 1/2/3 карточек курса и пустое состояние `[data-catalog-empty]` | `CoursesPage` |
| CategoriesSection | `src/widgets/categories-section/CategoriesSection.astro` | Сетка направлений 1/2/3 на `#ffffff` | `HomePage` |
| ContactsContent | `src/widgets/contacts-content/ContactsContent.astro` | `/contacts/` по прежней версии: карточка помощи 7fr, sticky stage-панель каналов 5fr, реквизиты на `#e7e3ff`; без формы | В текущих страницах не используется |
| ContentCards | `src/widgets/content-sections/ContentCards.astro` | Секция `cards`: `SectionHeader`, сетка 1/2/3 (4 карточки — 2/4), карточка `custom-card` с `FramedImage` или иконкой 48px, H3 20, текст с `linkifyEmails`, ссылка при `href`; `note`, `cta` | `ContentSectionBody` |
| ContentCompare | `src/widgets/content-sections/ContentCompare.astro` | Секция `compare`: таблица `compare-table` radius 30, шапка ink, label строки `th`, значения `td` с `data-label`; на ≤640 шапка sr-only, строки — блоки; `note`, `cta` | `ContentSectionBody` |
| ContentFaq | `src/widgets/content-sections/ContentFaq.astro` | Секция `faq`: сетка 5fr/7fr (в `embedded` — колонка), `SectionHeader` с `cta`, `FaqAccordion` (h3, без `name`) | `ContentSectionBody` |
| ContentSectionBody | `src/widgets/content-sections/ContentSectionBody.astro` | Выбор рендера по `kind`: `text`, `cards`, `steps`, `compare`, `faq` | `ContentSections` |
| ContentSections | `src/widgets/content-sections/ContentSections.astro` | Контентные секции страницы: выбор, группировка `text` с одинаковым `group` в `ContentTextGroup`, чередование фонов (`assignContentBackgrounds`), `imageLeft` для текстов с картинкой, слот `mentor` (`mentorAfterId`), `embedded` | `CoursesPage`, `PricingPage`, `AboutPage`, `MentorsPage`, `ContactsPage`, `CourseInfoSection` |
| ContentSteps | `src/widgets/content-sections/ContentSteps.astro` | Секция `steps`: `SectionHeader`, `StepItem` с иллюстрациями, сетка 1/2/3/4 по числу шагов, `cta` | `ContentSectionBody` |
| ContentText | `src/widgets/content-sections/ContentText.astro` | Секция `text`: с картинкой — 7fr/5fr (медиа sticky, стороны чередуются, full-bleed для `scene-*`/`cover-*`/`mentors/`, иначе `FramedImage`), без картинки — 5fr/7fr, `embedded` — колонка | `ContentSectionBody` |
| ContentTextContent | `src/widgets/content-sections/ContentTextContent.astro` | Заголовок и абзацы `text`-секции: `SectionHeader`, `heading` → H3, HTML через `SeoText` с `linkifyEmails`, `cta` — `LinkButton` | `ContentText` |
| ContentTextGroup | `src/widgets/content-sections/ContentTextGroup.astro` | Группа `text`-секций с `group`: сетка карточек 2 (3 секции — 3), иконка 48px, H2 названия секции, абзацы с `linkifyEmails`; `heading` абзацев не выводится | `ContentSections` |
| CountersSection | `src/widgets/counters-section/CountersSection.astro` | Ink-панель `.custom-ink` на переданном фоне: значения, числа `clamp(2.125rem,1.25rem+3.4vw,4.3rem)` (68,8 на 1440; ≤479 — `clamp(1.5rem,8.2vw,2.125rem)`), подписи 16; опциональный `heading` (с ним — eyebrow, H2, лид и сетка 4fr/7fr на ≥1024; на главной передан `heading={page.counters}`, 4 значения), без него — равные 2 колонки (на `/about/`, 5 значений; последний нечётный занимает две колонки); стикера и растра нет | `HomePage` (`card`), `AboutPage` (`card`) |
| CourseHero | `src/widgets/course-hero/CourseHero.astro` | Обложка 4:3/16:7 radius 42, sticky карточка деталей (5 фактов, цена, CTA), слот контента (категория, табы, панели) | `CoursePage` |
| CourseInfoSection | `src/widgets/course-info-section/CourseInfoSection.astro` | «О курсе»: H2 «Описание», описание (HTML в `SeoText` или абзац), устаревший `seoText` (если задан), слот `ContentSections embedded`, H2 «Вопросы и ответы» и FAQ курса | `CoursePage` |
| CourseInstructorsSection | `src/widgets/course-instructors-section/CourseInstructorsSection.astro` | Блок «Руководитель» курса: `LeadMentorCard`, ссылка на `/mentors/#denis-mitrofanov`; fallback — нейтральная панель | `CoursePage` |
| CourseProgramSection | `src/widgets/course-program-section/CourseProgramSection.astro` | Программа из `LessonItem` | `CoursePage` |
| CourseReviewsSection | `src/widgets/course-reviews-section/CourseReviewsSection.astro` | Нейтральная карточка отзывов (без звёзд и имён) | `CoursePage` |
| CtaSection | `src/widgets/cta-section/CtaSection.astro` | Жёлтая панель `.custom-hot` на переданном фоне с 7 направлениями и CTA | `HomePage` (`card`), `AboutPage` (`stage`), `MentorsPage` (`stage`), `PricingPage` (`card`), `ContactsPage` (`card`) |
| FaqSection | `src/widgets/faq-section/FaqSection.astro` | Секция FAQ: сетка 5fr/7fr, sticky-заголовок с действием, опциональная иллюстрация в stage-панели (≥lg), `FaqAccordion` (`name="faq"`, `openFirst`); при `group` у вопросов — H2 групп (`faq-group-N`) и nav pill-ссылки | `HomePage` (4 вопроса `homeFaq`), `FaqPage` (20 вопросов, 5 групп) |
| FeaturedCoursesSection | `src/widgets/featured-courses-section/FeaturedCoursesSection.astro` | Подборка курсов сеткой и ссылка «Все курсы (N)» | `HomePage` |
| FeaturesSection | `src/widgets/features-section/FeaturesSection.astro` | Панель на stage с H2 (без акцента), иллюстрацией в левой колонке, 4 пунктами с чеком 26px и стикером «24 урока» | `HomePage` |
| HeroSection | `src/widgets/hero-section/HeroSection.astro` | Hero: H1 `.type-hero` с `.custom-key`, лид, CTA, сцена 42px с двумя вертикальными marquee из обложек, 3 стикера, кнопка паузы 44px | `HomePage` |
| MentorsContent | `src/widgets/mentors-content/MentorsContent.astro` | `/mentors/` по прежней версии: расширенный профиль Дениса Митрофанова и «Курсы направления» | В текущих страницах не используется |
| NewsSection | `src/widgets/news-section/NewsSection.astro` | Нейтральный callout-блок новостей со ссылками на `/courses/` и `/faq/` | `HomePage` |
| PricingSection | `src/widgets/pricing-section/PricingSection.astro` | Две карточки `PlanCard` (`light`/`ink`), сетка 1/2 (gap 24/40), опциональный заголовок с действием | `HomePage`, `PricingPage` |
| RelatedCoursesSection | `src/widgets/related-courses-section/RelatedCoursesSection.astro` | До 3 похожих курсов на `#e7e3ff` | `CoursePage` |
| SeoSection | `src/widgets/seo-section/SeoSection.astro` | SEO-текст в колонке 704px на `#e7e3ff` | В текущих страницах не используется |
| SiteFooter | `src/widgets/site-footer/SiteFooter.astro` | Футер: фон `#f7f5ff`, 4 колонки с `lg` (padding 96), 1 на мобиле, контакты, реквизиты; ссылки 44px; без формы и маркизы | `PageLayout` |
| SiteHeader | `src/widgets/site-header/SiteHeader.astro` | Одна sticky-шапка 48+76: промо, логотип, pill-меню с выпадающим «Курсы» (≥1280), поиск 44px, CTA 50px (≥1024), бургер (≤1279); скрипт схлопывания/скрытия (не схлопывается, пока фокус в topbar), `inert` на topbar в свёрнутом состоянии, закрытие меню при переходе через 1280px | `PageLayout` |
| StepsSection | `src/widgets/steps-section/StepsSection.astro` | Шаги-линии (`id="steps"`) с иллюстрациями, сетка 1/2/4 | `HomePage` |
| TeachersSection | `src/widgets/teachers-section/TeachersSection.astro` | Блок руководителя на главной: карточка Дениса Митрофанова, fallback — нейтральная панель | `HomePage` |
| TestimonialsSection | `src/widgets/testimonials-section/TestimonialsSection.astro` | Стена отзывов `ReviewCard` (6 черновых примеров с меткой «Пример отзыва»), sticky-заголовок на xl, snap-лента ниже 768 (в HTML `role="region"`/`tabindex="0"`/`aria-label`; скрипт снимает их, если лента не прокручивается, и возвращает при прокрутке); при пустом списке — нейтральная панель | `HomePage` |

### layouts — 2 компонента

| Компонент | Путь | Назначение |
|---|---|---|
| BaseLayout | `src/layouts/BaseLayout.astro` | Каркас HTML: `lang="ru"`, мета, OG/Twitter, JSON-LD, preload двух woff2 (`unbounded-cyrillic-latin`, `inter-cyrillic-latin`), `theme-color #f7f5ff`, skip-link, слоты header/main/footer, скрипт `motion.ts` |
| PageLayout | `src/layouts/PageLayout.astro` | Обёртка `BaseLayout` с `SiteHeader` и `SiteFooter` |

### pages/_views — 9 композиций (не входят в счёт компонентов)

`AboutPage.astro`, `ContactsPage.astro`, `CoursePage.astro`, `CoursesPage.astro`,
`FaqPage.astro`, `HomePage.astro`, `MentorsPage.astro`, `NotFoundPage.astro`,
`PricingPage.astro`.

## Сверка с `kit` в манифесте

`src/shared/theme/manifest.ts` содержит `kit` из **61 записи** (61 уникальное имя) по всем
слоям: `shared` — 16 (15 компонентов + утилита `Heading`), `entities` — 12, `features` — 5,
`widgets` — 26, `layouts` — 2. Фактический инвентарь — 58 папок, 72 файла компонентов
(70 в слоях + 2 `layouts`), 71 уникальное имя плюс утилита `splitTitle`. После добавления
`FramedImage`, `TitleParts` и виджета `content-sections` (9 компонентов) манифест не
обновлён: в `kit` нет этих 11 компонентов, `usedIn` и `recipe` не пересобраны под
контентные секции. Все пути в `kit` существуют; удалённые компоненты (`Card`, `IconBadge`,
`FeatureCard`, `CourseFacts`, `RoleTrackCard`, `StatCard`, `ContactChannels`,
`RoleTracksSection`, `Divider`, `Field`, `ImageFrame`, `LinkArrow`, `StatItem`, `TagList`,
`VisuallyHidden`) из кита убраны.

`usedIn` в манифесте относятся к прежнему набору компонентов: `Badge` — `LessonItem`;
`Button` — `LinkButton` (через `buttonVariants`); `Logo` — `SiteHeader` и `SiteFooter`;
`Icon` — 21 потребитель (React-версия в острове не используется); `PageHero` — все
внутренние маршруты; `Heading` — `AboutSection`, `CtaSection`, `HeroSection`, `PageHero`,
`SectionHeader`; `SectionHeader`/`Section`/`Container` — виджеты и
`CoursesPage`/`NotFoundPage`; `LinkButton` — 15 потребителей. Фактически `SectionHeader`
и `LinkButton` используются ещё и контентными секциями, `Section`/`Container` — в
`ContentSections`; `Icon.tsx` входит в одну
запись `Icon` как React-реализация, `CatalogSearch` — отдельное имя в папке
`catalog-filter`. `recipe` в манифесте описывает только верхнеуровневые секции: на
`/courses/[slug]/` табы и панели вложены в `CourseHero`, на `/contacts/` реквизиты входят
в `contacts`; контентные секции `/courses/`, `/pricing/`, `/about/`, `/mentors/`,
`/contacts/` в нём не перечислены (см. `docs/design/recipe.md`).

Публичные входы: `index.ts` есть у 57 из 58 папок слоёв `shared/ui`, `entities`, `features`
и `widgets`; у `shared/ui/framed-image` его нет, `FramedImage` импортируется напрямую;
`layouts` — два файла слоя без папок и `index.ts`. Часть импортов идёт
напрямую к `.astro`-файлу — FSD-проверка это допускает.

Документация сверена с кодом; `manifest.ts` остаётся несогласованным по составу `kit`,
`usedIn` и `recipe` (правится отдельно).
