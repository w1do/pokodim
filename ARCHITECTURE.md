# Архитектура

Документ описывает фактическое состояние репозитория на 2026-12-30: статический сайт курсов
AiCRAFT, контент-слой, SEO-каркас, острова, дизайн-систему, проверки и ограничения.

## 1. Назначение и границы

- Публичный сайт курсов AiCRAFT: позиционирование, каталог, страницы шести курсов, тариф,
  FAQ, о школе, преподаватели (уведомление), контакты, 404.
- Только фронтенд: нет бэкенда, API приложения, авторизации, личного кабинета, оплаты, LMS и
  видеоплеера. Нет страниц уроков и блога.
- Контент хранится в типизированном слое `src/content/` и отдаётся через
  `ContentRepository`; предусмотрен HTTP-адаптер `/api/v1/content/*`, но CMS не подключена.
- Сборка статическая: все страницы и метаданные генерируются на этапе `npm run build`.
- Ассеты, шрифты и иконки локальные; внешние CDN не используются.

## 2. Стек и версии

| Компонент | Версия | Примечание |
|---|---|---|
| Astro | 6.4.8 | `output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'` |
| `@astrojs/react` | 5.0.7 | React-остров `CatalogFilter` |
| React / React DOM | 19.3.1 | Только в острове `CatalogFilter` |
| TypeScript | 5.9.3 | `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride` |
| Tailwind CSS | 4.3.5 | Через `@tailwindcss/vite`, без `tailwind.config` |
| `@tanstack/react-query` | 5.109.0 | Только в `CatalogFilter` |
| zod | 4.6.7 | Валидация контента и ответов CMS |
| Radix UI | Slot 1.5.6, Label 2.1.23 | Button `asChild`, Label; других Radix-пакетов в зависимостях нет |
| sharp | 0.34.5 | Прямая зависимость: PNG-OG-карточки из SVG |
| `@lhci/cli` | 0.18.0 | Lighthouse CI |
| Vite | 7.3.8 | Транзитивно через Astro/Tailwind |
| ESLint / Prettier | 9.39.5 / 3.10.3 | Flat config, `eslint-plugin-astro`, React Hooks |
| Node.js | `>=22.19.0` | `engines` в `package.json`; CI ставит Node 22 |

`astro.config.mjs`: `site: process.env.SITE_URL || 'https://aicraft.agency'`, алиас `@` → `src`,
React-интеграция и Tailwind Vite-плагин. `tsconfig.json` наследует `astro/tsconfigs/strict`.

## 3. Сборка и статическая генерация

- `npm run build` создаёт 14 HTML-страниц: 7 обязательных маршрутов, 6 курсов и 404, а также
  `/sitemap.xml`, `/robots.txt` и 14 OG-карточек PNG (`/og/*.png`).
- Все данные для страниц читаются на этапе сборки: `getContentRepository()` в frontmatter
  Astro-страниц и `getStaticPaths`.
- `src/pages/*.astro` — тонкие маршрутные файлы; композиции лежат в `src/pages/_views/`
  (каталог с `_` не становится маршрутом).
- `trailingSlash: 'always'` и `build.format: 'directory'`: канонические URL заканчиваются
  на `/`, ссылки и sitemap следуют той же политике.
- `inlineStylesheets: 'auto'`: часть CSS может инлайниться в HTML, остальное — в `_astro/`.
- Контент-изменения требуют пересборки: runtime-запросов к CMS нет.

## 4. FSD-слои и импорты

Каталоги: `src/shared`, `src/entities`, `src/features`, `src/widgets`, `src/layouts`,
`src/pages`, `src/content`.

| Слой | Фактическое содержимое | Разрешённые зависимости |
|---|---|---|
| `shared` | UI-примитивы, конфиг маршрутов и сайта, утилиты, контент-API, SEO-билдеры, тема/рецепт/кит | Внутри `shared` |
| `entities` | Карточки и элементы домена: курс, категория, тариф, FAQ, урок, шаг, контакт, SEO-текст | `shared` |
| `features` | Каталог (`CatalogFilter` + `CatalogSearch` + `state.ts`), мобильное меню, якорные табы курса, FAQ-аккордеон | `shared`, `entities` |
| `widgets` | Секции страниц: шапка, футер, hero, каталог, программа курса, CTA и др. | `shared`, `entities`, `features` |
| `layouts` | `BaseLayout`, `PageLayout` | `shared`, `widgets` |
| `pages` | Маршрутные файлы и `_views` | Все нижние слои |

Наблюдения о границах:

- Границы проверяет `scripts/check-fsd.mjs` (`npm run check:fsd`; вызывается также из
  `npm run lint`): запрещён импорт слоя выше своего, в `entities`/`features`/`widgets`
  запрещены импорты из другого слайса; внутри `shared`, `layouts` и `pages` импорты между
  файлами допустимы. Текущий прогон — `FSD OK: 168 файлов`, нарушений нет.
- После редизайна удалены неиспользуемые сущности и виджеты: `CourseFacts`,
  `RoleTrackCard`, `StatCard`, `ContactChannels`, `RoleTracksSection`, `Card`, `IconBadge`,
  `FeatureCard`, а также `Divider`, `Field`, `ImageFrame`, `LinkArrow`, `StatItem`,
  `TagList`, `VisuallyHidden`. Данные `roleTracks` и упоминание блока ролей в SEO-тексте
  каталога тоже удалены.
- Компонентов теперь 53 папки (56 файлов `.astro`/`.tsx`) и 2 файла `layouts` = 58 файлов,
  57 уникальных имён: `shared/ui` — 15 папок (16 файлов, у `Icon` две реализации),
  `entities` — 8, `features` — 4 папки (5 файлов: `CatalogFilter` и `CatalogSearch` в одной
  папке), `widgets` — 26 папок (27 файлов: `HeroSection` и `HeroLessonsChart` в одной
  папке). Во всех 53 папках есть публичный вход `index.ts`: Astro-компоненты
  реэкспортируют `default`, React-примитивы — именованные экспорты. `layouts` — два файла
  слоя без папок и `index.ts`. Часть импортов идёт напрямую к `.astro`-файлу; это не
  нарушение FSD, скрипт проверяет слой и слайс, а не способ импорта.
  `shared/ui/icon/index.ts` экспортирует React-реализацию `Icon` (её использует
  `CatalogFilter`), Astro-версия импортируется из `Icon.astro`. `Button` используется в
  `CatalogFilter` (поиск и сброс) и через `buttonVariants` в `LinkButton`; `Badge` — в
  `LessonItem`.

## 5. Маршруты и `getStaticPaths`

| Маршрут | Файл | Данные |
|---|---|---|
| `/` | `src/pages/index.astro` → `_views/HomePage.astro` | `site`, `pages`, `courses`, `categories`, `pricing`; JSON-LD `Organization`, `WebSite` |
| `/courses/` | `src/pages/courses/index.astro` → `_views/CoursesPage.astro` | `site`, `pages`, `courses`, `categories`, `pricing`; `CatalogSearch` + `CatalogFilter`; JSON-LD `BreadcrumbList`, `ItemList` |
| `/courses/[slug]/` | `src/pages/courses/[slug].astro` → `_views/CoursePage.astro` | `getStaticPaths` вызывает `repository.listCourses()` и возвращает 6 слагов; JSON-LD `BreadcrumbList`, `Course`, `FAQPage` |
| `/pricing/` | `src/pages/pricing.astro` → `_views/PricingPage.astro` | `pricing[0]`, заголовок секции `pricing-details`; JSON-LD `BreadcrumbList` |
| `/faq/` | `src/pages/faq.astro` → `_views/FaqPage.astro` | `repository.listFaq()` — 49 уникальных вопросов; JSON-LD `BreadcrumbList`, `FAQPage` |
| `/about/` | `src/pages/about.astro` → `_views/AboutPage.astro` | `pages`, `courses`, `categories`, `pricing`, `home.teachers`; JSON-LD `BreadcrumbList` |
| `/mentors/` | `src/pages/mentors.astro` → `_views/MentorsPage.astro` | уведомление из `sections`; JSON-LD `BreadcrumbList` |
| `/contacts/` | `src/pages/contacts.astro` → `_views/ContactsPage.astro` | `site.contacts`; JSON-LD `BreadcrumbList` |
| `/404/` | `src/pages/404.astro` → `_views/NotFoundPage.astro` | `noindex,follow`; JSON-LD нет; в sitemap не входит |
| `/og/[slug].png` | `src/pages/og/[slug].png.ts` | `getStaticPaths`: 8 статических slug (`home`, `courses`, `pricing`, `faq`, `about`, `mentors`, `contacts`, `notFound`) + 6 `course-<slug>` |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | `APIRoute`; 13 URL (без 404 и `noindex`) |
| `/robots.txt` | `src/pages/robots.txt.ts` | `APIRoute`; `Allow: /` и абсолютный `Sitemap` |

Особенности композиции:

- Главная рендерит плавающую шапку (`headerVariant="floating"`), затем `hero-3`, направления,
  подборку курсов, о школе, счётчики, преподавателей (нейтральный блок), шаги (`id="steps"`),
  тёмную CTA-полосу с 7 направлениями, преимущества, отзывы (нейтральный блок) и новости
  (нейтральный блок). Секций тарифа, FAQ и ролей на главной нет; `SeoSection` не
  рендерится. `CtaSection` на главной и `/about/` — это полоса `brand-band` с сеткой
  направлений.
- Каталог: `PageHero`, `CatalogSearch` (счётчик + GET-форма), `CatalogFilter` (`client:visible`,
  сайдбар 416px), `CatalogGrid` (856px), `SeoSection`. Тарифа, FAQ и CTA в каталоге нет.
  Счётчик каталога — `catalogCountLabel` (`Показано 1–6 из 6 курсов`).
- Страница курса: `PageHero` (H1 — название курса), `CourseHero` (обложка 1296×725, карточка
  деталей с нахлёстом −80px, слот с категорией, H2, табами и панелями `info`/`program`/
  `instructors`/`reviews`), затем `RelatedCoursesSection` (до 3 карточек). FAQ курса
  находится внутри `info`; отдельных FAQ и CTA после похожих курсов нет.
- `/about/`: `AboutContent` (split с тремя вкладками, счётчики, 3 карточки навыков, блок
  преподавателей, затем слот CTA). Отзывов, новостей и карточек команды нет.
- `/contacts/`: `ContactsContent` (карточка помощи 7 колонок, каналы связи 5 колонок,
  реквизиты на всю ширину), без формы — кнопки `mailto:` и Telegram.
- `/pricing/`: одна карточка `PlanCard` (max-w 560) с 4 пунктами; `/faq/`: аккордеон
  49 вопросов, первый открыт; `/mentors/`: нейтральное уведомление; `/404/`: H2 «404»
  до 350px и кнопка «На главную».
- Направление «Промпт-инжиниринг» есть среди категорий, но курса в нём нет; фильтр
  `?category=prompts` показывает пустое состояние.

## 6. Контент-слой

### Типы и данные

`src/shared/api/content/types.ts` — строгие модели: `SiteSettings` (бренд, навигация,
`promo`, `footerNav`, `footerSections`, контакты, `UiCopy`), `SeoMeta`, `PageContent`
(`hero` с `lessons`, `categories`, `courses`, `about`, `counters`, `teachers`, `features`,
`steps`, `faq`, `news`, `testimonials`, `cta`, `sections`, `seoText`),
`Course` (`format`, `level`, `price`,
`cover`, `mentorIds`, `program`, `outcomes?`, `seo`, `seoText`, `faq`, `keywords`,
`lessonCount`, `totalMinutes`, `order`, `updatedAt`, `verification`, `sourceRef?`),
`Category`, `Mentor`, `PricingPlan`, `FaqItem`, `Review`, `Article`, `ImageRef` и
`ContentBundle`. У записей есть `verification: 'verified' | 'draft'`; для `verified`
обязателен `sourceRef`.

Фактическое наполнение:

- 7 категорий: `chatgpt`, `start`, `video`, `sites`, `automation`, `agents`, `prompts`.
- 6 курсов: `chatgpt-dlya-raboty` (4 урока, 53 мин), `neyroseti-s-nulya` (4, 50),
  `video-s-ii` (3, 35), `sayt-s-ii` (4, 52), `avtomatizatsiya-s-ii` (4, 57),
  `ii-agenty-i-mcp` (5, 73). Всего 24 урока, 320 минут.
- 1 тариф: 2 500 ₽ в месяц, `pricing[0]`.
- 6 общих вопросов FAQ; на `/faq/` — 49 уникальных вопросов после объединения общих,
  категорийных и курсовых (дубли отсеиваются по тексту вопроса).
- `mentors`, `reviews`, `articles` — пустые массивы.
- `news` главной — нейтральный `NewsContent` с текстом «Статьи и новости появятся здесь
  позже…»; блок выводится после отзывов, ссылки ведут на `/courses/` и `/faq/`.
- `hero.lessons` задаёт подписи графика `HeroLessonsChart` («Уроков в курсах», «в шести
  курсах», «Всего»); `hero.benefits` в разметке не используется.
- На `/pricing/` остались только `hero` и секция `pricing-details` (её заголовок);
  `pricing`, `faq` и `cta` с этой страницы удалены, helper `pricingFaq` удалён. На
  `/about/` удалён `about.cta`; CTA-полоса приходит из корневого поля `cta`. Поля
  `pricing` в `PageContent` больше нет; на главной остаётся `faq`, но `HomePage` его не
  рендерит.
- Из `UiCopy` удалён 31 неиспользуемый ключ (включая `courseEyebrow`, `languageLabel`,
  `languageValue`, `accessLabel`); в словаре осталось 91 поле, все они используются
  разметкой и валидируются схемой. `StepsSection` и `CtaSection` не принимают проп `ui`:
  их подписи и заголовки приходят отдельными пропсами.
- Все записи имеют `verification: 'verified'` и `sourceRef` на `w1do-frontend` либо
  редакционную пометку (404).

### Валидация

`src/shared/api/content/schema.ts` на zod 4:

- `strictObject` для всех моделей: лишние поля отклоняются.
- Проверки slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), маршрутов (`/.../`), ISO-дат, непустых строк.
- Уникальность `id`/`slug`/`route`/вопросов FAQ; существование `categoryIds` и `mentorIds`;
  допустимые `category` у FAQ.
- `lessonCount` равен числу модулей `program`; `totalMinutes` равен сумме `durationMinutes`,
  если они заданы у всех модулей.
- Для `verified` требуется `sourceRef` (включая `seo`).
- Ошибки собираются с путём вида `courses[slug].faq[id]` и останавливают сборку.

`localContentRepository` валидирует `contentBundle` один раз за процесс при первом обращении
(`ensureValid`) и возвращает `structuredClone` данных. Валидация происходит во время сборки
при первом вызове репозитория, а не при импорте модуля.

### `ContentRepository` и выбор источника

Интерфейс (`src/shared/api/content/repository.ts`): `getSite`, `listPages`, `listCourses`,
`getCourse`, `listCategories`, `listMentors`, `listPricing`, `listFaq`, `listReviews`,
`listArticles`, `getArticle`.

`getContentRepository()` читает `CONTENT_SOURCE` (trim + lower): пусто или `local` —
локальный адаптер; `cms` — HTTP-адаптер; иное значение — ошибка с перечнем допустимых.

### HTTP-адаптер `/api/v1/content/*`

Базовый URL — `CMS_API_URL` (обязателен, хвостовые слэши обрезаются). Заголовки:
`Accept: application/json`, при заданном `CMS_API_TOKEN` — `Authorization: Bearer …`.

| Метод | HTTP-запрос |
|---|---|
| `getSite` | `GET /api/v1/content/site` |
| `listPages` | `GET /api/v1/content/pages` |
| `listCourses` | `GET /api/v1/content/courses` |
| `getCourse(slug)` | `GET /api/v1/content/courses/{slug}` |
| `listCategories` | `GET /api/v1/content/categories` |
| `listMentors` | `GET /api/v1/content/mentors` |
| `listPricing` | `GET /api/v1/content/pricing` |
| `listFaq` | `GET /api/v1/content/faq` |
| `listReviews` | `GET /api/v1/content/reviews` |
| `listArticles` | `GET /api/v1/content/articles` |
| `getArticle(slug)` | `GET /api/v1/content/articles/{slug}` |

Поведение:

- `getCourse` и `getArticle` — опциональные: HTTP 404 возвращает `null`; остальные ответы
  разбираются схемой.
- Списки и `getSite` обязательны: любой не-2xx — ошибка.
- Ошибка сети: `CMS недоступна при запросе GET /api/v1/content/...: <причина>`.
- Не-2xx: `CMS вернула HTTP <код> на GET ...`, если в JSON есть `error.code`/`error.message`,
  они добавляются в сообщение.
- Некорректный JSON: `CMS вернула некорректный JSON на GET ...`.
- Неполный ответ или несоответствие схеме: ошибка с перечнем путей и сообщений zod.
- При `CONTENT_SOURCE=cms` без `CMS_API_URL` — ошибка до запроса.
- Сборка падает при любой такой ошибке; неполные страницы не публикуются.
- Адаптер читает окружение на этапе сборки; в браузерные острова он не попадает.

## 7. SEO-архитектура

### Метаданные

`src/shared/seo/meta.ts` → `buildMeta({ seo, path, siteName, ogImage, ogImageAlt, type })`:

- `path` нормализуется с завершающим `/`; `canonical` — абсолютный URL от `SITE_URL`.
  `SITE_URL` берётся из `site` Astro (в `astro.config.mjs` из `SITE_URL`), в
  `shared/config/site.ts` — сначала `import.meta.env.SITE`, затем `process.env.SITE_URL`,
  затем `https://aicraft.agency`.
- `robots`: `noindex,follow`, если `seo.noindex === true` или путь равен `/404/`; иначе
  `index,follow`.
- OG: `title`, `description`, `type` (`website` по умолчанию), `url`, `siteName`,
  `locale: ru_RU`, `image` (абсолютный), `imageWidth: 1200`, `imageHeight: 630`,
  `imageAlt` (по умолчанию title).
- Twitter: `summary_large_image`, title, description, image.

`BaseLayout` выводит `title`, `description`, `robots`, `canonical`, OG/Twitter, favicon,
apple-touch-icon, preload двух woff2, `theme-color`, JSON-LD и слот `head`. `lang="ru"`.
`PageLayout` добавляет `SiteHeader`/`SiteFooter` и передаёт `ui`/`siteName`.

### JSON-LD

Генераторы — `src/shared/seo/jsonld.ts`; сериализация экранирует `<`, `>` и `&`.

| Схема | Где используется | Состав |
|---|---|---|
| `Organization` | `/` | `@id` `#organization`, имя, URL, логотип `/assets/brand/logo-aicraft-480.png` (480×160), email первого контакта, `sameAs` с Telegram |
| `WebSite` | `/` | `@id` `#website`, имя, URL, `inLanguage: ru`, `SearchAction` на `/courses/?q={search_term_string}` |
| `BreadcrumbList` | все внутренние страницы, включая курсы, `/faq/`, `/pricing/`, `/about/`, `/mentors/`, `/contacts/` | видимые элементы крошек с абсолютными URL |
| `ItemList` | `/courses/` | 6 курсов: позиция, URL, название |
| `Course` | каждая страница курса | `name`, `description`, `url`, `inLanguage: ru`, `image` (обложка), `educationalLevel` (`Beginner`/`Intermediate`/`Advanced`), `provider`, `hasCourseInstance` (`Online`, `PT<totalMinutes>M`), `offers` только если `price !== null` |
| `FAQPage` | `/faq/` и каждая страница курса | вопросы и ответы из репозитория/курса; на `/pricing/`, `/` и других страницах `FAQPage` не выводится |

- Все курсы имеют `price: null`, поэтому `offers` в `Course` сейчас отсутствует.
- `aggregateRating`, `review` и `BlogPosting` не используются: подтверждённых отзывов,
  рейтингов и статей нет. Проверка `seo:check` явно запрещает `aggregateRating`/`review` в
  JSON-LD.
- `SearchAction` указывает на клиентский фильтр каталога: без JavaScript ссылка `?q=`
  откроет полный список курсов, а не отфильтрованный.

### sitemap и robots

- `src/pages/sitemap.xml.ts`: `REQUIRED_ROUTES` (7 страниц), страницы из `pages`, курсы;
  исключаются `noindex` и 404; `lastmod` — первые 10 символов `updatedAt`; абсолютные URL с
  завершающим `/`. В собранном `dist/sitemap.xml` — 13 URL.
- `src/pages/robots.txt.ts`: `User-agent: *`, `Allow: /`, `Sitemap: <SITE_URL>/sitemap.xml`.
- Значения зависят от `SITE_URL` сборки.

### OG-карточки

`src/pages/og/[slug].png.ts` + `src/shared/seo/og.ts` + `src/shared/seo/og-card.ts`:

- SVG 1200×630: фон `#f0fbf8`, карточка-градиент `#ffffff` → `#edf7f2`, акценты `#56755e`
  и `#618169`, текст `#111111`/`#555555`, граница `#e5e5e5`, бренд, заголовок (до 3 строк,
  автоподбор размера 60/54/48), подзаголовок (до 2 строк), домен.
- Текст рендерится `sharp` из SVG; шрифт — `DejaVu Sans, Arial, sans-serif` (не Inter).
- `sharp.png({ compressionLevel: 9 })`, ответ `image/png`, `Cache-Control: public, max-age=86400`.
- Статические slug: `home`, `courses`, `pricing`, `faq`, `about`, `mentors`, `contacts`,
  `notFound`; курсы — `course-<slug>`. Итого 14 PNG.
- В мета `og:image` — абсолютный URL `/og/<slug>.png`; для курсов —
  `/og/course-<slug>.png`; для 404 — `/og/notFound.png`.

### Проверка SEO

`scripts/check-seo.mjs` (`npm run seo:check`) читает `dist/` и проверяет: наличие 14
HTML-страниц и маршрутов, один H1 и порядок заголовков, уникальность id, длины и
уникальность title/description, canonical, robots, OG/Twitter и уникальность OG-файлов,
наличие PNG 1200×630, JSON-LD и обязательные типы, отсутствие `aggregateRating`/`review`,
HTML без JS, допустимые директивы гидрации (`idle`, `visible`), внутренние ссылки, якоря,
изображения и alt, `sitemap.xml` и `robots.txt`. Ожидаемый домен — `SITE_URL` или
`https://aicraft.agency`; сборка и проверка должны запускаться с одним значением `SITE_URL`.

## 8. Острова, TanStack Query и клиентский JS

| Остров | Где | Директива | Назначение |
|---|---|---|---|
| `CatalogFilter` | `/courses/` | `client:visible` | Сайдбар: поиск, направления, уровень, сброс, синхронизация URL |

- `CatalogFilter` создаёт собственный `QueryClient` через `useState` (не глобальный
  синглтон): `staleTime: 300000` (5 минут), `refetchOnWindowFocus: false`.
- Ключ запроса: `['courses', { q, category, level }]`. `queryFn` фильтрует переданные в
  пропсах курсы локально, сетевых запросов нет. `initialData` — все курсы,
  `initialDataUpdatedAt: 0`; `placeholderData` сохраняет предыдущий результат.
- URL: при монтировании читаются `?q=`, `?category=`, `?level=`; изменения пишутся через
  `history.replaceState` без перезагрузки. Направление принимает `slug` или `id`.
  Состояние — `{ q, category, level }`, допустимые уровни — `beginner`, `middle`,
  `advanced` (`LEVELS`).
- Общая логика вынесена в `src/features/catalog-filter/state.ts`: `readCatalogState`,
  `filterCourses` (поиск по названию, `summary`, `description`, id и названиям категорий;
  нормализация `ё` → `е`), `syncCatalogUrl`, `dispatchCatalogState` (событие
  `catalog:state`), `applyCatalogDom` (скрывает/показывает `[data-course-card]`, управляет
  `[data-catalog-empty]` и `[data-catalog-count]`).
- Форма острова — нативная `method="get" action="/courses/"` с полями `q`, `category`,
  `level`; без JS отправляется GET-запрос, но статическая страница показывает все
  карточки: серверной фильтрации нет. Кнопка поиска и сброса — общий `Button` (`size="icon"`
  и `asChild variant="outline"`), а не собственная разметка. Остров работает и без сайдбара:
  `CatalogSearch`
  (`CatalogSearch.astro`) — Astro-тулбар со счётчиком и GET-формой поиска (`367×50`),
  inline JSON `#catalog-filter-data` и лёгкий `<script>` на том же `state.ts`. Он читает
  `?q=`/`?category=`/`?level=`, фильтрует карточки по `input`, обновляет URL и обменивается
  состоянием с островом через событие `catalog:state`. Счётчик формирует
  `catalogCountLabel` (`src/shared/lib/catalog.ts`).
- Фильтра по формату нет: у всех курсов один формат; неиспользуемые подписи формата из
  `UiCopy` удалены.
- `MobileMenu` — Astro-компонент `src/features/mobile-menu/MobileMenu.astro` без директивы
  гидрации: нативный `<details>` и `<script>` в компоненте. Скрипт обновляет
  `aria-expanded` и `aria-label`, блокирует прокрутку `body`, удерживает фокус внутри панели,
  закрывает меню по Escape с возвратом фокуса на `summary`, по клику вне меню и по клику
  на ссылку; вложенные `<details>` — для направлений. В обеих шапках обёртка скрывает
  меню на ≥1200 (`min-[1200px]:hidden`); в плавающей шапке дополнительно передаётся
  `tone="inverse"`.
- Десктопное меню — нативные `<details data-header-menu>` в `SiteHeader` с отдельным
  inline-скриптом: открытие одного меню закрывает остальные, Escape закрывает меню и
  возвращает фокус на `summary`, клик вне меню закрывает его. В обычной шапке это
  выпадающее меню «Категории» с 7 направлениями, в плавающей — меню «Курсы». Скрипт также
  переключает `.is-compact` при `scrollY > 250` (в обычной шапке промо скрывается, ряд
  фиксируется; в плавающей шапка становится фиксированной). Это не React-остров.
- React используется только в `CatalogFilter`; `client:idle` в проекте больше не
  применяется. Других островов нет. Табы курса — якорная навигация `CourseTabsNav` (`#info`,
  `#program`, `#instructors`, `#reviews`), все секции присутствуют в HTML. FAQ — нативные
  `<details>/<summary>`. `client:load` и `client:only` отсутствуют; это проверяет
  `seo:check`.

## 9. Дизайн-система

- `src/shared/theme/manifest.ts` экспортирует `theme` (палитра, типографика, отступы,
  радиусы, тени, брейкпоинты, motion), `recipe` (порядок секций и варианты для маршрутов) и
  `kit` (57 записей, 57 уникальных имён: `shared` — 15, `entities` — 8, `features` — 5,
  `widgets` — 27, `layouts` — 2). `usedIn` пересобраны по фактическим импортам: `Badge` —
  `LessonItem`, `Button` — `CatalogFilter` и `LinkButton`, `Logo` — `SiteHeader` и
  `SiteFooter`; устаревших записей удалённых компонентов нет.
- Манифест — контракт и документация; в рантайме он не импортируется. CSS-переменные и
  Tailwind-тема заданы вручную в `src/styles/global.css` и синхронизируются с манифестом
  вручную. При изменении токенов нужно править оба файла и документацию.
- Тема одна — светлая `mystudy-light`: белый фон, `primary #56755e`, мята `#f0fbf8`/
  `#edf7f2`, тёмная полоса `band #1f3329`; отдельной тёмной темы нет. Подробности —
  [docs/design/theme.md](docs/design/theme.md), [docs/design/recipe.md](docs/design/recipe.md),
  [docs/design/kit.md](docs/design/kit.md), [docs/design/assets.md](docs/design/assets.md),
  [docs/design/mystudy-audit.md](docs/design/mystudy-audit.md).
- Шрифт Inter: два локальных woff2 (`inter-cyrillic.woff2` 18 084 Б и
  `inter-latin.woff2` 49 084 Б) с `font-display: swap`, `unicode-range`, preload обоих в
  `BaseLayout`, fallback `Inter Fallback` на локальном Arial с метрическими overrides.

## 10. Бюджеты, Lighthouse CI и CI

- `scripts/check-budget.mjs` (`npm run budget`) проверяет все 14 HTML-страниц `dist/` (7
  обязательных маршрутов, 6 курсов и 404), считает gzip JS и CSS, вес первого экрана, число
  woff2; лимиты: JS первого экрана ≤ 70 КБ gzip, CSS ≤ 50 КБ gzip, первый экран ≤ 500 КБ,
  woff2 ≤ 2 файла. Скрипт учитывает внешние скрипты, `modulepreload`, инлайн-скрипты и стили;
  JS островов с `client:visible` считается отложенным и печатается отдельной колонкой.
  Ошибка — код возврата 1. Фактические значения по `dist/` печатаются при прогоне
  `npm run budget` на итоговой сборке (пункт 11.4 `tasks.md`).
- `lighthouserc.json`: mobile (412×823, throttling simulate), `numberOfRuns: 3`, 13 URL (7
  обязательных страниц и 6 курсов, без 404). Assertions: performance ≥ 0.9, accessibility
  ≥ 0.95, best-practices ≥ 0.95, SEO = 1, LCP ≤ 2500, CLS ≤ 0.1, TBT ≤ 200. INP в
  лаборатории не измеряется; TBT используется как прокси, цель INP < 200 мс — для поля.
- `scripts/lighthouse.mjs` (`npm run lhci`) поднимает собственный HTTP-сервер над `dist/`,
  подставляет его URL в копию конфигурации, удаляет `staticDistDir`, ищет Chrome
  (`CHROME_PATH`, системные пути, кэш Playwright) и запускает `@lhci/cli autorun`;
  артефакты — `.lighthouseci/` (в `.gitignore`).
- `.github/workflows/ci.yml`: Node 22, `npm ci`, lint (ESLint + `check:fsd`), typecheck, build, budget, seo:check,
  установка Chrome и `npm run lhci`. `npm run check` выполняет ту же цепочку целиком:
  lint → typecheck → build → budget → seo:check → lhci; для последнего шага нужен
  установленный Chrome.
- Тестов (unit/e2e) в репозитории нет.

## 11. Research-panel: фактический workflow

- Проект 1 «AiCRAFT — агентство по внедрению ИИ»: 11 успешных прогонов — 181 (`курсы ии`),
  183 (`курсы ии бесплатно`), 60 (`курсы по chatgpt`), 61 (`обучение нейросетям с нуля`),
  62 (`курсы по созданию видео с помощью ии`), 63 (`курсы по созданию сайтов с помощью ии`),
  64 (`курсы по автоматизации с помощью ии`), 65 (`промпт инжиниринг обучение`),
  66 (`обучение ии агентам`), 100 (`вайб кодинг`), 195 (`обучение ии`). По каждому есть
  успешная `get_recommendation`.
- Проект 4 «Курсы по ИИ (course)» создан 2026-12-29: 18 сидов, 14 конкурентов,
  `site_url` не задан. Прогоны 1051, 1052 (запрос «курсы по искусственному интеллекту») и
  1053 («обучение нейросетям») — `partial`: Keys.so исчерпан (5009/5000), в 1053 также
  SemRush (5000/5000). Рекомендации 95–97 — `error` (LLM 429). Брифы 30, 32, 34, 36, 39, 40
  — `error` (429/таймаут), бриф 43 — `pending`. Навыковые сиды 489–492 не прогонялись.
- Успешные брифы есть только у проекта 1: run 181 — id 7–10 (article), run 100 — id 4–5
  (service), run 195 — id 19 (service). Они относятся к страницам агентства/w1do.ru и не
  соответствуют маршрутам сайта курсов; как брифы страниц не использовались.
- Поэтому метаданные и тексты страниц взяты из контента `w1do-frontend` и проверены по
  кластерам/рекомендациям панели постфактум. Актуальные карты, кластеры, пробелы и план
  повтора — в [docs/seo/keywords.md](docs/seo/keywords.md) и
  [docs/seo/briefs/README.md](docs/seo/briefs/README.md).

## 12. Ассеты

- Локальные файлы: `public/assets/illustrations/*.svg` (13 файлов, 12 используются),
  `public/assets/icons/*.svg` (12 иконок, 7 используются),
  `public/assets/backgrounds/mesh-08.svg` (не используется),
  `public/assets/brand/logo-aicraft-480.png` (плавающая шапка и JSON-LD),
  `logo-aicraft-dark.png` (логотип по умолчанию в обычной шапке и футере),
  `logo-aicraft.png` (не используется), `public/favicon.png`,
  `public/apple-touch-icon.png`, `public/fonts/inter-{cyrillic,latin}.woff2`,
  `public/fonts/OFL.txt`.
- Новые `cover-*.svg` (6 обложек курсов), `color-web-designing.svg`,
  `color-app-development.svg`, `color-machine-learning.svg` (не используется) и
  `hero-robot.svg` — раскрашенные копии собственных иллюстраций; `scene-about-*.svg`
  (3 файла) — новые сцены коллажа «О школе» для `AboutSection`. Исходные чёрно-белые SVG
  (`ai-assistant`, `machine-learning`, `generative-ai`, `web-app-development`,
  `ai-automation`, `agentic-ai`, `app-development`, `web-designing`) удалены из
  репозитория. Бренд-файлы `logo-aicraft-480.png` и
  `logo-aicraft.png` побайтово совпадают с `w1do-frontend/public/images/logo-aicraft-480.png`
  и `logo-aicraft.png`; для `logo-aicraft-dark.png` источник не зафиксирован. Для исходных
  иллюстраций и иконок точный источник/`object_key` media-assets в репозитории не
  зафиксирован; часть имён и содержания совпадает с `w1do-frontend/public/images/blog/*` и
  `assistant-robot.svg`, но файлы отличаются по размеру. Подробный манифест и правила — в
  [docs/design/assets.md](docs/design/assets.md).
- Хотлинков нет: все `src` локальные. Декоративные фоны — CSS-утилиты `bg-hero-rays`,
  `bg-footer-mint` и `bg-band` в `src/styles/global.css`; отдельного SVG-фона в интерфейсе
  нет.

## 13. Риски и открытые вопросы

1. **Домен для продакшена.** `SITE_URL` по умолчанию и в `.env.example` —
   `https://aicraft.agency`. Перед публикацией нужно подтвердить, что прод будет именно на
   этом домене, и собирать сайт с тем же `SITE_URL`: canonical, sitemap, robots, OG и
   JSON-LD зависят от значения при сборке, а `seo:check` должен запускаться с тем же
   значением.
2. **Нет уроков и оплаты.** Страниц уроков, плеера, корзины и личного кабинета нет.
   «Первый урок бесплатно» и «подписка 2 500 ₽/мес» — факты контента; кнопки ведут в
   каталог, на `/pricing/`, `mailto:` или Telegram. Кнопки курса «2 500 ₽/мес» и
   «Оформить подписку» ведут на `/pricing/`. Формы контактов нет: на `/contacts/` — кнопки
   `mailto:` и Telegram.
3. **Нет подтверждённых менторов, отзывов и статей.** Блоки пустые/нейтральные, рейтингов и
   разметки доверия нет. На главной после отзывов есть нейтральный блок «Новости и
   материалы» (`NewsSection`) без ссылок на статьи; блога и маршрутов `/blog/` нет. Это
   осознанное ограничение, а не баг; для запуска рекламы и конверсии потребуются реальные
   данные.
4. **Направление «Промпты» без курса.** Категория и текст есть, курса нет; фильтр
   `?category=prompts` пуст. Нужен либо курс, либо скрытие направления из навигации.
5. **Research-panel.** У проекта 4 нет `site_url`, лимиты Keys.so/SemRush исчерпаны, LLM
   отвечает 429, брифы страниц не сгенерированы, навыковые запросы не прогонялись.
   Рекомендации проекта 1 написаны для агентства (Москва/Тюмень, CRM/1С, Python, офлайн,
   сертификаты, менторы) и частично противоречат фактам сайта курсов; их нельзя переносить
   в метаданные без сверки.
6. **Манифест не подключён к коду.** `src/shared/theme/manifest.ts` не импортируется;
   `global.css` дублирует токены. Риск рассинхронизации при правках. `recipe` синхронизирован
   с фактической композицией. `kit` покрывает все слои: 57 записей и 57 уникальных имён
   (`shared` 15, `entities` 8, `features` 5, `widgets` 27, `layouts` 2). Фактических
   компонентов — 53 папки, 56 файлов `.astro`/`.tsx` + 2 файла `layouts` = 58 файлов /
   57 уникальных имён; `Icon.tsx` учитывается в одной позиции `Icon`, `CatalogSearch` и
   `HeroLessonsChart` — отдельные имена. Все пути в `kit` существуют; удалённые компоненты
   (`Card`, `IconBadge`, `FeatureCard`, роли и др.) из него убраны. `usedIn` пересобраны по
   фактическим импортам; расхождений с кодом нет. Подробно — в
   [docs/design/kit.md](docs/design/kit.md).
7. **Доступность.** Контраст текста проходит AA/AAA (см. `docs/design/theme.md`); токен
   `input` `#7a827d` даёт 3.95:1 к белому, то есть выше 3:1. Граница `border` `#e5e5e5`
   (1.26:1 на белом) используется как декоративная, не как единственный индикатор элемента.
   Мобильное и десктопное меню обрабатывают Escape, клик вне и возврат фокуса; мобильное
   меню обновляет `aria-label` и удерживает фокус. Автоматических axe-тестов нет:
   доступность контролируется Lighthouse (порог 0.95) и ручной проверкой. FAQ-блоки —
   radius 14px; кнопки и ссылки — цели 44px (`Button size="sm"` — 44px, ссылки
   `min-h-11`); единственное исключение — текстовая ссылка значения в `ContactChannel`
   (`min-h-6`, 24px).
8. **Бюджеты и остров.** JS `CatalogFilter` считается отложенным из-за `client:visible`;
    `npm run budget` пройден; LHCI и ручная проверка первого экрана — пункт 11.5
    `tasks.md`. `npm run check` включает LHCI и требует
    установленный Chrome (в CI Chrome ставится отдельным шагом). OG-карточки рендерятся
    системным DejaVu Sans, а не Inter.
9. **Контент-CMS.** Реальный CMS не подключён; контракт `/api/v1/content/*` не проверен
    на живом сервисе. Любое изменение контента в CMS потребует пересборки и повторной
    проверки SEO/бюджетов. Токен CMS передаётся только через окружение.
10. **Тесты.** Unit/e2e-тестов нет — известное ограничение: `npm run check` и CI покрывают
    lint, типы, сборку, бюджеты, SEO и Lighthouse, но не сценарные проверки. Интерактив
    проверяется вручную и через Lighthouse.
