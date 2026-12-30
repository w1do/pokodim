# AiCRAFT — сайт курсов по ИИ и нейросетям

Статический SEO-ориентированный сайт курсов AiCRAFT: обучение работе с ИИ, нейросетями,
созданию проектов средствами ИИ. Семь направлений, шесть курсов, 24 урока, один
тариф-подписка 2 500 ₽ в месяц и бесплатный первый урок каждого курса. Сайт собран как
фронтенд без бэкенда и личного кабинета: контент лежит в типизированном слое, а кнопки ведут
на каталог, тариф, почту и Telegram.

Бренд, цены, контакты, реквизиты, тексты и ключи взяты из существующего контента
`w1do-frontend` (пути указаны в `sourceRef` в `src/content/*`), а не придуманы. Домен по
умолчанию — `https://aicraft.agency`.

Вёрстка — редизайн по эталонам MyStudy (`mystudy-light`): белый фон, зелёный `#56755e`,
мята `#f0fbf8`, Inter (2 локальных woff2), контейнер 1320px. На главной — плавающая зелёная
шапка, на остальных страницах — шапка в два яруса; каталог с сайдбаром фильтров; страница
курса с обложкой, плавающей карточкой деталей и якорными табами; `/about/` без отзывов и
новостей, но с CTA-полосой; `/contacts/` без формы — с кнопками почты и Telegram.

## Стек

| Слой | Технология | Версия в репозитории |
|---|---|---|
| Фреймворк | Astro, SSG (`output: 'static'`) | 6.4.8 |
| UI-остров | React + React DOM, `@astrojs/react` (только `CatalogFilter`) | 19.3.1, 19.3.1, 5.0.7 |
| Типизация | TypeScript strict, `astro check` | 5.9.3 |
| Стили | Tailwind CSS 4 через `@tailwindcss/vite` | 4.3.5, 7.3.8 (Vite) |
| UI-примитивы | shadcn/ui-подход: собственные компоненты и Radix primitives | Radix Slot 1.5.6, Label 2.1.23 |
| Данные островов | TanStack Query | 5.109.0 |
| Валидация контента | zod | 4.6.7 |
| Утилиты классов | class-variance-authority, clsx, tailwind-merge | 0.7.1, 2.1.1, 3.7.3 |
| OG-карточки | sharp | 0.34.5 |
| Проверки | ESLint 9, Prettier 3, `@lhci/cli` | 9.39.5, 3.10.3, 0.18.0 |

Node.js — не ниже 22.19.0 (`"engines"` в `package.json`). `sharp` — явная зависимость для
генерации OG-карточек.

## Установка и запуск

```bash
npm ci
npm run dev
```

Сборка и локальный просмотр собранного сайта:

```bash
npm run build
npm run preview
```

Сборка статическая: HTML, CSS, JS, изображения, шрифты и OG-карточки попадают в `dist/`.
Внешние CDN, шрифты и иконки не подключаются.

## Команды

| Команда | Что делает |
|---|---|
| `npm run dev` | Локальный сервер Astro с горячей перезагрузкой. |
| `npm run build` | Собирает статические страницы, `sitemap.xml`, `robots.txt` и OG-карточки в `dist/`. |
| `npm run preview` | Отдаёт собранный `dist/` локально. |
| `npm run lint` | ESLint по TypeScript, React, Astro и скриптам, затем проверка границ FSD (`scripts/check-fsd.mjs`). |
| `npm run check:fsd` | Только проверка FSD: порядок слоёв shared → entities → features → widgets → layouts → pages и запрет импортов вышестоящих слоёв и межслайсовых импортов в entities/features/widgets. |
| `npm run typecheck` | `astro check`: типы и диагностика `.astro`/`.ts`/`.tsx`. |
| `npm run format` / `format:check` | Prettier: запись или проверка форматирования. |
| `npm run budget` | Проверяет бюджеты всех 14 HTML-страниц собранного `dist/` (7 маршрутов, 6 курсов, 404): JS первого экрана ≤ 70 КБ gzip, CSS ≤ 50 КБ gzip, первый экран ≤ 500 КБ, woff2 ≤ 2 файла. |
| `npm run seo:check` | Проверяет SEO-инварианты HTML: маршруты, H1 и иерархию, title/description 50–60/140–160, уникальность, canonical, robots, OG/Twitter, JSON-LD, ссылки, якоря (`id="steps"` на главной, `info/program/instructors/reviews` на курсе), `data-course-slug`, FAQPage ≥ 20 на `/faq/`, sitemap и robots.txt. |
| `npm run lhci` | Поднимает локальный сервер над `dist/`, находит Chrome и запускает `@lhci/cli` по `lighthouserc.json`: mobile, 3 прогона, 13 URL. |
| `npm run check` | Последовательно: lint → typecheck → build → budget → seo:check → lhci. Для последнего шага нужен установленный Chrome; в CI он ставится отдельным шагом. |

Пороговые значения Lighthouse в `lighthouserc.json`: performance ≥ 0.9, accessibility ≥ 0.95,
best-practices ≥ 0.95, SEO = 1, LCP ≤ 2 500 мс, CLS ≤ 0.1, TBT ≤ 200 мс.

CI-пайплайн — `.github/workflows/ci.yml`: `npm ci`, lint (ESLint + FSD), typecheck, build,
budget, seo:check, установка Chrome и `npm run lhci`. Любая ошибка останавливает job.

## Переменные окружения

Файл `.env.example` содержит значения по умолчанию; `.env` в git не попадает.

| Переменная | Назначение |
|---|---|
| `SITE_URL` | Производственный домен для `site` в Astro, canonical, OG/Twitter, `sitemap.xml` и `robots.txt`. По умолчанию `https://aicraft.agency`. Значение должно совпадать с фактическим доменом публикации. |
| `CONTENT_SOURCE` | Источник контента: `local` (по умолчанию) или `cms`. Другие значения приводят к ошибке. |
| `CMS_API_URL` | Базовый URL CMS-адаптера для `CONTENT_SOURCE=cms`. Обязателен в этом режиме; к адресу добавляется `/api/v1/content/*`. |
| `CMS_API_TOKEN` | Необязательный Bearer-токен для CMS. Хранится только в окружении и не коммитится. |

Секретов в репозитории нет. При `CONTENT_SOURCE=local` сетевые запросы к CMS не выполняются.

## Как править контент

Контент лежит в `src/content/`, типы и схемы — в `src/shared/api/content/`.

| Файл | Что содержит |
|---|---|
| `src/content/site.ts` | Бренд, навигация, подписи шапки (`promo`), футер (`footerNav`, `footerSections`), контакты, реквизиты и словарь UI-текстов `uiCopy`. |
| `src/content/pages.ts` | Тексты и SEO восьми страниц, включая 404; секции главной и внутренних страниц (`about`, `counters`, `teachers`, `features`, `testimonials`, `news`, `cta`, `sections`). |
| `src/content/hub.ts` | Заголовки, вводный текст, SEO-текст, FAQ и шаги главной/каталога. |
| `src/content/categories.ts` | Семь направлений: названия, описания, SEO, FAQ, ключи, иконки. |
| `src/content/courses.ts` | Шесть курсов: программы уроков, длительности, обложки, SEO, FAQ, ключи. |
| `src/content/pricing.ts` | Один тариф-подписка 2 500 ₽ в месяц. |
| `src/content/faq.ts` | Общий FAQ (6 вопросов) и собранный FAQ (49 уникальных вопросов). |
| `src/content/mentors.ts`, `reviews.ts`, `articles.ts` | Пустые массивы: подтверждённых данных нет. |

Порядок правки:

1. Измените запись в `src/content/*` (для нового курса — добавьте программу, SEO, FAQ,
   обложку и `sourceRef`; см. [MAP.md](MAP.md)).
2. Запустите `npm run typecheck` и `npm run build`. Слой контента проверяется схемами zod:
   обязательные поля, slug, даты, уникальность id/slug/вопросов, ссылки на категории и
   менторов, число уроков и сумма длительностей. Ошибка останавливает сборку с указанием
   записи и поля.
3. Если менялись title, description, H1 или ссылки — обновите
   [docs/seo/descriptions.md](docs/seo/descriptions.md) и прогоните `npm run seo:check`.
4. Для записей со статусом `verified` обязателен `sourceRef` — путь к источнику факта.

Контент-слой устроен так, что страницы и компоненты не зависят от источника: локальный
адаптер можно заменить HTTP-адаптером `/api/v1/content/*` через `CONTENT_SOURCE=cms` и
`CMS_API_URL`, не переписывая страницы.

## Маршруты

| Маршрут | Назначение |
|---|---|
| `/` | Главная: hero с волной и графиком уроков, направления, курсы, о школе, счётчики, преподаватели, шаги, тёмная CTA-полоса, преимущества, отзывы, новости. |
| `/courses/` | Каталог с сайдбаром фильтров, тулбаром-поиском и сеткой карточек. |
| `/courses/chatgpt-dlya-raboty/` | Курс «ChatGPT в ежедневной работе». |
| `/courses/neyroseti-s-nulya/` | Курс «Нейросети с нуля». |
| `/courses/video-s-ii/` | Курс «Видео с ИИ: от сценария до монтажа». |
| `/courses/sayt-s-ii/` | Курс «Сайт с ИИ: структура и вёрстка». |
| `/courses/avtomatizatsiya-s-ii/` | Курс «Автоматизация с ИИ без лишних сценариев». |
| `/courses/ii-agenty-i-mcp/` | Курс «ИИ-агенты и MCP». |
| `/pricing/` | Одна карточка подписки 2 500 ₽/мес и что входит. |
| `/faq/` | Аккордеон всех 49 вопросов и ответов. |
| `/about/` | О школе: вкладки, счётчики, навыки, CTA-полоса, блок преподавателей. |
| `/mentors/` | Нейтральное уведомление: состав преподавателей и менторов уточняется. |
| `/contacts/` | Почта, Telegram, адрес и реквизиты; формы нет. |
| `/404/` | Страница не найдена, `noindex`. |

## Ограничения фронтенда

- Нет бэкенда, авторизации, личного кабинета, оплаты, LMS и видеоплеера. Отдельных страниц
  уроков нет: «первый урок бесплатно» и «подписка» — факты контента, а кнопки ведут в
  каталог, на тариф, на почту или в Telegram.
- Преподаватели, отзывы и статьи не подтверждены: массивы пуст, показываются нейтральные
  уведомления. Рейтинги, `aggregateRating` и `review` не выводятся.
- На главной нет секций тарифа, FAQ и ролей; ссылки на тариф и FAQ есть в шапке, футере и
  нейтральных блоках. FAQ курса выводится внутри таба «О курсе».
- На `/about/` нет отзывов, новостей и карточек команды; есть CTA-полоса с направлениями и
  блок преподавателей. На `/contacts/` нет формы — только `mailto:` и Telegram.
- Направление «Промпт-инжиниринг» открыто текстом, но курса в нём пока нет: фильтр каталога
  по `prompts` показывает пустое состояние.
- Блог не реализован: статей нет. На главной после отзывов есть блок «Новости и материалы»
  с нейтральным текстом; его ссылки ведут только на `/courses/` и `/faq/`, отдельных
  маршрутов новостей нет.
- Один тариф-подписка; отдельной покупки курса нет.
- Контент-слой готов к CMS-адаптеру `/api/v1/content/*`, но реальная CMS не подключена.
- Адрес продакшена задаётся `SITE_URL`; если он не передан, canonical, sitemap, robots и OG
  используют `https://aicraft.agency`.

## Документация

- [ARCHITECTURE.md](ARCHITECTURE.md) — стек, SSG, FSD, контент-слой и CMS-контракт, SEO,
  острова, дизайн-система, бюджеты, CI, research-panel, риски.
- [STRUCTURE.md](STRUCTURE.md) — дерево каталогов, маршруты, инвентарь компонентов.
- [MAP.md](MAP.md) — где менять тему, контент, SEO, маршруты и проверки.
- [docs/design/theme.md](docs/design/theme.md) — палитра и контраст, Inter, типографика,
  отступы, радиусы, тени, motion, запреты.
- [docs/design/recipe.md](docs/design/recipe.md) — композиция страниц и отличия от рецепта.
- [docs/design/kit.md](docs/design/kit.md) — кит компонентов по слоям и правила добавления.
- [docs/design/assets.md](docs/design/assets.md) — манифест локальных ассетов.
- [docs/design/mystudy-audit.md](docs/design/mystudy-audit.md) — аудит «эталон → у нас →
  статус → причина отклонения» по страницам и секциям.
- [docs/seo/keywords.md](docs/seo/keywords.md) — research-panel, кластеры, карта маршрутов,
  пробелы.
- [docs/seo/descriptions.md](docs/seo/descriptions.md) — title, description, H1 и источники.
- [docs/seo/briefs/README.md](docs/seo/briefs/README.md) — статус брифов и план повтора.

Исходные спецификации изменений — в
`openspec/changes/front-ai-kursov-na-astro-react-seo-karkas-i-dizain-113/` и
`openspec/changes/polnyi-redizain-fronta-kursov-po-referensam-mystudy-114/`.
