# Манифест ассетов

Все ассеты локальные и лежат в `public/`; хотлинков и внешних CDN нет. Пути в разметке
начинаются с `/assets/...` или `/fonts/...`. Для содержательных изображений `alt` задаётся
в контенте; декоративные иллюстрации и иконки имеют пустой `alt` и/или `aria-hidden`.

Источники: для иллюстраций и иконок точные `object_key` media-assets в репозитории не
зафиксированы — это пробел аудита. Исходные
чёрно-белые иллюстрации (`ai-assistant.svg`, `machine-learning.svg`, `generative-ai.svg`,
`web-app-development.svg`, `ai-automation.svg`, `agentic-ai.svg`, `app-development.svg`,
`web-designing.svg`) удалены в редизайне #114; вместо них используются раскрашенные копии и
сцены `scene-about-*`.

## Бренд

| Файл | Размер | Формат | Где используется |
|---|---|---|---|
| `public/assets/brand/logo-pokodim-480.png` | 480×160 | PNG | Только `Organization.logo` в JSON-LD; в интерфейсе не используется |
| `public/favicon.png` | 120×120 | PNG RGBA | Буква «П» на зелёном `#56755e`; `/favicon.png` |
| `public/apple-touch-icon.png` | 180×180 | PNG RGB | Буква «П» на зелёном `#56755e`; apple-touch-icon |

Логотип в интерфейсе — текстовый компонент `src/shared/ui/logo/Logo.astro` с двумя тонами;
растровые логотипы прежнего бренда удалены. Источник `logo-pokodim-480.png`, `favicon.png`
и `apple-touch-icon.png` в репозитории не зафиксирован.

## Иллюстрации (`public/assets/illustrations/`)

### Используемые (12)

| Файл | viewBox / размер | Байт | Где используется | Происхождение |
|---|---|---:|---|---|
| `hero-robot.svg` | viewBox 285.8 111.7 488.3 838.1 | 10 102 | Hero главной (`HeroSection`) | Раскрашенная и обрезанная копия прежней `ai-assistant.svg` |
| `scene-about-web-designing.svg` | 620×956 | 26 055 | `AboutSection` (коллаж главной, первая плитка) | Собственная сцена проекта вместо прежней `web-designing.svg` |
| `scene-about-app-development.svg` | 620×462 | 23 204 | `AboutSection` (коллаж главной, вторая плитка) | Собственная сцена проекта вместо прежней `app-development.svg` |
| `scene-about-machine-learning.svg` | 620×462 | 38 831 | `AboutSection` (коллаж главной, третья плитка) | Собственная сцена проекта вместо прежней `machine-learning.svg` |
| `color-web-designing.svg` | 1300×1300 | 25 045 | `AboutContent` (`/about/`, изображение блока «О школе») | Раскрашенная копия прежней `web-designing.svg` |
| `color-app-development.svg` | 1024×1024 | 22 424 | `FeaturesSection` (главная), `ContactsContent` (`/contacts/`) | Раскрашенная копия прежней `app-development.svg` |
| `cover-ai-assistant.svg` | 800×450 | 9 959 | Обложка курса `chatgpt-dlya-raboty` | Раскрашенная копия прежней `ai-assistant.svg` |
| `cover-machine-learning.svg` | 800×450 | 38 035 | Обложка курса `neyroseti-s-nulya` | Раскрашенная копия прежней `machine-learning.svg` |
| `cover-generative-ai.svg` | 800×450 | 26 493 | Обложка курса `video-s-ii` | Раскрашенная копия прежней `generative-ai.svg` |
| `cover-web-app-development.svg` | 800×450 | 25 446 | Обложка курса `sayt-s-ii` | Раскрашенная копия прежней `web-app-development.svg` |
| `cover-ai-automation.svg` | 800×450 | 36 626 | Обложка курса `avtomatizatsiya-s-ii` | Раскрашенная копия прежней `ai-automation.svg` |
| `cover-agentic-ai.svg` | 800×450 | 36 569 | Обложка курса `ii-agenty-i-mcp` | Раскрашенная копия прежней `agentic-ai.svg` |

### Не используется (1)

| Файл | viewBox / размер | Байт | Примечание |
|---|---|---:|---|
| `color-machine-learning.svg` | 1300×1300 | 38 051 | Раскрашенная копия прежней `machine-learning.svg`; в разметке не используется (коллаж «О школе» переведён на `scene-about-*`) |

Иллюстрации — локальные SVG-файлы; `alt` для обложек курсов задан в
`src/content/courses.ts`, для декоративных иллюстраций в секциях — пустой `alt` и
`aria-hidden="true"`. Для обложки в `CourseHero` используются `width="1296" height="725"`,
`loading="eager"`, `fetchpriority="high"`; для карточек курса — размеры обложки и
`loading="lazy"`/`decoding="async"`. В коллаже `AboutSection` у `scene-about-*` заданы
`width`/`height` 620×956 и 620×462.

## Портрет руководителя (`public/assets/mentors/`)

| Файл | Размер | Байт | Где используется | Происхождение |
|---|---|---:|---|---|
| `denis-mitrofanov.webp` | 720×960 | 32 386 | `LeadMentorCard`, `LeadMentorProfile` (Денис Митрофанов) | Портрет предоставлен заказчиком 30.12.2026; сделан из его фото с обработкой нейросетью (одежда, фон, поза), кадрирован и пережат |

Путь, размеры и `alt` («Денис Митрофанов, AI-инженер и руководитель ПоКОДим.РФ») заданы в
`src/content/mentors.ts` (`avatar`). Портрет реального руководителя ПоКОДим.РФ; источник
фактов — `w1do-frontend/src/pages/about.astro`.

## Иконки (`public/assets/icons/`)

Иконки направлений используются в `CategoryCard` и в pill-плашках `CtaSection` как
`<img alt="" aria-hidden="true">`; в `SiteHeader`/`MobileMenu` — в выпадающем списке
направлений. Все — 24×24, кроме `globe.svg` (25×24).

| Файл | Где используется | Источник |
|---|---|---|
| `chat.svg` | Направление `chatgpt` | Не зафиксирован |
| `brain.svg` | Направление `start` | Не зафиксирован |
| `magic-ball.svg` | Направление `video` | Не зафиксирован |
| `list-boxes.svg` | Направление `sites` | Не зафиксирован |
| `cpu.svg` | Направление `automation` | Не зафиксирован |
| `user-arrow.svg` | Направление `agents` | Не зафиксирован |
| `user.svg` | Направление `prompts` | Не зафиксирован |
| `calendar.svg` | Не используется | Не зафиксирован |
| `file.svg` | Не используется | Не зафиксирован |
| `globe.svg` | Не используется | Не зафиксирован |
| `settings.svg` | Не используется | Не зафиксирован |
| `star.svg` | Не используется | Не зафиксирован |

В интерфейсе также есть 21 инлайн-иконка в `src/shared/ui/icon/icons.ts`
(`arrow-right`, `arrow-up-right`, `check`, `plus`, `minus`, `chevron-right`,
`chevron-down`, `home`, `clock`, `book`, `play`, `check-circle`, `layers`, `search`, `menu`,
`close`, `user`, `mail`, `send`, `map-pin`, `spark`). Они не являются файлами и рисуются в
`Icon.astro`/`Icon.tsx`.

## Фоны

| Файл / реализация | Размер | Где используется | Источник |
|---|---|---|---|
| `public/assets/backgrounds/counters-waves.webp` | 685×378, 6 384 Б | Фон панели счётчиков на главной (`CountersSection`), декоративный (`alt=""`, `loading="lazy"`) | PromeAI, модель Nano Banana Pro, 30.12.2026; превью сервиса, снизу срезано 4px, пережато в WebP |
| `public/assets/backgrounds/mesh-08.svg` | viewBox 1440×900, 9 277 Б | Не используется | Не зафиксирован |
| CSS-утилита `bg-hero-rays` (`src/styles/global.css`) | — | Hero, AboutSection, PageHero | Цвета темы |
| CSS-утилита `bg-footer-mint` (`src/styles/global.css`) | — | SiteFooter | Цвета темы |
| `bg-band` (`#1f3329`) | — | CtaSection, панель CountersSection | Токен `band` |

## Шрифты

| Файл | Размер | Назначение | Источник |
|---|---:|---|---|
| `public/fonts/inter-cyrillic.woff2` | 18 084 Б | Inter, кириллица, вес 100–900 | Inter Project Authors, SIL Open Font License 1.1; точный источник загрузки не зафиксирован |
| `public/fonts/inter-latin.woff2` | 49 084 Б | Inter, латиница, вес 100–900 | То же |
| `public/fonts/OFL.txt` | 4 377 Б | Текст лицензии SIL Open Font License 1.1 | — |

Подключение — `src/styles/global.css` (`@font-face` с `unicode-range`, `font-display: swap`,
fallback `Inter Fallback`), preload — `src/layouts/BaseLayout.astro`; характеристики —
`docs/design/theme.md`.

## Генерируемые OG-ассеты

`src/pages/og/[slug].png.ts` создаёт при сборке 14 PNG 1200×630 в `dist/og/`:
`home`, `courses`, `pricing`, `faq`, `about`, `mentors`, `contacts`, `notFound` и
`course-<slug>` для 6 курсов. В `public/` их нет. Рендер: SVG из `og-card.ts` → `sharp`,
шрифт `DejaVu Sans, Arial, sans-serif`. Цвета OG-карточки: фон `#f0fbf8`, карточка
`#ffffff` → `#edf7f2`, акценты `#56755e` и `#618169`, текст `#111111`/`#555555`, граница
`#e5e5e5`. OG-карточки не переиспользуются как фотографии/иллюстрации страниц.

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
   `decoding="async"`.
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
   публикации стоит восстановить происхождение из media-assets. Шрифт Inter распространяется
   по SIL OFL (файл `OFL.txt` в `public/fonts/`).

## Пробел аудита

В репозитории нет манифеста media-assets с `object_key` для иллюстраций, иконок и фонов.
Часть исходных файлов совпадает по имени и содержанию с `w1do-frontend`, но отличается по
размеру, поэтому подтвердить происхождение можно только по истории загрузок media-assets
или `w1do-frontend`. Это не влияет на работу сайта (все файлы локальные), но затрудняет
обновление и проверку прав.
