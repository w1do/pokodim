# Tasks

## 1. Research-panel до вёрстки

- [ ] 1.1 Проверить проекты в research-panel (`list_projects`), создать проект курсов по ИИ при отсутствии (`create_project`: название, тематические сиды по обучению ИИ, навыкам и проектам, `language: "ru"`, регион и `site_url` — если известны); зафиксировать `project_id` и дату в `docs/seo/keywords.md`.
- [ ] 1.2 Дополнить запросы (`add_queries`) и конкурентов (`add_competitors` или `discover_competitors` с ожиданием); проверить `competitors_ready` и предупреждения; при нехватке конкурентов зафиксировать это в `docs/seo/keywords.md`.
- [ ] 1.3 Запустить прогон (`start_research` и `wait_run` или `research_keyword`); сохранить `run_id`, статус, дату и ограничения провайдеров; при лимитах использовать сохранённые прогоны и кэш, не обходить панель.
- [ ] 1.4 Получить анализ (`get_run_analysis`) и кластеры (`list_keyword_clusters`); составить карту «кластер → маршрут или подкластер» для `/`, `/courses/`, курсов, `/pricing/`, `/faq/`, `/about/`, `/mentors/`, `/contacts/`; записать кластеры, ключи, частотность/приоритет и источники в `docs/seo/keywords.md`.
- [ ] 1.5 Проверить свободный спрос через `get_run_opportunities` и пробелы через `list_keyword_gaps` (при необходимости); дополнить карту только ключами из панели.
- [ ] 1.6 Для каждого основного кластера или страницы сгенерировать бриф (`generate_content_brief`: `run_id`, `cluster_id`/`keyword`, `page_type`), дождаться готовности (`get_content_brief` / `list_content_briefs`), сохранить markdown в `docs/seo/briefs/<route>.md`; при `pending`/`error` повторить или зафиксировать причину.
- [ ] 1.7 Свести `docs/seo/descriptions.md`: для каждого маршрута H1, title (50–60 символов), description (140–160 символов), главный ключ, ссылка на бриф/кластер; проверить длины и наличие ключа в брифе.
- [ ] 1.8 Для маршрутов без кластера/брифа зафиксировать пробел в `docs/seo/keywords.md`; не придумывать ключи и не подставлять чужие частотности; вёрстку страницы не начинать без карты кластеров либо явно зафиксированного пробела.

## 2. Скаффолд проекта

- [ ] 2.1 Инициализировать git-репозиторий в `/home/w1do/projects/course`; создать минимальный Astro-проект (SSG, Node LTS зафиксирована в `engines` и README).
- [ ] 2.2 Установить и настроить стек: TypeScript strict, Tailwind CSS, `@astrojs/react`, shadcn/ui, `@tanstack/react-query`; зафиксировать версии в `package.json` и lock-файле; отразить версии в README/ARCHITECTURE.
- [ ] 2.3 Настроить `astro.config.*` (`output: 'static'`, `site` из `SITE_URL`, `trailingSlash: 'always'`, `build.format: 'directory'`, интеграции), `tsconfig` strict и алиасы слоёв FSD.
- [ ] 2.4 Настроить ESLint (flat config), Prettier, `astro check`; добавить скрипты `dev`, `build`, `preview`, `lint`, `typecheck`, `budget`, `seo:check`, `check`; убедиться, что `lint`, `typecheck`, `build` проходят на каркасе без ошибок и предупреждений.
- [ ] 2.5 Удалить следы create-astro: компоненты `Welcome`/`Counter`, стандартные изображения/логотипы, дефолтный `favicon`, README-заглушку, примеры страниц; добавить собственный favicon и `.gitignore` (`node_modules`, `dist`, `.astro`, `.lighthouseci`, `.env`).
- [ ] 2.6 Создать каталоги FSD (`src/shared`, `src/entities`, `src/features`, `src/widgets`, `src/layouts`, `src/pages`, `src/content`) и пустые заготовки слоёв; настроить проверку границ импортов; сделать первый коммит «scaffold».

## 3. Дизайн-система и манифест темы/рецепта

- [ ] 3.1 Описать токены в манифесте темы (`src/shared/theme/manifest.ts` или эквивалент): семантические цвета, типографика, отступы, радиусы ≥ 14px, мягкие тени, motion, брейкпоинты 360/768/1024/1440; вывести CSS-переменные и Tailwind-тему из манифеста.
- [ ] 3.2 Подключить не более двух локальных шрифтов woff2 (кириллица и латиница) с `font-display: swap` и preload основного; проверить отсутствие внешних CDN шрифтов и иконок.
- [ ] 3.3 Описать рецепт композиции: порядок секций и варианты для `/`, `/courses/`, `/courses/[slug]/`, `/pricing/`, `/faq/`, `/about/`, `/mentors/`, `/contacts/`, 404; включить не-карточные паттерны (split-hero, таймлайн шагов, редакционные полосы, список/таблица преимуществ); запретить единую бенто-сетку и карточный герой.
- [ ] 3.4 Зафиксировать ограничения карточек и стиля: радиусы ≥ 14px, мягкие тени (blur ≤ 24px, opacity ≤ 0.12), без `backdrop-filter`/glassmorphism, тяжёлых теней, резких градиентов и эмодзи; декоративные фоны — CSS.
- [ ] 3.5 Описать кит темы: инвентарь компонентов (не менее 50 с учётом будущих слоёв) с путями, вариантами и использованием в рецепте; синхронизировать с `docs/design/kit.md`.
- [ ] 3.6 Создать `docs/design/theme.md`, `docs/design/recipe.md`, `docs/design/kit.md`; сверить значения с манифестом; коммит «theme and design system».

## 4. Контент-слой

- [ ] 4.1 Описать строгие доменные типы (`SiteSettings`, `SeoMeta`, `PageContent`, `Course`, `Category`, `Mentor`, `PricingPlan`, `FaqItem`, `Review`, `Article`, `ImageRef`, `UiCopy`) в `src/shared/api/content/types.ts`; без `any`; поле `verification` (`verified`/`draft`) и `sourceRef` для проверяемых фактов.
- [ ] 4.2 Создать локальный источник в `src/content/` с проверкой схем на сборке; заполнить черновыми материалами по темам ИИ-обучения, навыков (skills) и проектов; не выдумывать цены, рейтинги, отзывы, имена, цифры, логотипы и контакты.
- [ ] 4.3 Реализовать интерфейс `ContentRepository` и локальный адаптер; описать контракт и подготовить HTTP-адаптер `/api/v1/content/*` (эндпоинты, DTO → домен, выбор через `CONTENT_SOURCE`/`CMS_API_URL`), не выполняя сетевых запросов в MVP; задокументировать контракт в `ARCHITECTURE.md`.
- [ ] 4.4 Вынести все пользовательские тексты (включая кнопки, `aria-label`, `alt`, SEO, FAQ, тарифы, навигацию, контакты) в контент-слой или типизированный `UiCopy`; проверить, что в разметке `src/pages`, `src/widgets`, `src/features`, `src/entities` нет текстовых литералов контента.
- [ ] 4.5 Реализовать проверку целостности: уникальные slug латиницей kebab-case, существование `categoryIds`/`mentorIds`, обязательные поля, непустые FAQ/тарифы/модули, корректные даты; ошибка сборки с именем записи при нарушении.
- [ ] 4.6 Проверить запрет фейкового доверия: отзывы/рейтинги/статистика/логотипы/регалии только `verified` с `sourceRef`; иначе нейтральные подписи, скрытие блока или явная пометка «черновик»; цены без подтверждения — `price: null` и «стоимость уточняется»; контакты без подтверждения — без `tel:`/`mailto:`.
- [ ] 4.7 Проверить тон текстов: русский язык, экспертный стиль, без канцелярита, lorem ipsum, CAPS, штампов, эмодзи, гарантий трудоустройства/зарплат и чужих текстов MyStudy; коммит «content layer».

## 5. shared/ui и базовые компоненты

- [ ] 5.1 Настроить shadcn/ui под токены темы (радиусы ≥ 14px, цвета из переменных, сдержанные тени); добавить только нужные примитивы (Button, Input, Select, Checkbox, Dialog, Tabs, Badge и др.), каждый в своей папке с публичным входом.
- [ ] 5.2 Создать общие компоненты вёрстки и типографики в `src/shared/ui`: Container, Section, SectionHeader, Heading, Text, Grid/Stack, Card, Divider, Breadcrumbs, Link, Image (обёртка Astro Image), Icon, VisuallyHidden, Skeleton/EmptyState при необходимости; каждый в отдельной папке.
- [ ] 5.3 Сделать инлайн-SVG-спрайт или инлайн-иконки без icon-пакетов; проверить отсутствие icon-зависимостей в `package.json`.
- [ ] 5.4 Проверить доступность базовых компонентов: фокус-стили, размеры целей ≥ 24×24, `aria`-атрибуты только по необходимости, клавиатурная работа; коммит «shared ui».

## 6. Entities, features, widgets, layouts

- [ ] 6.1 Создать сущности (`src/entities/*`): Course (CourseCard с рейтингом/ценой/метой/CTA при подтверждённых данных, CourseMeta, CourseTags, CourseCover), Category (CategoryCard/Chip), Mentor (MentorCard), Pricing (PricingPlanCard, FeatureList), Faq (FaqItem), Article (ArticleCard), Site (BrandMark по названию из контента); каждый компонент в своей папке.
- [ ] 6.2 Создать фичи (`src/features/*`): `CatalogFilter` (остров с нативной формой-фолбэком и URL-синхронизацией), `CourseTabs` (остров или нативные якоря, все панели в HTML), `MegaMenu`/`MobileMenu` (доступное меню с клавиатуры), `CourseRailControls` при необходимости; слайсы не импортируют друг друга.
- [ ] 6.3 Создать виджеты (`src/widgets/*`): Header (sticky, мега-меню), Hero (split, не карточная сетка), CategoriesSection, CollectionsSection/CourseRail, StepsSection, MentorsSection, FeaturesSection, PricingSection, ReviewsSection (только подтверждённые отзывы или нейтральный плейсхолдер), FaqSection (нативные `details`/`summary`), NewsSection (при отсутствии статей — нейтральный блок без ссылок), CtaSection, Footer, CourseOverview, CourseCurriculum, CourseInstructors, CourseReviews, CatalogGrid.
- [ ] 6.4 Создать `layouts`: BaseLayout (`html lang="ru"`, head со слотами мета/OG/JSON-LD, skip-link, header/footer, один `main`), ContentLayout для внутренних страниц; проверить один H1 на страницу и иерархию H2/H3.
- [ ] 6.5 Собрать композиции страниц в `src/pages/_views/` по рецепту и проверить, что секции соответствуют манифесту, герой не карточный, а страница не состоит только из бенто-карточек; коммиты по слоям.

## 7. Страницы и SEO-каркас

- [ ] 7.1 Создать маршруты: `/` (`index.astro`), `/courses/` (`courses/index.astro`), `/courses/[slug]/` (`courses/[slug].astro` с `getStaticPaths` из контента), `/pricing/`, `/faq/`, `/about/`, `/mentors/`, `/contacts/`, `404.astro`; проверить, что слаг курса — латиница kebab-case.
- [ ] 7.2 Реализовать метаданные каждой страницы из контент-слоя: title 50–60 символов, description 140–160 символов с главным ключом, выгодой и CTA (из брифов research-panel), canonical (абсолютный, с завершающим `/`), robots `index,follow` (404 — `noindex`), `lang="ru"`, Open Graph (`og:title`, `og:description`, `og:type`, `og:url`, `og:image` 1200×630, `og:image:width`, `og:image:height`) и Twitter card `summary_large_image`.
- [ ] 7.3 Проверить структуру заголовков: ровно один H1 на странице, H2/H3 без пропусков, осмысленная иерархия; на всех обязательных маршрутах.
- [ ] 7.4 Настроить изображения: `alt` у содержательных изображений (декоративные — пустой `alt`/`aria-hidden`), Astro Image с WebP/AVIF, `srcset`, `sizes`, размеры против CLS; hero `fetchpriority="high"`, ниже первого экрана `loading="lazy"` и `decoding="async"`; декоративные фоны — CSS.
- [ ] 7.5 Проверить ссылки: навигация, мега-меню, якоря, хлебные крошки, телефон и почта; `tel:`/`mailto:` только для подтверждённых контактов; при отсутствии контактов — нейтральный блок без нерабочих ссылок; ссылки на блог — только при наличии его страниц.
- [ ] 7.6 Сделать страницу 404 с полезными ссылками (главная, каталог), `noindex` и без включения в sitemap; проверить статус 404 в собранном/локальном сервере.
- [ ] 7.7 Проверить HTML без JS через `curl`: H1, основные тексты, FAQ, карточки, ссылки и мета есть в исходнике; коммит «pages and seo skeleton».

## 8. JSON-LD, sitemap, robots, OG

- [ ] 8.1 Реализовать генераторы JSON-LD в `src/shared/seo/jsonld.ts`: `Organization` (сайт, `@id`), `WebSite` на главной с `SearchAction` на `/courses/?q={search_term_string}` (поиск поддерживает `q`), `BreadcrumbList` на внутренних страницах с видимыми крошками, `Course` на страницах курсов (`name`, `description`, `provider`, `url`, `inLanguage: ru`; `offers` только при `verified`-цене и валюте; `hasCourseInstance` только при подтверждённых формате/длительности), `ItemList` на `/courses/`, `FAQPage` на `/faq/`, `BlogPosting` на статьях блога при его наличии; `AggregateRating`/`Review` — только на подтверждённых реальных отзывах.
- [ ] 8.2 Проверить соответствие JSON-LD видимому контенту: FAQ совпадает с FAQ на странице, элементы `ItemList` — с карточками каталога, `Course` — с данными курса; JSON валиден, сериализация экранирует `<`; вывод только на этапе сборки.
- [ ] 8.3 Настроить `/sitemap.xml`: все индексируемые маршруты (обязательные страницы, курсы, статьи блога при наличии), абсолютные URL с завершающим `/`, `lastmod` из `updatedAt`, без 404 и `noindex`; проверить валидность XML и HTTP 200.
- [ ] 8.4 Настроить `/robots.txt`: `User-agent: *`, `Allow: /`, `Sitemap: <абсолютный SITE_URL>/sitemap.xml`; проверить, что обязательные страницы не запрещены, файл отдаёт 200.
- [ ] 8.5 Сделать OG-изображения 1200×630 для каждого маршрута (для курса — по slug), PNG/JPEG, с кириллическим шрифтом при генерации; проверить HTTP 200 и размеры по URL из `og:image`; добавить проверку в `seo:check`.
- [ ] 8.6 Прогнать `curl` по всем обязательным маршрутам: H1, тексты, FAQ, JSON-LD, мета, ссылки, OG-теги присутствуют в HTML без JS; коммит «seo jsonld sitemap og».

## 9. Острова React и TanStack Query

- [ ] 9.1 Зафиксировать перечень островов и критерии: только сложный интерактив; нативные `details`/`summary`, `<dialog>`, форма `GET`, CSS scroll-snap предпочтительны; список островов и директив — в ARCHITECTURE.
- [ ] 9.2 Реализовать `CatalogFilter`: нативная форма `<form action="/courses/" method="get">` с `name="q"` и параметрами фильтров как фолбэк; остров `client:visible` с TanStack Query фильтрует/ищет по данным с сервера, обновляет `?q=` и параметры через `history.replaceState`, читает их при загрузке, показывает количество результатов и пустое состояние (`aria-live="polite"`).
- [ ] 9.3 Реализовать `CourseTabs`/альтернативу: все панели (Course Info, Curriculum, Instructors, Reviews) присутствуют в исходном HTML; переключение — доступное с клавиатуры; при острове — `client:idle`; без JS работают якоря/ссылки.
- [ ] 9.4 Настроить TanStack Query в островах: `QueryClientProvider` локально в каждом острове, ключи `['courses', {q, category, format}]` и др. задокументированы, `initialData` из пропсов без сетевых запросов и мигания, `staleTime`/`refetchOnWindowFocus` заданы; `queryFn` готов к будущему вызову `/api/v1/content/*`.
- [ ] 9.5 Проверить директивы гидрации: только `client:visible`/`client:idle`, `client:load`/`client:only` отсутствуют; острова не дорисовывают основной контент; `curl` и браузер с отключённым JS подтверждают контент и работу формы; гидрационных предупреждений и CLS нет; коммит «react islands».

## 10. Бюджеты и Lighthouse CI

- [ ] 10.1 Написать `scripts/check-budgets.mjs` (или аналог): после сборки считает для каждой страницы gzip JS первого экрана ≤ 70 КБ, CSS ≤ 50 КБ, вес первого экрана ≤ 500 КБ (HTML + CSS + initial JS + не-lazy изображения/шрифты), число файлов woff2 ≤ 2; печатает факт/бюджет и падает при превышении; подключить к `npm run budget`.
- [ ] 10.2 Добавить `lighthouserc` (`@lhci/cli`): mobile, `numberOfRuns: 3`, `staticDistDir: './dist'` (или `astro preview`), URL — `/`, `/courses/`, `/courses/<slug>/`, `/pricing/`, `/faq/`, `/about/`, `/mentors/`, `/contacts/` (404 исключён); assertions: performance ≥ 0.9, accessibility ≥ 0.95, best-practices ≥ 0.95, seo = 1, `largest-contentful-paint` ≤ 2500, `cumulative-layout-shift` ≤ 0.1, `total-blocking-time` ≤ 200.
- [ ] 10.3 Создать CI-job (`.github/workflows/ci.yml` или эквивалент платформы): `npm ci` → `npm run lint` → `npm run typecheck` → `npm run build` → `npm run budget` → `npm run seo:check` → `npx lhci autorun`; без секретов и лишних артефактов, `.lighthouseci/` в `.gitignore`.
- [ ] 10.4 Локально прогнать `npm run build`, `npm run budget`, `npm run seo:check`, `npx lhci autorun`; устранить превышения (уменьшить остров, оптимизировать изображения/шрифты, убрать лишний JS/CSS); добиться зелёных результатов.
- [ ] 10.5 Проверить LCP < 2.5 с, TBT ≤ 200 мс (лабораторный прокси INP; цель INP < 200 мс для реального пользователя зафиксирована в документации), CLS < 0.1; убедиться, что hero `fetchpriority="high"` и не lazy; коммит «budgets and lighthouse ci».

## 11. Документация

- [ ] 11.1 `README.md`: назначение, стек и версии, быстрый старт, скрипты, переменные окружения (`SITE_URL`, `CONTENT_SOURCE`, `CMS_API_URL`), как править контент, ссылки на документацию, статус плейсхолдеров и черновиков.
- [ ] 11.2 `ARCHITECTURE.md`: стек, FSD и границы импортов, SSG и острова/TanStack Query, контент-слой и контракт `/api/v1/content/*` (эндпоинты, DTO → домен, выбор адаптера), тема/рецепт/кит, SEO/JSON-LD/sitemap/OG, бюджеты и LHCI, research-panel workflow, риски, открытые вопросы.
- [ ] 11.3 `STRUCTURE.md`: дерево каталогов, карта маршрутов, инвентарь всех компонентов (не менее 50, с путями и назначением), границы слоёв FSD.
- [ ] 11.4 `MAP.md`: где менять тему, добавить курс/страницу/компонент, поправить SEO/JSON-LD, запустить проверки; ссылки на docs.
- [ ] 11.5 Актуализировать `docs/seo/` (ключи/брифы/описания совпадают с контент-слоем и HTML) и `docs/design/` (тема/рецепт/кит совпадают с манифестом); проверить отсутствие лишних файлов в корне; коммит «docs».

## 12. Проверки и приёмка

- [ ] 12.1 `npm run lint`, `npm run typecheck`, `npm run build` — без ошибок и предупреждений; проверить полный вывод команд.
- [ ] 12.2 `curl` каждого обязательного маршрута: H1 один, title 50–60 символов, description 140–160 символов, canonical, robots, OG/Twitter, JSON-LD парсится и содержит обязательные типы, FAQ и тексты в HTML без JS; 404 отдаёт 404 и `noindex`.
- [ ] 12.3 Проверка битых внутренних ссылок, якорей, изображений и OG-картинок: 0 ошибок; у содержательных изображений есть `alt`; `tel:`/`mailto:` только для подтверждённых контактов.
- [ ] 12.4 Проверка компонентов и гигиены: не менее 50 уникальных переиспользуемых компонентов, каждый в своей папке с публичным входом; границы FSD соблюдены; `grep`-проверка отсутствия комментариев, эмодзи, остатков create-astro, текстовых литералов контента в разметке, `client:load`/`client:only` — чисто; герой не карточный, страница не только из бенто-карточек, радиусы ≥ 14px, нет glassmorphism/резких градиентов.
- [ ] 12.5 Smoke-проверки: если тесты есть — зелёные; иначе ручная проверка сценариев: мега-меню и мобильное меню с клавиатуры (Escape, фокус), поиск и фильтры каталога (JS и без JS), табы курса, FAQ-аккордеон, переходы по всем ссылкам навигации.
- [ ] 12.6 Git-гигиена: маленькие логичные коммиты, нет секретов, `node_modules`/`dist`/`.astro`/`.lighthouseci`/`.env` не в репозитории, отчётов агента и временных файлов нет; корень содержит только разрешённые файлы и каталоги; `git status` чистый.
- [ ] 12.7 Сверка со спекой: все требования SHALL из `course-frontend`, `course-content`, `seo-course-site` выполнены; незакрытые вопросы (бренд, домен, контакты, цены, менторы, отзывы, CI/хостинг) перечислены в ARCHITECTURE без выдуманных фактов.
