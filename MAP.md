# Карта изменений

Навигация «где что менять». Все пути указаны от корня репозитория.

## Тема, токены и шрифты

| Что менять | Где |
|---|---|
| Палитра, типографика, отступы, радиусы, тени, motion, брейкпоинты | `src/shared/theme/manifest.ts` (объект `theme`) и `src/styles/global.css` (CSS-переменные, `@theme inline`, `@font-face`). Значения дублируются вручную: меняйте оба файла. |
| Описание палитры, контраста и правил | `docs/design/theme.md` |
| Шрифт Onest | `public/fonts/onest-cyrillic.woff2`, `public/fonts/onest-latin.woff2`; подключение и `unicode-range` — `src/styles/global.css`; preload — `src/layouts/BaseLayout.astro`; fallback-метрики — `@font-face` `Onest Fallback` в `global.css`. |
| Цвета OG-карточек | `src/shared/seo/og-card.ts` (`COLORS`) — дублируют токены, синхронизировать вручную. |
| `theme-color` браузера | `src/layouts/BaseLayout.astro` (`#17181c`, под тёмную шапку). |
| Декоративный mesh-фон | CSS-утилита `bg-mesh-soft` и переменные `--mesh-*` в `src/styles/global.css`. |

## Композиция и компоненты

| Что менять | Где |
|---|---|
| Рецепт секций по маршрутам | `src/shared/theme/manifest.ts` (`recipe`), документация — `docs/design/recipe.md`; фактическая композиция — `src/pages/_views/*.astro`. |
| Кит и инвентарь компонентов | `src/shared/theme/manifest.ts` (`kit`), `docs/design/kit.md`, `STRUCTURE.md`. В `kit` 72 записи по всем слоям; при добавлении компонента обновляйте и кит, и инвентарь. |
| Тексты кнопок, подписи, aria-метки | `src/content/site.ts` (`uiCopy`). |
| Переиспользуемый компонент | `src/shared/ui/<name>/` — базовый примитив; `src/entities/<name>/` — доменный элемент; `src/features/<name>/` — действие; `src/widgets/<name>/` — секция. В папке обязателен `index.ts`. Правила — в `docs/design/kit.md`; границы проверяет `npm run check:fsd`. |
| Шапка и футер | `src/widgets/site-header/SiteHeader.astro`, `src/widgets/site-footer/SiteFooter.astro`; состав меню — `src/content/site.ts` (`nav`, `footerNav`), контакты — `site.contacts`. |
| Мобильное меню | `src/features/mobile-menu/MobileMenu.astro` (нативный `details` + скрипт: Escape, клик вне, `aria-label`); десктопное мега-меню — `details[data-nav-menu]` в `SiteHeader.astro` с inline-скриптом (одно открыто, Escape, клик вне). |
| FAQ-аккордеон | `src/features/faq-accordion/FaqAccordion.astro` и `src/entities/faq-row/FaqRow.astro`. |
| Новости на главной | `src/content/pages.ts` (`news`), `src/widgets/news-section/NewsSection.astro`; ссылки ведут только на `/courses/` и `/faq/`. |
| CTA-баннер | `src/widgets/cta-section/CtaSection.astro`; тексты и ссылки — `src/content/pages.ts` (`cta`). |

## Контент

| Что менять | Где |
|---|---|
| Бренд, навигация, футер, контакты, реквизиты, UI-тексты | `src/content/site.ts` |
| Тексты и SEO главной, каталога, тарифа, FAQ, о школе, менторов, контактов, 404 | `src/content/pages.ts` |
| Заголовки, лид, SEO-текст, FAQ, роли и шаги главной/каталога | `src/content/hub.ts` |
| Направления (7) | `src/content/categories.ts` |
| Курсы и программы (6 курсов, 24 урока) | `src/content/courses.ts` |
| Тариф | `src/content/pricing.ts` |
| Общий FAQ | `src/content/faq.ts` (`generalFaq`); объединённый FAQ собирается там же из `categories` и `courses`. |
| Менторы, отзывы, статьи | `src/content/mentors.ts`, `reviews.ts`, `articles.ts` — сейчас пустые массивы. |
| Типы и схемы | `src/shared/api/content/types.ts`, `src/shared/api/content/schema.ts`. |
| Правка цены | `src/content/pricing.ts` (`price.amount`), при необходимости тексты в `pages.ts`, `hub.ts`, `courses.ts` и `docs/seo/descriptions.md`. |
| Правка контактов | `src/content/site.ts` (`contacts`), затем `docs/seo/descriptions.md` (`/contacts/`) и `seo:check` (белый список `mailto:` в `scripts/check-seo.mjs`). |

После правки контента: `npm run typecheck`, `npm run build`, затем `npm run seo:check` и
`npm run budget`. Валидация zod запускается при сборке при первом обращении к репозиторию.
Записи `verified` требуют `sourceRef`; не подтверждённые факты не публикуйте.

## Добавить курс

1. Придумайте латинский kebab-case `slug` (например, `prompty-dlya-raboty`).
2. Добавьте объект в массив `courses` в `src/content/courses.ts`:
   `id: 'course-<slug>'`, `slug`, `title`, `summary`, `description`, `categoryIds` (id
   категории), `format` из `COURSE_FORMATS`, `level`, `price: null`, `cover` (локальный файл
   в `public/assets/illustrations/` с осмысленным `alt`), `mentorIds: []`, `program` (модули
   с `durationMinutes`; первый — `isFree: true`), `outcomes` (опционально), `seo`
   (`title`, `description`, `verification`, `sourceRef`), `seoText`, `faq` (минимум один
   вопрос), `keywords`, `lessonCount`, `totalMinutes` (сумма длительностей), `order`,
   `updatedAt` (YYYY-MM-DD), `verification`, `sourceRef`.
3. Если нужна новая иллюстрация — положите SVG в `public/assets/illustrations/` и опишите
   его в `docs/design/assets.md`.
4. Страница `/courses/<slug>/`, карточка в каталоге, запись в sitemap, `Course` JSON-LD и
   OG-карточка `/og/course-<slug>.png` появятся автоматически после `npm run build`.
5. Обновите `docs/seo/descriptions.md` (title/description/H1/ключ/источник) и, если
   менялась карта ключей, `docs/seo/keywords.md`.
6. Прогоните `npm run check` (lint → typecheck → build → budget → seo:check → lhci; для lhci
   нужен Chrome).

## Добавить направление или страницу

- Направление: запись в `src/content/categories.ts`; при необходимости — курсы с его `id` в
  `categoryIds`, ссылки в `src/content/hub.ts` (`roleTracks`, `seoText`) и `site.ts`
  (`nav` подтягивает направления автоматически). Отдельной страницы у направления нет —
  только фильтр `/courses/?category=<slug>`.
- Страница: новый маршрут в `src/pages/`, композиция в `src/pages/_views/`, запись в
  `src/content/pages.ts`, при необходимости пункт в `site.nav`/`footerNav` и статический
  OG-slug в `src/shared/seo/og.ts` (или используйте `DEFAULT_OG_SLUG`). Sitemap подхватит
  страницу из `pages`.
- Блог: маршрутов `/blog/` и `/blog/[slug]/` сейчас нет. Массив `articles` пуст, добавление
  статей в контент само по себе страниц не создаёт — нужны маршруты, views и `BlogPosting`
  в JSON-LD. На главной сейчас только нейтральный блок новостей из `pages.ts` (`news`).

## SEO

| Что менять | Где |
|---|---|
| Title, description, noindex страницы | `src/content/pages.ts` (`seo`) |
| SEO курса | `src/content/courses.ts` (`seo`) |
| SEO направлений | `src/content/categories.ts` (`seoTitle`, `seoDescription`) |
| Сборка метатегов, canonical, robots, OG/Twitter | `src/shared/seo/meta.ts`, `src/layouts/BaseLayout.astro` |
| JSON-LD | `src/shared/seo/jsonld.ts`; подключение — `src/pages/_views/*.astro` |
| OG-картинки | `src/shared/seo/og-card.ts`, `src/shared/seo/og.ts`, `src/pages/og/[slug].png.ts` |
| sitemap и robots | `src/pages/sitemap.xml.ts`, `src/pages/robots.txt.ts` |
| Абсолютные URL и домен | `SITE_URL`; `astro.config.mjs` (`site`), `src/shared/config/site.ts` |
| Описания и источники | `docs/seo/descriptions.md` |
| Ключи, кластеры, пробелы | `docs/seo/keywords.md` |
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

**Где поменять цену подписки?** `src/content/pricing.ts` (`price.amount`), плюс тексты в
`pages.ts`, `hub.ts`, `categories.ts`, `courses.ts` и `docs/seo/descriptions.md`.

**Где поменять контакты или Telegram?** `src/content/site.ts` (`contacts`); контакты
используются в футере, `/contacts/`, CTA и JSON-LD `Organization`.

**Почему на `/mentors/` нет преподавателей?** Подтверждённых данных нет:
`src/content/mentors.ts` пуст, страница показывает нейтральное уведомление. Чтобы добавить
менторов, нужно заполнить массив, переписать `MentorsPage.astro`/`MentorsNotice.astro` и
добавить `Person`-разметку только после подтверждения фактов.

**Почему нет отзывов и рейтингов?** `reviews` пуст, `aggregateRating`/`review` запрещены
проверкой `seo:check`. После появления реальных отзывов с `sourceUrl` их можно вывести и
добавить разметку.

**Почему нет статей и новостей?** `articles` пуст, маршрутов `/blog/` нет. На главной
выводится нейтральный `NewsSection` из `src/content/pages.ts` (`news`); его ссылки ведут
только на `/courses/` и `/faq/`. После появления статей понадобятся маршруты, views и
`BlogPosting`.

**Где страницы уроков?** Их нет: сайт без LMS. «Первый урок бесплатно» и подписка — факты
контента, а CTA ведут в каталог/тариф/контакты.

**Почему фильтр каталога не работает без JS?** Форма отправляет GET, но статическая
страница показывает все карточки; фильтрация выполняется островом `CatalogFilter` после
гидрации.

**Куда добавить новую OG-картинку?** Для статического маршрута — slug в `OG_STATIC_SLUGS`
в `src/shared/seo/og.ts` и путь `/og/<slug>.png` в view; для курса карточка создаётся
автоматически.

**Где менять стили кнопки?** `src/shared/ui/button/Button.tsx` (`buttonVariants`);
`LinkButton.astro` использует те же классы. После изменения — `docs/design/kit.md` и
проверка контраста в `docs/design/theme.md`.

**Как добавить страницу с уникальной OG-карточкой?** См. «Добавить направление или
страницу»; не забудьте `ogImage` в вызове `PageLayout` и `OG_STATIC_SLUGS`.
