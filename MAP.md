# Карта изменений

Навигация «где что менять». Все пути указаны от корня репозитория.

## Тема, токены и шрифты

| Что менять | Где |
|---|---|
| Палитра, типографика, отступы, радиусы, тени, motion, брейкпоинты | `src/shared/theme/manifest.ts` (объект `theme`) и `src/styles/global.css` (CSS-переменные, `@theme inline`, `@font-face`). Значения дублируются вручную: меняйте оба файла. |
| Описание палитры, контраста и правил | `docs/design/theme.md` |
| Шрифты Unbounded и Inter | `public/fonts/unbounded-cyrillic-latin.woff2`, `public/fonts/inter-cyrillic-latin.woff2` (+ лицензии `OFL-Unbounded.txt`, `OFL-Inter.txt`); подключение, `unicode-range` и fallback-метрики — `src/styles/global.css`; preload — `src/layouts/BaseLayout.astro`. |
| Цвета OG-карточек | `src/shared/seo/og-card.ts` (`COLORS`) — дублируют токены (`#f7f5ff`, `#e7e3ff`, `#16132b`, `#56516e`, `#6754e9`, `#ffbd14`, `#ffffff`, `#e2ddf5`), синхронизировать вручную. |
| `theme-color` браузера | `src/layouts/BaseLayout.astro` (`#f7f5ff`). |
| Декоративные фоны | CSS-классы `.custom-glow` (hero, `AboutSection`, `PageHero`, stage-панель контактов), `.custom-stage`, `.custom-ink`, `.custom-hot` в `src/styles/global.css`; растр `counters-waves.webp` не используется. |

## Композиция и компоненты

| Что менять | Где |
|---|---|
| Рецепт секций по маршрутам | `src/shared/theme/manifest.ts` (`recipe`), документация — `docs/design/recipe.md`; фактическая композиция — `src/pages/_views/*.astro`. |
| Кит и инвентарь компонентов | `src/shared/theme/manifest.ts` (`kit`), `docs/design/kit.md`, `STRUCTURE.md`. Фактически 58 папок, 72 файла, 71 имя компонентов (+ утилита `splitTitle`); `kit` в манифесте пока содержит 61 запись и не включает `FramedImage`, `TitleParts` и `content-sections` — при правке компонента обновляйте и кит, и инвентарь. |
| Контентные секции страниц и курсов | `sections` в `src/content/pages.ts`, `src/content/courses.ts`; типы/схема — `src/shared/api/content/{types,schema}.ts` (`kind`: `text`, `cards`, `steps`, `compare`, `faq`; поля `group`, `icon`, `image`, `cta`); рендер — `src/widgets/content-sections/*`; помощники — `src/shared/lib/content-sections.ts`, `illustrations.ts`, `email.ts`. Подключение: `ContentSections` в `CoursesPage`, `PricingPage`, `AboutPage`, `MentorsPage`, `ContactsPage`, `CourseInfoSection` (`embedded`). |
| Тексты кнопок, подписи, aria-метки | `src/content/site.ts` (`uiCopy`) и тексты секций в `src/content/pages.ts`; значения по умолчанию для девяти подписей — `src/shared/api/content/ui-copy-defaults.ts` (`uiCopyFallbacks`, также для старого ответа CMS). |
| Логотип | `src/shared/ui/logo/Logo.astro` — текстовый логотип с двумя тонами; растровый `/assets/brand/logo-pokodim-480.png` (480×160) — только для `Organization.logo` в JSON-LD. |
| Переиспользуемый компонент | `src/shared/ui/<name>/` — базовый примитив; `src/entities/<name>/` — доменный элемент; `src/features/<name>/` — действие; `src/widgets/<name>/` — секция. В папке обязателен `index.ts`. Правила — в `docs/design/kit.md`; границы проверяет `npm run check:fsd`. |
| Шапка и футер | `src/widgets/site-header/SiteHeader.astro` (одна sticky-шапка 48+76, скрипт схлопывания: не схлопывается, пока фокус в topbar; `inert` на topbar в свёрнутом состоянии, закрытие меню при переходе через 1280px), `src/widgets/site-footer/SiteFooter.astro` (4 колонки на `#f7f5ff`, без формы и маркизы); меню — `src/content/site.ts` (`nav`, `footerNav`, `footerSections`), промо — `site.promo`, контакты — `site.contacts`. |
| Мобильное меню | `src/features/mobile-menu/MobileMenu.astro` (нативный `details` + скрипт: focus trap, Escape, `aria-expanded`, подпись `ui.menuLabel`; при переходе через 1280px закрывается; скрыто на ≥1280); десктопное меню — `details[data-header-menu]` в `SiteHeader.astro` с inline-скриптом (одно открыто, hover/focus/клик, Escape, клик вне, закрытие при переходе через 1280px). |
| Каталог: фильтры и поиск | `src/features/catalog-filter/CatalogFilter.tsx` (`client:visible`, pill-фильтры и сброс), `CatalogSearch.astro` (тулбар и GET-форма), `state.ts` (общая фильтрация, URL, DOM, событие `catalog:state`); `src/widgets/catalog-grid/CatalogGrid.astro`. |
| FAQ-аккордеон | `src/features/faq-accordion/FaqAccordion.astro` и `src/entities/faq-row/FaqRow.astro`. FAQ курса и контентных секций — без `name`, на `/faq/` и главной — `name="faq"` (один открыт за раз); почта в ответах — `linkifyEmails`. Вопросы главной — `homeFaq` (4) в `pages.ts`, `/faq/` — `faq` (20, `group` → H2 групп и nav-пилюли). `FaqSection` вставляет H2 групп, если у вопросов есть `group` (или человекочитаемая `category`). |
| Отзывы на главной | `src/content/reviews.ts` (6 черновых примеров с видимой меткой «Пример отзыва»; настоящий отзыв — `verified` с `author`, `text`, `courseSlug`, `sourceUrl`, `sourceRef`), `src/entities/review-card/ReviewCard.astro`, `src/widgets/testimonials-section/TestimonialsSection.astro` (в HTML ленты `role="region"`, `tabindex="0"`, `aria-label`; скрипт снимает их, когда лента не прокручивается, и возвращает при прокрутке); при пустом списке — нейтральный блок; блок отзывов на страницах курсов (`src/widgets/course-reviews-section/`) не меняется. Порядок добавления — в `README.md` («Как добавить настоящий отзыв»). |
| Новости на главной | `src/content/pages.ts` (`news`), `src/widgets/news-section/NewsSection.astro`; ссылки ведут только на `/courses/` и `/faq/`. |
| CTA-панель | `src/widgets/cta-section/CtaSection.astro` (жёлтая панель `.custom-hot`, сетка направлений); тексты и ссылки — `src/content/pages.ts` (`cta`). Используется на главной (`#ffffff`) и `/about/` (`#e7e3ff`). |
| О школе | `/about/`: `PageHero` + `CountersSection` + `ContentSections` + `CtaSection` в `AboutPage.astro`; тексты и секции — `src/content/pages.ts` (`hero`, `sections`, `cta`); на главной — `src/widgets/about-section/AboutSection.astro` (`about` в `pages.ts`, 3 пункта с картинками). `AboutContent` в текущих страницах не используется. |
| Руководитель | Данные — `src/content/mentors.ts` (одна запись: Денис Митрофанов, `verified`, `sourceRef` — `w1do-frontend/src/pages/about.astro`); компоненты — `src/entities/mentor-card/` (`LeadMentorCard`, `LeadMentorProfile`, `MentorMedia`), блоки — `src/widgets/teachers-section/` (главная), `src/widgets/course-instructors-section/` (курс), медиа-слот `ContentSections` на `/about/` (`mentorAfterId="about-team"`), секции `text`/`cards` на `/mentors/` (`pages.ts`). `MentorsContent` и `LeadMentorProfile` сейчас не используются. |
| Контакты | `/contacts/`: `ContentSections` (`cards` каналов и реквизитов, `text` со ссылками) + `CtaSection` из `contacts-cta` в `ContactsPage.astro`; данные — `src/content/site.ts` (`contacts`) и `src/content/pages.ts` (`sections` контактов); формы нет, почта — `formatContentHtml` (`linkifyEmails` + защита переноса). `ContactsContent`/`ContactChannel` сейчас не используются. |

## Контент

| Что менять | Где |
|---|---|
| Бренд, навигация, футер, контакты, реквизиты, UI-тексты, `promo` | `src/content/site.ts` |
| Тексты и SEO главной, каталога, тарифов, FAQ, о школе, руководителя, контактов, 404 | `src/content/pages.ts` |
| Заголовки, лид, SEO-текст, FAQ, шаги главной/каталога | `src/content/hub.ts`. |
| Направления (7) | `src/content/categories.ts` |
| Курсы и программы (6 курсов, 24 урока) | `src/content/courses.ts` |
| Тарифы | `src/content/pricing.ts`: `courses` — «Подписка» 1 199 ₽/мес (уроки всех курсов и новые записи), `courses-support` — «Подписка с сопровождением» 4 999 ₽/мес (подключается через `/contacts/`; в карточке три пункта: «Всё, что входит в подписку», «Сопровождение по ходу обучения», «Помощь с уроками и практикой на вашей задаче»; отдельного описания формата нет); первая запись базовая — её цену показывают карточки курсов, страница курса и `/about/`. |
| FAQ | `src/content/faq.ts`: `faq` — 20 вопросов с `group` для `/faq/`; `homeFaq` — 4 вопроса главной; `generalFaq` (6) объявлен, но в текущих страницах не выводится. FAQ направлений и курсов лежат в `categories.ts`/`courses.ts`. |
| Руководитель, отзывы, статьи | `src/content/mentors.ts` — 1 запись (Денис Митрофанов); `src/content/reviews.ts` — 6 черновых примеров с меткой «Пример отзыва»; `src/content/articles.ts` — пустой массив. |
| Типы и схемы | `src/shared/api/content/types.ts`, `src/shared/api/content/schema.ts`; значения по умолчанию UI-подписей — `src/shared/api/content/ui-copy-defaults.ts`. |
| Правка цен тарифов | `src/content/pricing.ts` (`price.amount` у обеих записей), при необходимости тексты в `pages.ts`, `hub.ts`, `categories.ts`, `courses.ts` и `docs/seo/descriptions.md`; базовая цена на карточках курсов, странице курса и `/about/` берётся из первой записи `pricing` (тариф `courses`). |
| Правка контактов | `src/content/site.ts` (`contacts`), затем `docs/seo/descriptions.md` (`/contacts/`) и `seo:check` (белый список `mailto:` в `scripts/check-seo.mjs`). В `mailto:` и JSON-LD домен переводится в punycode через `toAsciiEmail` (`src/shared/lib/email.ts`). |

После правки контента: `npm run typecheck`, `npm run build`, затем `npm run seo:check` и
`npm run budget`. Валидация zod запускается при сборке при первом обращении к репозиторию.
Записи `verified` требуют `sourceRef`; не подтверждённые факты не публикуйте.

## Добавить курс

1. Придумайте латинский kebab-case `slug` (например, `prompty-dlya-raboty`).
2. Добавьте объект в массив `courses` в `src/content/courses.ts`:
   `id: 'course-<slug>'`, `slug`, `title`, `summary`, `description`, `categoryIds` (id
   категории), `format` из `COURSE_FORMATS`, `level`, `price: null`, `cover` (локальный файл
   в `public/assets/illustrations/` с осмысленным `alt`; обложки — `cover-*.svg` 800×450),
   `mentorIds: ['denis-mitrofanov']`, `program` (модули с `durationMinutes`; первый — `isFree: true`),
   `outcomes` (опционально), `sections` (секции `text`/`cards`/`compare`/`steps`/`faq`;
   нужна хотя бы одна, например `text` с абзацами и `faq`), `seo` (`title`, `description`,
   `verification`, `sourceRef`), `faq` (минимум один вопрос), `keywords`, `lessonCount`, `totalMinutes` (сумма
   длительностей), `order`, `updatedAt` (YYYY-MM-DD), `verification`, `sourceRef`.
3. Если нужна новая иллюстрация — положите SVG в `public/assets/illustrations/` и опишите
   его в `docs/design/assets.md` (для раскрашенной копии или сцены `scene-about-*` укажите
   исходник/основу).
4. Страница `/courses/<slug>/`, карточка в каталоге, запись в sitemap, `Course` JSON-LD и
   OG-карточка `/og/course-<slug>.png` появятся автоматически после `npm run build`.
5. Обновите `docs/seo/descriptions.md` (title/description/H1/ключ/источник) и, если
   менялась карта ключей, `docs/seo/landing-keymap.md` и `docs/seo/keywords.md`.
6. Прогоните `npm run check` (lint → typecheck → build → budget → seo:check → lhci; для lhci
   нужен Chrome).

## Добавить направление или страницу

- Направление: запись в `src/content/categories.ts` с иконкой; фильтр
  `/courses/?category=<slug>` и сетка направлений на главной подхватят её автоматически. Если направление
  не должно рекламироваться текстом — правьте `sections` в `pages.ts` и тексты в `hub.ts`.
  `seoText`/`faq` категории пока не рендерятся (отдельной страницы направления нет). Отдельной
  страницы у направления нет.
- Страница: новый маршрут в `src/pages/`, композиция в `src/pages/_views/`, запись в
  `src/content/pages.ts`, при необходимости пункт в `site.nav`/`footerNav`/`footerSections`
  и статический OG-slug в `src/shared/seo/og.ts` (или используйте `DEFAULT_OG_SLUG`).
  Sitemap подхватит страницу из `pages`. Для внутренней страницы передайте `PageHero` и
  `ogImage`.
- Блог: маршрутов `/blog/` и `/blog/[slug]/` сейчас нет. Массив `articles` пуст, добавление
  статей в контент само по себе страниц не создаёт — нужны маршруты, views и `BlogPosting`
  в JSON-LD. На главной сейчас только нейтральный блок новостей из `pages.ts` (`news`).

## SEO

| Что менять | Где |
|---|---|
| Title, description, noindex страницы | `src/content/pages.ts` (`seo`) |
| SEO курса | `src/content/courses.ts` (`seo`) |
| SEO направлений | `src/content/categories.ts` (`seoTitle`, `seoDescription`) |
| Тексты и секции страниц (H2/H3, сравнения, FAQ) | `src/content/pages.ts` (`sections`), `src/content/courses.ts` (`sections`); рендер — `src/widgets/content-sections/*` |
| Сборка метатегов, canonical, robots, OG/Twitter | `src/shared/seo/meta.ts`, `src/layouts/BaseLayout.astro` |
| JSON-LD | `src/shared/seo/jsonld.ts`; подключение — `src/pages/_views/*.astro` |
| OG-картинки | `src/shared/seo/og-card.ts`, `src/shared/seo/og.ts`, `src/pages/og/[slug].png.ts` |
| sitemap и robots | `src/pages/sitemap.xml.ts`, `src/pages/robots.txt.ts` |
| Абсолютные URL и домен | `SITE_URL`; `astro.config.mjs` (`site`), `src/shared/config/site.ts` |
| Описания и источники | `docs/seo/descriptions.md` |
| Ключи, кластеры, пробелы | `docs/seo/keywords.md` |
| Карта «ключ → страница → секция» | `docs/seo/landing-keymap.md` |
| Брифы и статус research-panel | `docs/seo/briefs/README.md`, `docs/seo/briefs/recommendations.md` |

Правила: title 50–60 символов, description 140–160, один H1, уникальные значения. После
правки — `npm run build && npm run seo:check`. `seo:check` сверяет canonical с `SITE_URL`
сборки, поэтому собирайте и проверяйте с одним значением домена.

## Проверки и CI

| Задача | Команда / файл |
|---|---|
| Линт | `npm run lint`; `eslint.config.js` + `scripts/check-fsd.mjs` |
| Границы FSD | `npm run check:fsd`; `scripts/check-fsd.mjs` |
| Типы | `npm run typecheck` |
| Сборка | `npm run build` |
| Бюджеты | `npm run budget`; `scripts/check-budget.mjs` (все 14 HTML-страниц, включая 404) |
| SEO-инварианты | `npm run seo:check`; `scripts/check-seo.mjs` |
| Lighthouse | `npm run lhci`; `scripts/lighthouse.mjs`; `lighthouserc.json` (нужен Chrome) |
| Всё, включая Lighthouse | `npm run check` (нужен Chrome) |
| CI | `.github/workflows/ci.yml`: install → lint (ESLint + FSD) → typecheck → build → budget → seo:check → Chrome → lhci |
| Форматирование | `npm run format` / `npm run format:check` |

При изменении порогов правьте одновременно `scripts/check-budget.mjs` или
`lighthouserc.json` и документацию (`README.md`, `ARCHITECTURE.md`).

## Research-panel

- Карта кластеров и пробелов — `docs/seo/keywords.md`; статус брифов и план повтора —
  `docs/seo/briefs/README.md`; сводка полученных рекомендаций —
  `docs/seo/briefs/recommendations.md`.
- Проект 4 «Курсы по ИИ (course)»: перед новыми прогонами задать `site_url`, дождаться
  восстановления лимитов Keys.so/SemRush и LLM, прогнать навыковые сиды 489–492.
- Рекомендации проекта 1 относятся к агентству (гео, услуги, CRM/1С, Python); переносить их
  в метаданные курсов без сверки с фактами нельзя.
- После получения брифов обновить `descriptions.md`, контент и пересобрать сайт.

## Частые вопросы

**Где поменять цены тарифов?** `src/content/pricing.ts` (`price.amount` у `courses` и
`courses-support`), плюс тексты в `pages.ts`, `hub.ts`, `categories.ts`, `courses.ts` и
`docs/seo/descriptions.md`. `courses` — базовая подписка: её цену показывают карточки
курсов, страница курса и `/about/`. Подписка с сопровождением подключается через
`/contacts/`; в карточке три общих пункта, отдельного описания формата от владельца нет.

**Где поменять контакты или Telegram?** `src/content/site.ts` (`contacts`); контакты
используются в футере, `/contacts/`, JSON-LD `Organization`.

**Почему шапка одна на всех страницах?** В редизайне #116 шапка единая — `SiteHeader`
48+76 с выпадающим меню «Курсы». Схлопывание topbar, скрытие при скролле вниз и возврат
при фокусе — скрипт в `SiteHeader.astro` (порог `scrollY > 60`, шаг 6px; пока фокус в
topbar, шапка не схлопывается).

**Почему на `/contacts/` нет формы?** Бэкенда и отправки нет: сообщение некуда доставить.
Почта в карточках и тексте превращается `linkifyEmails` в `mailto:` (домен — punycode),
Telegram ведёт на канал; ящики на новом домене не проверены. Имитация отправки запрещена.

**Почему на `/mentors/` один преподаватель?** Подтверждённые данные есть только о
руководителе и основателе ПоКОДим.РФ Денисе Митрофанове: `src/content/mentors.ts` (одна
запись, `verified`, `sourceRef` — `w1do-frontend/src/pages/about.astro`). На `/mentors/`
он выведен секциями `text`/`cards` с портретом и JSON-LD `Person` (ровно один `Person` на
странице проверяет `seo:check`); на главной, `/about/` и страницах курсов — карточка
`LeadMentorCard`, а на `/about/` — ещё и медиа-слот секции. Чтобы
добавить преподавателя, заполните массив с `sourceRef`, положите фото в
`public/assets/mentors/` и опишите файл в `docs/design/assets.md`.

**Почему нет настоящих отзывов и рейтингов?** В `src/content/reviews.ts` шесть черновых
примеров с видимой меткой «Пример отзыва», без имён, фото, звёзд и чисел; на страницах
курсов блок отзывов нейтральный. `Review` и `AggregateRating` в JSON-LD
не выводятся, `aggregateRating`/`review` запрещены проверкой `seo:check`. Настоящий отзыв
добавляется правкой записи на `verified` — порядок в `README.md`.

**Почему нет статей и новостей?** `articles` пуст, маршрутов `/blog/` нет. На главной после
FAQ выводится нейтральный `NewsSection` из `src/content/pages.ts` (`news`); его ссылки
ведут только на `/courses/` и `/faq/`. После появления статей понадобятся маршруты, views и
`BlogPosting`.

**Где страницы уроков?** Их нет: сайт без LMS. «Первый урок бесплатно» и тарифы — факты
контента, а CTA ведут в каталог/тарифы/контакты.

**Почему фильтр каталога не работает без JS?** Форма отправляет GET, но статическая
страница показывает все карточки; фильтрация выполняется скриптом `CatalogSearch` и
островом `CatalogFilter` после загрузки JS. Ссылка `?category=` без JS тоже открывает полный
список.

**Куда добавить новую OG-картинку?** Для статического маршрута — slug в `OG_STATIC_SLUGS`
в `src/shared/seo/og.ts` и путь `/og/<slug>.png` в view; для курса карточка создаётся
автоматически.

**Где менять стили кнопки?** `src/styles/global.css` (классы `.btn`, `.btn-primary`,
`.btn-dark`, `.btn-outline`, `.btn-sm`, `.btn-md`, `.btn-pill`, `.btn-chip`) и
`src/shared/ui/button/Button.tsx` (`buttonVariants`); `LinkButton.astro` использует те же
классы. После изменения — `docs/design/kit.md` и проверка контраста в
`docs/design/theme.md`.

**Как добавить страницу с уникальной OG-карточкой?** См. «Добавить направление или
страницу»; не забудьте `ogImage` в вызове `PageLayout` и `OG_STATIC_SLUGS`.
