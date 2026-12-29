# Манифест ассетов

Все ассеты локальные и лежат в `public/`; хотлинков и внешних CDN нет. Пути в разметке
начинаются с `/assets/...` или `/fonts/...`. Для содержательных изображений `alt` задаётся
в контенте; декоративные иллюстрации и иконки имеют пустой `alt`/`aria-hidden`.

Источники: бренд-файлы побайтово совпадают с файлами `w1do-frontend`; для иллюстраций и
иконок точные `object_key` media-assets в репозитории не зафиксированы — это пробел аудита.
Там, где есть совпадение по имени и содержанию с `w1do-frontend/public/images/...`, оно
указано как вероятный исходник, а не как подтверждённый `object_key`.

## Бренд

| Файл | Размер | Формат | Источник | Назначение |
|---|---|---|---|---|
| `public/assets/brand/logo-aicraft-480.png` | 480×160, 34 788 Б | PNG RGBA | Побайтово совпадает с `w1do-frontend/public/images/logo-aicraft-480.png` | Логотип в шапке и футере (`h-9 w-auto`), логотип в JSON-LD `Organization` |
| `public/assets/brand/logo-aicraft.png` | 2172×724, 405 344 Б | PNG RGBA | Побайтово совпадает с `w1do-frontend/public/images/logo-aicraft.png` | Не используется; полноразмерный оригинал |
| `public/favicon.png` | 120×120, 2 728 Б | PNG RGB | Не зафиксирован; совпадает по размеру с apple-touch-icon | Favicon (`/favicon.png`) |
| `public/apple-touch-icon.png` | 120×120, 2 728 Б | PNG RGB | Не зафиксирован | Apple touch icon |

## Иллюстрации (`public/assets/illustrations/`)

| Файл | viewBox / размер | Байт | Где используется | Источник |
|---|---|---:|---|---|
| `ai-assistant.svg` | 1024×1024 | 20 804 | Hero главной, обложка курса `chatgpt-dlya-raboty` | Вероятно `w1do-frontend/public/images/assistant-robot.svg` (20 758 Б); побайтово не совпадает |
| `machine-learning.svg` | 1300×1300 | 109 250 | Обложка `neyroseti-s-nulya` | Вероятно `w1do-frontend/public/images/blog/machine-learning.svg` (110 812 Б) |
| `generative-ai.svg` | 1300×1300 | 68 534 | Обложка `video-s-ii` | Вероятно `w1do-frontend/public/images/blog/generative-ai.svg` (69 587 Б) |
| `web-app-development.svg` | 1300×1300 | 90 700 | Обложка `sayt-s-ii` | Вероятно `w1do-frontend/public/images/blog/web-and-app-development.svg` (91 977 Б) |
| `ai-automation.svg` | 1300×1300 | 136 171 | Обложка `avtomatizatsiya-s-ii` | Вероятно `w1do-frontend/public/images/blog/ai-and-automation.svg` (138 139 Б) |
| `agentic-ai.svg` | 1300×1300 | 112 943 | Обложка `ii-agenty-i-mcp` | Вероятно `w1do-frontend/public/images/blog/agentic-ai.svg` (114 463 Б) |
| `app-development.svg` | 1024×1024 | 75 396 | Не используется | Не зафиксирован |
| `web-designing.svg` | 1300×1300 | 84 947 | Не используется | Вероятно `w1do-frontend/public/images/blog/web-designing.svg` (86 192 Б) |

Иллюстрации — исходные SVG-файлы без растеризации; `alt` для обложек курсов задан в
`src/content/courses.ts`, для hero — пустой `alt` и `aria-hidden` (декоративная).

## Иконки (`public/assets/icons/`)

Иконки направлений используются в `CategoryCard` как `<img width="48" height="48" alt="">`
(декоративные). Все — 24×24, кроме `globe.svg` (25×24).

| Файл | viewBox | Где используется | Источник |
|---|---|---|---|
| `chat.svg` | 0 0 24 24 | Направление `chatgpt` | Не зафиксирован |
| `brain.svg` | 0 0 24 24 | Направление `start` | Не зафиксирован |
| `magic-ball.svg` | 0 0 24 24 | Направление `video` | Не зафиксирован |
| `list-boxes.svg` | 0 0 24 24 | Направление `sites` | Не зафиксирован |
| `cpu.svg` | 0 0 24 24 | Направление `automation` | Не зафиксирован |
| `user-arrow.svg` | 0 0 24 24 | Направление `agents` | Не зафиксирован |
| `user.svg` | 0 0 24 24 | Направление `prompts` | Не зафиксирован |
| `calendar.svg` | 0 0 24 24 | Не используется | Не зафиксирован |
| `file.svg` | 0 0 24 24 | Не используется | Не зафиксирован |
| `globe.svg` | 0 0 25 24 | Не используется | Не зафиксирован |
| `settings.svg` | 0 0 24 24 | Не используется | Не зафиксирован |
| `star.svg` | 0 0 24 24 | Не используется | Не зафиксирован |

В интерфейсе также есть 16 инлайн-иконок в `src/shared/ui/icon/icons.ts`
(`arrow-right`, `arrow-up-right`, `check`, `chevron-right`, `chevron-down`, `clock`, `book`,
`layers`, `search`, `menu`, `close`, `user`, `mail`, `send`, `map-pin`, `spark`). Они не
являются файлами и рисуются в SVG-компоненте `Icon`.

## Фоны

| Файл | Размер | Где используется | Источник |
|---|---|---|---|
| `public/assets/backgrounds/mesh-08.svg` | viewBox 1440×900, 9 277 Б | Не используется: mesh-фон реализован CSS-утилитой `bg-mesh-soft` | Не зафиксирован |

## Шрифты

| Файл | Размер | Назначение | Источник |
|---|---:|---|---|
| `public/fonts/onest-cyrillic.woff2` | 15 860 Б | Onest, кириллица, вес 100–900 | Локальный файл; лицензия в `public/fonts/OFL.txt`; точный источник загрузки не зафиксирован |
| `public/fonts/onest-latin.woff2` | 33 760 Б | Onest, латиница, вес 100–900 | То же |
| `public/fonts/OFL.txt` | 4 378 Б | Текст лицензии SIL Open Font License | — |

Подключение — `src/styles/global.css`; preload — `src/layouts/BaseLayout.astro`;
характеристики — `docs/design/theme.md`.

## Генерируемые OG-ассеты

`src/pages/og/[slug].png.ts` создаёт при сборке 14 PNG 1200×630 в `dist/og/`:
`home`, `courses`, `pricing`, `faq`, `about`, `mentors`, `contacts`, `notFound` и
`course-<slug>` для 6 курсов. В `public/` их нет. Рендер: SVG из `og-card.ts` → `sharp`,
шрифт `DejaVu Sans`. OG-карточки не переиспользуются как фотографии/иллюстрации страниц.

## Правила

1. Новый файл — только в `public/assets/<раздел>/` или `public/fonts/`; ссылка в коде —
   абсолютный путь от корня (`/assets/...`, `/fonts/...`), без внешних URL.
2. Не хотлинкать изображения, шрифты и иконки с чужих доменов; не подключать CDN.
3. Для содержательного изображения задавать `alt` в контенте; для декоративного — пустой
   `alt` и/или `aria-hidden`. Сейчас все иллюстрации hero и иконки направлений декоративные,
   обложки курсов — содержательные.
4. Указывать `width`/`height` (или `viewBox` для SVG) и не растягивать изображение сверх
   исходного размера; для обложки в `CourseHero` — `loading="eager"` и
   `fetchpriority="high"`, на карточках курса (`CourseCard`) — `loading="lazy"` и
   `decoding="async"`.
5. SVG допускаются как оригинальная графика; растровые фото людей и стоковые изображения не
   используются. Для новых растровых изображений нужна оптимизация (WebP/AVIF, `srcset`,
   `sizes`); сейчас контентных растровых изображений, кроме логотипа и favicon, нет.
6. Каждый новый или удалённый файл отражается в этой таблице; источник указывается как
   `media-assets` object key либо как путь в `w1do-frontend`. Если ключ неизвестен — так и
   пишется, без выдумывания.
7. Лицензии и права: бренд-файлы принадлежат AiCRAFT; для иллюстраций и иконок при
   публикации стоит восстановить происхождение из media-assets. Шрифт Onest распространяется
   по SIL OFL (файл `OFL.txt` в `public/fonts/`).

## Пробел аудита

В репозитории нет манифеста media-assets с `object_key` для иллюстраций, иконок и фонов.
Часть файлов совпадает по имени и содержанию с `w1do-frontend`, но отличается по размеру,
поэтому подтвердить происхождение можно только по истории загрузок media-assets или
`w1do-frontend`. Это не влияет на работу сайта (все файлы локальные), но затрудняет
обновление и проверку прав.
