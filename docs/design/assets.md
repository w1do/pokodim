# Манифест ассетов

Все ассеты локальные и лежат в `public/`; хотлинков и внешних CDN нет. Пути в разметке
начинаются с `/assets/...` или `/fonts/...`. Для содержательных изображений `alt` задаётся
в контенте; декоративные иллюстрации и иконки имеют пустой `alt` и/или `aria-hidden`.

Новые медиа в редизайне #116 не добавлялись: MCP media-assets не подключён, поэтому
использованы только существующие локальные файлы. Точные `object_key` media-assets для
иллюстраций и иконок в репозитории не зафиксированы (это пробел аудита; выдумывать ключи
нельзя). Исходные чёрно-белые иллюстрации (`ai-assistant.svg`, `machine-learning.svg`,
`generative-ai.svg`, `web-app-development.svg`, `ai-automation.svg`, `agentic-ai.svg`,
`app-development.svg`, `web-designing.svg`) удалены ещё в редизайне #114; вместо них
используются раскрашенные копии `cover-*`, `color-*` и сцены `scene-about-*`.

## Бренд

| Файл | Размер | Формат | Где используется |
|---|---|---|---|
| `public/assets/brand/logo-pokodim-480.png` | 480×160 | PNG | Только `Organization.logo` в JSON-LD; в интерфейсе не используется |
| `public/favicon.png` | 120×120 | PNG RGBA | Буква «П» на зелёном `#56755e`; `/favicon.png` |
| `public/apple-touch-icon.png` | 180×180 | PNG RGB | Буква «П» на зелёном `#56755e`; apple-touch-icon |

Логотип в интерфейсе — текстовый компонент `src/shared/ui/logo/Logo.astro` (Unbounded 800,
слово «КОД» — `primary`), растровых логотипов в шапке и футере нет. Favicon,
apple-touch-icon и `logo-pokodim-480.png` остались в старом зелёном `#56755e`, тогда как
тема — фиолетовая (`primary #6754e9`): без новых бренд-ассетов из media-assets или решения
владельца растр не перекрашивался. Это зафиксированное расхождение, а не пропуск.
Источник этих трёх файлов в репозитории не зафиксирован.

## Иллюстрации (`public/assets/illustrations/`)

### Используемые (12 из 13)

| Файл | viewBox / размер | Байт | Где используется | Происхождение |
|---|---|---:|---|---|
| `color-web-designing.svg` | 1300×1300 | 25 045 | `PageHero` `/about/` (figure); `AboutSection` на главной (карточка 1, обрезка квадрата в 4:3); секция «Виды нейросетей» курса `neyroseti-s-nulya` | Раскрашенная копия прежней `web-designing.svg` |
| `color-app-development.svg` | 1024×1024 | 22 424 | Шаг 3 «Оформите подписку» на главной (`hub.ts#steps`) | Раскрашенная копия прежней `app-development.svg` |
| `cover-ai-assistant.svg` | 800×450 | 9 959 | Обложка курса `chatgpt-dlya-raboty`; marquee hero; карточка курса в «Чему учим» `/about/` и «Что его подход меняет в курсах» `/mentors/` | Раскрашенная копия прежней `ai-assistant.svg` |
| `cover-machine-learning.svg` | 800×450 | 38 035 | Обложка курса `neyroseti-s-nulya`; marquee hero; карточки `/about/` и `/mentors/` | Раскрашенная копия прежней `machine-learning.svg` |
| `cover-generative-ai.svg` | 800×450 | 26 493 | Обложка курса `video-s-ii`; marquee hero; шаг 2 главной; карточки `/about/` и `/mentors/` | Раскрашенная копия прежней `generative-ai.svg` |
| `cover-web-app-development.svg` | 800×450 | 25 446 | Обложка курса `sayt-s-ii`; marquee hero; шаг 4 главной; карточки `/about/` и `/mentors/` | Раскрашенная копия прежней `web-app-development.svg` |
| `cover-ai-automation.svg` | 800×450 | 36 626 | Обложка курса `avtomatizatsiya-s-ii`; marquee hero; карточки `/about/` и `/mentors/` | Раскрашенная копия прежней `ai-automation.svg` |
| `cover-agentic-ai.svg` | 800×450 | 36 569 | Обложка курса `ii-agenty-i-mcp`; marquee hero; шаг 1 главной; карточки `/about/` и `/mentors/` | Раскрашенная копия прежней `agentic-ai.svg` |
| `scene-about-machine-learning.svg` | 620×462 | 38 831 | `AboutSection` на главной (карточка 3); секция «Кому подойдёт курс и что можно автоматизировать с помощью ИИ» курса `avtomatizatsiya-s-ii` | Собственная сцена проекта вместо прежней `machine-learning.svg` |
| `scene-about-app-development.svg` | 620×462 | 23 204 | `AboutSection` на главной (карточка 2); секции курсов `chatgpt-dlya-raboty` (урок изнутри), `neyroseti-s-nulya` («Чему научитесь»), `video-s-ii` («Что нужно для занятий»), `ii-agenty-i-mcp` (урок о MCP); «Сколько стоит обучение» в каталоге; «Один урок изнутри» на `/about/` | Собственная сцена проекта вместо прежней `app-development.svg` |
| `color-machine-learning.svg` | 1300×1300 | 38 051 | `FeaturesSection` на главной («Что важно знать до старта»); «Как выбрать курс по ИИ» в каталоге; секции курсов `video-s-ii` («Один кадр из раскадровки»), `sayt-s-ii` («На уроке про тексты»), `ii-agenty-i-mcp` («Что такое MCP простыми словами»); «Почему мы начинаем с рабочих задач» на `/about/` | Раскрашенная копия прежней `machine-learning.svg` |
| `hero-robot.svg` | viewBox 285.8 111.7 488.3 838.1 | 10 102 | `FaqSection` на главной и на `/faq/` (левая колонка, stage-панель, только ≥1024) | Иллюстрация прежнего hero #114 |

### Не используется (1)

| Файл | viewBox / размер | Байт | Примечание |
|---|---|---:|---|
| `scene-about-web-designing.svg` | 620×956 | 26 055 | Есть только в `AboutContent`, который текущими страницами не используется; в собранном HTML не встречается |

Иллюстрации — локальные SVG-файлы; `alt` для обложек курсов задан в
`src/content/courses.ts`, для декоративных иллюстраций в секциях — пустой `alt`.
В `CourseHero` обложка выводится `width`/`height` из контента (800×450),
`loading="eager"`, `fetchpriority="high"`; на карточках курса — `loading="lazy"`/`decoding="async"`
(первая карточка каталога — `priority`: eager/high). В `PageHero` `/about/` у
`color-web-designing.svg` заданы `width="1300" height="1300"`. В контентных секциях
иллюстрации выводятся через `ContentText`/`ContentCards`/`AboutSection`/`StepItem`:
`scene-*`, `cover-*` и `/assets/mentors/` — во всю ширину (`isFullBleedIllustration`),
остальные — с обрезкой по `getIllustrationBounds` из `src/shared/lib/illustrations.ts`
(там же лежат bounds для 13 иллюстраций). В `FaqSection` иллюстрация `hero-robot.svg`
выводится в stage-панели (aspect 1,72, ширина 41%, по центру, `alt=""`).

## Портрет руководителя (`public/assets/mentors/`)

| Файл | Размер | Байт | Где используется | Происхождение |
|---|---|---|---:|---|
| `denis-mitrofanov.webp` | 720×960 | 32 386 | `LeadMentorCard` (главная, `/about/` — медиа-слот, курс), `LeadMentorProfile` (`/mentors/`, виджет сейчас не используется), секция `text` на `/mentors/` (медиа через `ContentText`) — Денис Митрофанов | Портрет предоставлен заказчиком 30.12.2026; сделан из его фото с обработкой нейросетью (одежда, фон, поза), кадрирован и пережат |

Путь, размеры и `alt` («Денис Митрофанов, AI-инженер и руководитель ПоКОДим.РФ») заданы в
`src/content/mentors.ts` (`avatar`). Портрет реального руководителя ПоКОДим.РФ; источник
фактов — `w1do-frontend/src/pages/about.astro`.

## Иконки (`public/assets/icons/`)

Иконки направлений используются в `CategoryCard` (60px круг), в pill-плашках `CtaSection`
(24px) и в `CoursePage` (чип категории) как `<img alt="" aria-hidden="true">`. С
доработками 2026-12-30 иконки также стоят в карточках контентных секций
(`ContentCards`, `ContentTextGroup`). Все — 24×24, кроме `globe.svg` (25×24). Файлами
подключены 10 из 12.

| Файл | Где используется | Источник |
|---|---|---|
| `chat.svg` | Направление `chatgpt`; карточка «Общие вопросы» на `/contacts/`; `ReviewCard` и пустое состояние отзывов | Не зафиксирован |
| `brain.svg` | Направление `start` | Не зафиксирован |
| `magic-ball.svg` | Направление `video`; карточки на `/pricing/` («Практика на своей задаче», «Как попробовать без подписки») и `/contacts/` (Telegram) | Не зафиксирован |
| `list-boxes.svg` | Направление `sites`; карточки на `/pricing/` («Что разбираем в курсах»), `/contacts/` («Почта для реквизитов»); `NewsSection` | Не зафиксирован |
| `cpu.svg` | Направление `automation` | Не зафиксирован |
| `user-arrow.svg` | Направление `agents`; карточки «Руководителю» (ChatGPT) и «Партнёрство» (`/contacts/`); блок «Сопровождение» на `/pricing/`; `LeadMentorProfile` | Не зафиксирован |
| `user.svg` | Направление `prompts`; карточка «Исполнитель» на `/contacts/`; fallback руководителя в `TeachersSection` | Не зафиксирован |
| `calendar.svg` | Карточка «Короткие уроки» на `/pricing/` | Не зафиксирован |
| `file.svg` | Карточка «Юристу» (ChatGPT); «Коммерческие предложения» на `/contacts/` | Не зафиксирован |
| `globe.svg` | Карточка «Адрес» на `/contacts/` | Не зафиксирован |
| `settings.svg` | Не используется | Не зафиксирован |
| `star.svg` | Не используется | Не зафиксирован |

В интерфейсе также есть 21 инлайн-иконка в `src/shared/ui/icon/icons.ts`
(`arrow-right`, `arrow-up-right`, `check`, `plus`, `minus`, `chevron-right`, `chevron-down`,
`home`, `clock`, `book`, `play`, `check-circle`, `layers`, `search`, `menu`, `close`, `user`,
`mail`, `send`, `map-pin`, `spark`). Они не являются файлами и рисуются в
`Icon.astro`/`Icon.tsx`; Phosphor и иконочные пакеты не подключены, новых ручных SVG вне
этого набора не добавлено.

## Фоны

| Файл / реализация | Размер | Где используется | Источник |
|---|---|---|---|
| `public/assets/backgrounds/counters-waves.webp` | 685×378, 6 384 Б | Лежит в проекте, но не используется: с ink-панели счётчиков убран в #116, заменён CSS-подсветками `.custom-ink` | PromeAI, модель Nano Banana Pro, 30.12.2026; превью сервиса, снизу срезано 4px, пережато в WebP |
| `public/assets/backgrounds/mesh-08.svg` | viewBox 1440×900, 9 277 Б | Не используется | Не зафиксирован |
| `.custom-glow` (`src/styles/global.css`) | — | `HeroSection`, `AboutSection` (сцена), `PageHero`, `ContactsContent` (stage-панель) | Цвета темы (`tertiary`/`quaternary`) |
| `.custom-ink` | — | `CountersSection`, тёмная `PlanCard` (`variant="ink"`) | `ink` + radial `primary` 46% и `quaternary` 12% |
| `.custom-stage` / `.custom-hot` | — | Сцены и жёлтая CTA-панель | `stage` / `accent` |

Растрового фона в разметке нет; `counters-waves.webp` остаётся файлом до решения
владельца о его судьбе (не удалён).

## Шрифты

| Файл | Размер | Назначение | Источник |
|---|---:|---|---|
| `public/fonts/unbounded-cyrillic-latin.woff2` | 42 460 Б | Unbounded, кириллица+латиница, вес 400–800, заголовки и акцентные числа | Unbounded, SIL Open Font License 1.1; точный источник загрузки в репозитории не зафиксирован |
| `public/fonts/inter-cyrillic-latin.woff2` | 25 464 Б | Inter, кириллица+латиница, вес 400–700, текст и контролы | Inter Project Authors, SIL Open Font License 1.1; точный источник загрузки не зафиксирован |
| `public/fonts/OFL-Unbounded.txt` | 4 392 Б | Текст лицензии SIL Open Font License 1.1 (Unbounded) | — |
| `public/fonts/OFL-Inter.txt` | 4 377 Б | Текст лицензии SIL Open Font License 1.1 (Inter) | — |

Старые файлы `inter-cyrillic.woff2`, `inter-latin.woff2` и общий `OFL.txt` из
`public/fonts/` удалены (остались в истории git). Подключение — `src/styles/global.css`
(два `@font-face` с `swap`, общим `unicode-range` и fallback `Unbounded Fallback`/`Inter
Fallback`), preload обоих — `src/layouts/BaseLayout.astro`; характеристики — в
[theme.md](theme.md). В `dist/fonts` ровно два woff2 (`LIMIT_WOFF2 = 2` не менялся).

## Генерируемые OG-ассеты

`src/pages/og/[slug].png.ts` создаёт при сборке 14 PNG 1200×630 в `dist/og/`: `home`,
`courses`, `pricing`, `faq`, `about`, `mentors`, `contacts`, `notFound` и
`course-<slug>` для 6 курсов. В `public/` их нет. Рендер: SVG из `og-card.ts` → `sharp`,
шрифт `DejaVu Sans, Arial, sans-serif` (не Unbounded и не Inter). Цвета OG-карточки:
фон `#f7f5ff`, сцена `#e7e3ff`, текст `#16132b`, вторичный текст `#56516e`, акценты
`#6754e9` и `#ffbd14`, карточка `#ffffff`, граница `#e2ddf5`. OG-карточки не
переиспользуются как фотографии/иллюстрации страниц.

## Правила

1. Новый файл — только в `public/assets/<раздел>/` или `public/fonts/`; ссылка в коде —
   абсолютный путь от корня (`/assets/...`, `/fonts/...`), без внешних URL.
2. Не хотлинкать изображения, шрифты и иконки с чужих доменов; не подключать CDN.
3. Для содержательного изображения задавать `alt` в контенте; для декоративного — пустой
   `alt` и/или `aria-hidden`. Сейчас обложки курсов и портрет руководителя —
   содержательные, остальные иллюстрации и иконки направлений декоративные.
4. Указывать `width`/`height` (или `viewBox` для SVG) и не растягивать изображение сверх
   исходного размера; для обложки в `CourseHero` — `loading="eager"` и
   `fetchpriority="high"`, на карточках курса (`CourseCard`) — `loading="lazy"` и
   `decoding="async"` (кроме первой карточки каталога).
5. SVG допускаются как оригинальная графика, раскрашенные копии собственных SVG и сцены
   `scene-about-*`; растровые фото людей и стоковые изображения не используются. Исключение —
   портрет реального руководителя ПоКОДим.РФ (`public/assets/mentors/denis-mitrofanov.webp`),
   предоставленный заказчиком. Для новых растровых изображений нужна оптимизация
   (WebP/AVIF, `srcset`, `sizes`); сейчас контентные растровые изображения — портрет
   руководителя, логотип для JSON-LD и favicon.
6. Каждый новый или удалённый файл отражается в этой таблице; источник указывается как
   `media-assets` object key, как путь в `w1do-frontend` или как «раскрашенная копия /
   сцена на основе `<файл>`». Если ключ неизвестен — так и пишется, без выдумывания.
7. Лицензии и права: бренд-файлы относятся к бренду ПоКОДим.РФ; для иллюстраций и иконок при
   публикации стоит восстановить происхождение из media-assets. Шрифты Unbounded и Inter
   распространяются по SIL OFL (`OFL-Unbounded.txt` и `OFL-Inter.txt` в `public/fonts/`).

## Пробел аудита

MCP media-assets в этой сессии не подключён: новых изображений, иконок, фото и фонов не
добавлялось, `object_key` не выдумывались. В репозитории нет манифеста media-assets с
`object_key` для иллюстраций, иконок и фонов; часть исходных файлов совпадает по имени и
содержанию с `w1do-frontend`, но отличается по размеру, поэтому подтвердить происхождение
можно только по истории загрузок media-assets или `w1do-frontend`. Это не влияет на работу
сайта (все файлы локальные), но затрудняет обновление и проверку прав.
