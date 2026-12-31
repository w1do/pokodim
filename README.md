# ПоКОДим.РФ — сайт курсов по ИИ и нейросетям

Статический SEO-ориентированный сайт курсов ПоКОДим.РФ: обучение работе с ИИ, нейросетями,
созданию проектов средствами ИИ. Семь направлений, шесть курсов, 24 урока, два тарифа
(«Подписка» — 1 199 ₽ в месяц и «Подписка с сопровождением» — 4 999 ₽ в месяц) и
бесплатный первый урок каждого курса. Сайт собран как фронтенд без бэкенда и личного
кабинета: контент лежит в типизированном слое, а кнопки ведут на каталог, тарифы, почту и
Telegram.

Бренд — ПоКОДим.РФ, домен — покодим.рф. Тарифы заданы владельцем: «Подписка» — 1 199 ₽ в
месяц, «Подписка с сопровождением» — 4 999 ₽ в месяц; в карточке второго тарифа три пункта:
«Всё, что входит в подписку», «Сопровождение по ходу обучения», «Помощь с уроками и
практикой на вашей задаче»; это общая формулировка, отдельного описания формата от
владельца нет, подключается через `/contacts/`. Курсы, Telegram и реквизиты перенесены из существующего
контента `w1do-frontend` (пути указаны в `sourceRef` в `src/content/*`) и ждут
подтверждения владельца; тексты и ключи — оттуда же. Почтовые ящики на новом домене не
проверены. `SITE_URL` по умолчанию — `https://xn--d1aiekgbe.xn--p1ai` (punycode домена
покодим.рф).

Вёрстка — редизайн в стиле Framo (`framo-light`): лавандовый фон `#f7f5ff`, белые карточки,
`primary #6754e9`, `stage #e7e3ff`, жёлтый `accent #ffbd14`, тёмный `ink #16132b`;
Unbounded в заголовках и Inter в тексте (2 объединённых woff2), контейнер 1280 (контент
1200), карточки 30px, сцены 42px. Одна шапка 48+76 на всех страницах с выпадающим меню
«Курсы»; каталог с pill-фильтрами над сеткой 3/2/1; страница курса с обложкой 16:7,
липкой карточкой деталей и якорными pill-табами; `/about/` без отзывов и новостей, но с
CTA-панелью; `/contacts/` без формы — с почтой и Telegram. Тексты 13 страниц и секции
внутренних страниц переписаны под SEO: секции описаны в `src/content/*` (`sections`) и
рендерятся виджетом `src/widgets/content-sections/` (`text`, `cards`, `steps`, `compare`,
`faq`); на главной иллюстрации стоят в четырёх секциях (о школе, шаги, преимущества, FAQ).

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
| `SITE_URL` | Производственный домен для `site` в Astro, canonical, OG/Twitter, `sitemap.xml` и `robots.txt`. По умолчанию `https://xn--d1aiekgbe.xn--p1ai`. Значение должно совпадать с фактическим доменом публикации. |
| `CONTENT_SOURCE` | Источник контента: `local` (по умолчанию) или `cms`. Другие значения приводят к ошибке. |
| `CMS_API_URL` | Базовый URL CMS-адаптера для `CONTENT_SOURCE=cms`. Обязателен в этом режиме; к адресу добавляется `/api/v1/content/*`. |
| `CMS_API_TOKEN` | Необязательный Bearer-токен для CMS. Хранится только в окружении и не коммитится. |

Секретов в репозитории нет. При `CONTENT_SOURCE=local` сетевые запросы к CMS не выполняются.

## Как править контент

Контент лежит в `src/content/`, типы и схемы — в `src/shared/api/content/`.

| Файл | Что содержит |
|---|---|
| `src/content/site.ts` | Бренд, навигация, подписи шапки (`promo`), футер (`footerNav`, `footerSections`), контакты, реквизиты и словарь UI-текстов `uiCopy`. |
| `src/content/pages.ts` | Тексты и SEO восьми страниц, включая 404; секции главной (`about`, `counters`, `teachers`, `features`, `steps`, `pricing`, `faq`, `testimonials`, `news`, `cta`) и `sections` внутренних страниц (`/courses/`, `/pricing/`, `/faq/` — через `faq.ts`, `/about/`, `/mentors/`, `/contacts/`). |
| `src/content/hub.ts` | Заголовки, вводный текст, шаги с иллюстрациями, FAQ и ключи главной/каталога. |
| `src/content/categories.ts` | Семь направлений: названия, описания, SEO, FAQ, ключи, иконки. |
| `src/content/courses.ts` | Шесть курсов: программы уроков, длительности, обложки, секции (`sections`), SEO, FAQ, ключи. |
| `src/content/pricing.ts` | Два тарифа: `courses` — «Подписка», 1 199 ₽/мес; `courses-support` — «Подписка с сопровождением», 4 999 ₽/мес, подключается через `/contacts/`. В карточке второго тарифа три пункта: «Всё, что входит в подписку», «Сопровождение по ходу обучения», «Помощь с уроками и практикой на вашей задаче»; отдельного описания формата от владельца нет. |
| `src/content/faq.ts` | `faq` — 20 вопросов для `/faq/` (5 групп по `group`); `homeFaq` — 4 вопроса главной; `generalFaq` — 6 общих, в текущих страницах не выводится. |
| `src/content/mentors.ts` | Руководитель и основатель ПоКОДим.РФ Денис Митрофанов: одна запись, `verified`. |
| `src/content/reviews.ts` | Отзывы: сейчас 6 черновых примеров (`verification: 'draft'`) с видимой меткой «Пример отзыва». |
| `src/content/articles.ts` | Статьи: пустой массив, подтверждённых данных нет. |

В `UiCopy` 97 полей; `site.ts` задаёт словарь целиком, а девять подписей (`allPlans`,
`marqueePause`, `askQuestion`, `menuLabel`, `mentorRoleTitle`, `mentorApplicationsTitle`,
`mentorExperienceTitle`, `mentorCoursesTitle`, `mentorMoreLabel`) берутся из
`src/shared/api/content/ui-copy-defaults.ts` — те же значения по умолчанию схема
подставляет для старого ответа CMS, где этих полей ещё нет. Поля `categoriesLabel`,
`reviewPrevLabel`, `reviewNextLabel`, `openMenu`, `closeMenu` из `UiCopy` удалены.

Порядок правки:

1. Измените запись в `src/content/*` (для нового курса — добавьте программу, SEO, FAQ,
   обложку и `sourceRef`; см. [MAP.md](MAP.md)).
2. Запустите `npm run typecheck` и `npm run build`. Слой контента проверяется схемами zod:
   обязательные поля, slug, даты, уникальность id/slug/вопросов, ссылки на категории и
   руководителя (`mentorIds`), число уроков и сумма длительностей. Ошибка останавливает сборку с указанием
   записи и поля.
3. Если менялись title, description, H1 или ссылки — обновите
   [docs/seo/descriptions.md](docs/seo/descriptions.md) и прогоните `npm run seo:check`.
4. Для записей со статусом `verified` обязателен `sourceRef` — путь к источнику факта.

### Секции контента

Текстовые блоки страниц и курсов лежат в массиве `sections` (`src/content/pages.ts`,
`src/content/courses.ts`) и рендерятся виджетом `src/widgets/content-sections/`.
Вид секции задаёт `kind`:

- `text` — `title`, опциональные `lead`, `eyebrow`, `image`, `cta`, `icon`, `group`,
  `paragraphs[]` (`heading?`, `html`); соседние `text` с одинаковым `group` собираются в
  сетку карточек (`ContentTextGroup`, H2 по секции);
- `cards` — `items[]` (`title`, `text`, `href?`, `icon?`, `image?`), 3–6 карточек, `note?`;
- `steps` — `items[]` (`title`, `text`, `image?`), нумерованные шаги;
- `compare` — `columns[]` (от 2), `rows[]` (`label`, `values[]`), `note?`; на ≤640 таблица
  перестраивается в блоки;
- `faq` — `items[]` (`question`, `answer`, опциональные `id`, `category`, `group`).

Фон блоков чередуется автоматически (`ContentSections`: `before`/`after`), картинки в
`text` — в колонке 5 из 12 со сменой стороны. Иллюстрации — только локальные файлы из
`public/assets/`; обрезка SVG — `src/shared/lib/illustrations.ts`. Почта в текстах
становится `mailto:` и короткие дефисные слова защищаются от переноса функцией
`formatContentHtml` (`protectHyphenatedWords(linkifyEmails(html))`,
`src/shared/lib/typography.ts`; `linkifyEmails` — `src/shared/lib/email.ts`). Цены в
контенте нормализуются адаптерами (`normalizeContentTypography`), HTML-ответы
дополнительно проходят `protectHyphenatedWords` в `src/middleware.ts`.

### Как добавить настоящий отзыв

На главной отзывы выводит `TestimonialsSection` карточками `ReviewCard`
(`src/entities/review-card/ReviewCard.astro`). Запись в `src/content/reviews.ts` меняется
на `verification: 'verified'` и заполняется полями `author`, `text`, `courseSlug`,
`sourceUrl`, `sourceRef`; видимая метка «Пример отзыва» после этого не выводится. Примеры
без этих полей остаются черновиками с меткой, имена, фото, звёзды и числа у них не
показываются. `Review` и `AggregateRating` в JSON-LD не выводятся. Если список пуст,
секция показывает нейтральный блок; блок отзывов на страницах курсов не меняется.

Контент-слой устроен так, что страницы и компоненты не зависят от источника: локальный
адаптер можно заменить HTTP-адаптером `/api/v1/content/*` через `CONTENT_SOURCE=cms` и
`CMS_API_URL`, не переписывая страницы.

## Маршруты

| Маршрут | Назначение |
|---|---|
| `/` | Главная: hero со сценой-лентой из обложек, направления, курсы, о школе (3 пункта с иллюстрациями), счётчики (4 значения), руководитель, шаги (с иллюстрациями), преимущества (с иллюстрацией), тарифы, отзывы, FAQ (4 вопроса, с иллюстрацией), новости, жёлтая CTA-панель. |
| `/courses/` | Каталог с pill-фильтрами и поиском над сеткой карточек 3/2/1; ниже — сравнение шести курсов, тексты «Как выбрать», «Как проходит обучение», «Сколько стоит обучение» и FAQ из 3 вопросов. |
| `/courses/chatgpt-dlya-raboty/` | Курс «ChatGPT в ежедневной работе». |
| `/courses/neyroseti-s-nulya/` | Курс «Нейросети с нуля». |
| `/courses/video-s-ii/` | Курс «Видео с ИИ: от сценария до монтажа». |
| `/courses/sayt-s-ii/` | Курс «Сайт с ИИ: структура и вёрстка». |
| `/courses/avtomatizatsiya-s-ii/` | Курс «Автоматизация с ИИ без лишних сценариев». |
| `/courses/ii-agenty-i-mcp/` | Курс «ИИ-агенты и MCP». |
| `/pricing/` | Две карточки тарифов: «Подписка» 1 199 ₽/мес и «Подписка с сопровождением» 4 999 ₽/мес; ниже — сравнение тарифов, что входит в подписку, карточки о сопровождении и первом уроке, FAQ из 3 вопросов и финальный CTA; JSON-LD `Service` с `Offer` на каждый тариф и `FAQPage`; пункт меню и футера — «Тарифы». |
| `/faq/` | 20 вопросов и ответов, сгруппированных по 5 темам (`group`), с навигацией по группам; на `/faq/` и главной работает `name="faq"`. |
| `/about/` | О школе: счётчики (5 значений), секции о подходе, уроке изнутри, шести курсах, ограничениях, руководителе и стоимости, FAQ из 3 вопросов, жёлтая CTA-панель. |
| `/mentors/` | Профиль руководителя и основателя ПоКОДим.РФ Дениса Митрофанова: роль в ИИ, подход к задаче, курсы, ссылки и CTA. |
| `/contacts/` | Почта, Telegram, адрес и реквизиты; формы нет; ниже — ссылки на FAQ, каталог, тарифы и руководителя и CTA. |
| `/404/` | Страница не найдена, `noindex`. |

## Ограничения фронтенда

- Нет бэкенда, авторизации, личного кабинета, оплаты, LMS и видеоплеера. Отдельных страниц
  уроков нет: «первый урок бесплатно» и тарифы — факты контента, а кнопки ведут в
  каталог, на тарифы, на почту или в Telegram.
- Из преподавателей в контенте один руководитель — Денис Митрофанов (`verified`,
  `sourceRef` — `w1do-frontend/src/pages/about.astro`); его профиль выводится на главной,
  `/mentors/`, страницах курсов и `/about/`. Подтверждённых отзывов и статей нет: в
  `reviews.ts` шесть черновых примеров с видимой меткой «Пример отзыва» (без имён, фото,
  звёзд и чисел), на страницах курсов блок отзывов нейтральный, статьи — пустой массив.
  Рейтинги, `aggregateRating` и `review` в JSON-LD не выводятся.
- На главной есть секции тарифов и FAQ: `PricingSection` с двумя карточками и `FaqSection`
  с четырьмя вопросами `homeFaq` (первый открыт нативный `details`); меню «Курсы»
  в шапке — выпадающее на `details`, без мега-меню. FAQ курса выводится внутри таба
  «О курсе».
- На `/about/` нет отзывов и новостей; есть секции контента, блок руководителя с карточкой
  Дениса Митрофанова и жёлтая CTA-панель с направлениями. На `/contacts/` нет формы —
  только почта (`mailto:`) и Telegram.
- Направление «Промпт-инжиниринг» открыто текстом, но курса в нём пока нет: фильтр каталога
  по `prompts` показывает пустое состояние.
- Блог не реализован: статей нет. На главной после FAQ есть блок «Новости и материалы»
  с нейтральным текстом; его ссылки ведут только на `/courses/` и `/faq/`, отдельных
  маршрутов новостей нет.
- Два тарифа-подписки (1 199 и 4 999 ₽/мес); отдельной покупки курса нет. На карточках
  курсов, странице курса и `/about/` показывается цена базовой подписки — 1 199 ₽/мес.
- Контент-слой готов к CMS-адаптеру `/api/v1/content/*`, но реальная CMS не подключена.
- Адрес продакшена задаётся `SITE_URL`; если он не передан, canonical, sitemap, robots и OG
  используют `https://xn--d1aiekgbe.xn--p1ai`.

## Документация

- [ARCHITECTURE.md](ARCHITECTURE.md) — стек, SSG, FSD, контент-слой и CMS-контракт, SEO,
  острова, дизайн-система, бюджеты, CI, research-panel, риски.
- [STRUCTURE.md](STRUCTURE.md) — дерево каталогов, маршруты, инвентарь компонентов.
- [MAP.md](MAP.md) — где менять тему, контент, SEO, маршруты и проверки.
- [docs/design/theme.md](docs/design/theme.md) — палитра Framo и контраст, Unbounded + Inter,
  типографика, отступы, радиусы, тени, motion, запреты.
- [docs/design/recipe.md](docs/design/recipe.md) — композиция страниц и отличия от рецепта.
- [docs/design/kit.md](docs/design/kit.md) — кит компонентов по слоям и правила добавления.
- [docs/design/assets.md](docs/design/assets.md) — манифест локальных ассетов.
- [docs/design/framo-audit.md](docs/design/framo-audit.md) — таблица «маршрут → секция →
  приём Framo → реализация» и осознанные отклонения #116.
- [docs/design/mystudy-audit.md](docs/design/mystudy-audit.md) — история #114: аудит по
  эталонам MyStudy (заменён редизайном в стиле Framo).
- [docs/seo/keywords.md](docs/seo/keywords.md) — research-panel, кластеры, карта маршрутов,
  пробелы.
- [docs/seo/descriptions.md](docs/seo/descriptions.md) — title, description, H1 и источники.
- [docs/seo/landing-keymap.md](docs/seo/landing-keymap.md) — карта «ключ → страница →
  секция» без пересечений между страницами.
- [docs/seo/briefs/README.md](docs/seo/briefs/README.md) — статус брифов и план повтора.

Исходные спецификации изменений — в
`openspec/changes/front-ai-kursov-na-astro-react-seo-karkas-i-dizain-113/` и
`openspec/changes/polnyi-redizain-fronta-kursov-po-referensam-mystudy-114/`; действующее
визуальное изменение — `openspec/changes/redizain-fronta-v-stile-framo-116/`.
