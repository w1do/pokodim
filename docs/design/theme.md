# Тема `mystudy-light`

Источник значений — `src/shared/theme/manifest.ts` (`theme`), `src/styles/global.css`,
`src/layouts/BaseLayout.astro` и `src/shared/seo/og-card.ts`. Манифест и CSS синхронизируются
вручную; в рантайме `manifest.ts` не импортируется. Тема одна — светлая (`mystudy-light`):
белый фон, тёмный текст, зелёный `primary`, мятные подложки и тёмная полоса `band` для
CTA-блока. Отдельной тёмной темы и переключателя нет.

## Палитра

| Токен | HEX | Назначение |
|---|---|---|
| `background` | `#ffffff` | Фон страницы |
| `foreground` | `#111111` | Основной текст, заголовки |
| `card` / `card-foreground` | `#ffffff` / `#111111` | Карточки, поля, выпадающие меню |
| `popover` / `popover-foreground` | `#ffffff` / `#111111` | Всплывающие поверхности |
| `primary` | `#56755e` | Основное действие, ссылки, акценты, активный элемент |
| `primary-hover` | `#111111` | Hover основной кнопки |
| `primary-active` | `#3f5547` | Active основной кнопки |
| `primary-foreground` | `#ffffff` | Текст на `primary` |
| `secondary` | `#f1f1f1` | Нижний блок карточки курса, нейтральные панели, muted-фон |
| `secondary-foreground` | `#111111` | Текст на `secondary` |
| `muted` | `#f1f1f1` | Приглушённый фон |
| `muted-foreground` | `#555555` | Вторичный текст, лиды, подписи |
| `accent` | `#eaf4ef` | Мягкий акцент, hover-фон меню, бейджи |
| `accent-hover` / `accent-active` | `#dfeee7` / `#d3e7dd` | Состояния акцента |
| `accent-foreground` | `#4f6b57` | Текст на `accent` |
| `highlight` | `#f0fbf8` | Мятный фон hero, иллюстраций, плашек |
| `highlight-foreground` | `#3f5547` | Текст на `highlight` |
| `destructive` / `destructive-foreground` | `#c63b3b` / `#ffffff` | Ошибки, invalid-состояния |
| `border` | `#e5e5e5` | Границы карточек, разделителей, полей |
| `input` | `#7a827d` | Граница полей ввода |
| `ring` | `#618169` | Фокусное кольцо и декоративные акценты |
| `mint` | `#f0fbf8` | Мятный фон (`bg-hero-rays`) |
| `mint-soft` | `#edf7f2` | Мятный фон футера и `tone="muted"` |
| `band` | `#1f3329` | Тёмно-зелёная полоса CTA-секции и панель счётчиков |

Декоративные фоны заданы CSS-утилитами в `src/styles/global.css`:

- `bg-hero-rays` — `background-color: var(--mint)` плюс радиальные градиенты
  `rgb(97 129 105 / 0.16)`, `rgb(255 255 255 / 0.9)` и `repeating-conic-gradient`
  `rgb(97 129 105 / 0.06)` в правом верхнем углу; используется в `HeroSection`,
  `AboutSection` и `PageHero`;
- `bg-footer-mint` — `background-color: var(--mint-soft)` плюс два радиальных градиента;
  используется в `SiteFooter`;
- `bg-band` — сплошной `#1f3329` в `CtaSection` (`Section` с классом `bg-band`) и в панели счётчиков `CountersSection`.

Отдельного SVG-фона в интерфейсе нет: `public/assets/backgrounds/mesh-08.svg` не
используется. Фоновое растровое изображение — декоративный
`public/assets/backgrounds/counters-waves.webp` в панели счётчиков главной; поверх —
градиентный оверлей.

### Контраст

Коэффициенты посчитаны по формуле относительной яркости WCAG 2.1/2.2 и округлены до двух
знаков. Для обычного текста AA — 4.5:1, для крупного (≥ 24 px или ≥ 18.66 px bold) — 3:1,
для границ элементов управления — 3:1.

| Пара | Коэффициент | Уровень |
|---|---:|---|
| `foreground` на `background` / `card` | 18.88 | AAA |
| `foreground` на `secondary` / `muted` | 16.72 | AAA |
| `foreground` на `highlight` / `mint` | 17.86 | AAA |
| `muted-foreground` на `background` / `card` | 7.46 | AAA |
| `muted-foreground` на `muted` / `secondary` | 6.60 | AA |
| `muted-foreground` на `accent` | 6.63 | AA |
| `muted-foreground` на `highlight` | 7.05 | AAA |
| `primary` как текст на `card` / `background` | 5.12 | AA |
| `primary` на `highlight` (`#f0fbf8`) | 4.84 | AA |
| `primary` на `secondary` (`#f1f1f1`) | 4.53 | AA |
| `primary` на `accent` | 4.56 | AA |
| `primary-foreground` на `primary` | 5.12 | AA |
| `primary-foreground` на `primary-hover` | 18.88 | AAA |
| `primary-foreground` на `primary-active` | 8.07 | AAA |
| `highlight-foreground` на `highlight` | 7.63 | AAA |
| `accent-foreground` на `accent` | 5.23 | AA |
| `accent-foreground` на `background` | 5.88 | AA |
| `accent-foreground` на `highlight` | 5.56 | AA |
| `destructive-foreground` на `destructive` | 5.13 | AA |
| `ring` (`#618169`) на `background` / `card` | 4.33 | выше 3:1 для UI |
| `ring` на `highlight` | 4.09 | выше 3:1 для UI |
| `ring` на `band` | 3.10 | выше 3:1 для UI |
| `input` на `card` / `background` | 3.95 | выше 3:1 |
| `border` на `card` / `background` | 1.26 | декоративная граница |
| `primary-foreground` на `band` | 13.43 | AAA |
| `highlight` на `band` | 12.70 | AAA |
| `mint-soft` на `band` | 12.27 | AAA |
| белый текст на `#56755e` (фон карточки направления) | 5.12 | AA для обычного и крупного текста |
| `primary` на `band` | 2.62 | не для текста |

Выводы: весь содержательный текст проходит AA, заголовки и крупный текст — AAA. Зелёный
`#618169` остаётся только декоративным токеном (`ring`, заливка графика в
`HeroLessonsChart`, акцент OG-карточки); для текста, ссылок, кнопок и фона карточки
направления используется `#56755e` (белый текст на нём — 5.12:1, AA для обычного текста).
Номер в круге 30 px имеет подложку `bg-black/25` (итоговый фон `#415847`, контраст
7.74:1). Граница поля `input` `#7a827d` выше 3:1, граница
`border` `#e5e5e5` декоративная и не должна быть единственным индикатором элемента.
Фокусное кольцо `ring` на светлом фоне 4.33:1 и на `band` 3.10:1; на плавающей шапке и
тёмных поверхностях используется белое кольцо/светлый `ring-offset`.

## Шрифты

- Семейство — **Inter**, вариативный вес 100–900, `font-style: normal`, `font-display: swap`.
- Два локальных файла woff2 в `public/fonts/`:
  - `inter-cyrillic.woff2` — 18 084 байта, `unicode-range`:
    `U+0, U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116`;
  - `inter-latin.woff2` — 49 084 байта, `unicode-range` — латиница и пунктуация
    (полный список в `src/styles/global.css`: `U+0, U+20-7E, U+A0-AC, U+AE-FF, …,
    U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9,
    U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2013-2014,
    U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC,
    U+2122, U+2191, U+2193, U+2212, U+FEFF`).
- Оба файла предзагружаются в `BaseLayout.astro` через
  `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- Fallback — `Inter Fallback` (локальный Arial) с `size-adjust: 107.4%`, `ascent-override:
  90.2%`, `descent-override: 22.48%`, `line-gap-override: 0%`; общий стек:
  `'Inter', 'Inter Fallback', system-ui, sans-serif`.
- Внешние CDN шрифтов не подключены. Лицензия — `public/fonts/OFL.txt` (Inter Project
  Authors, SIL Open Font License 1.1, 4 377 байт).
- Для OG-карточек используется системный `DejaVu Sans, Arial, sans-serif` (не Inter).

## Типографика

| Роль | Значение в манифесте | Межстрочный | Где |
|---|---|---:|---|
| `display` / H1 hero | `clamp(2.375rem, 1.4rem + 4.8vw, 5rem)` — 38–80 px, вес 500 | 1.15 | Hero главной |
| `h2` | `clamp(1.75rem, 1.15rem + 2.1vw, 3rem)` — 28–48 px, вес 600 | 1.21 | Заголовки секций |
| `h3` | `clamp(1.375rem, 1.25rem + 0.4vw, 1.5rem)` — 22–24 px, вес 600 | 1.25 | Карточки, подзаголовки |
| `lead` | `clamp(1.125rem, 1.05rem + 0.35vw, 1.25rem)` — 18–20 px, вес 400 | 1.4 | Лиды, вводные абзацы |
| `body` | 1rem — 16 px, вес 400 | 1.75 | Основной текст |
| `small` | 0.875rem — 14 px | 1.45 | Подписи, мета, бейджи |

- В `@theme inline` заданы утилиты `text-display`, `text-h2`, `text-h3`, `text-lead`,
  `text-small` с `clamp`-значениями из манифеста.
- Дополнительно в `global.css` есть фиксированные классы `.type-hero` (80 px; ≤1399 —
  60, ≤767 — 45, ≤575 — 38), `.type-h2` (48; ≤1399 — 42, ≤991 — 38, ≤575 — 30, ≤470 — 28),
  `.type-h3` (24; ≤575 — 22), `.type-lead` (20; ≤575 — 18). Ими набраны hero и заголовки
  секций, поэтому на 1440 их размер — 80/48/24 px, а `clamp`-утилиты используются в
  компонентах вроде `RelatedCoursesSection` (`text-h2`).
- H1 внутренних страниц (`PageHero`): 48 px, вес 600, `leading-[1.21]`, ≤470 px — 40 px.
  H2 названия курса в `CoursePage`: 28 px, с `md` — 36 px.
- Базовый `body`: `font-size: 1rem`, `line-height: 1.75`; заголовки `h1–h6` — вес 600,
  `text-wrap: balance`.
- `Prose` задаёт H2/H3/H4 (24/20/18 px), абзацы 16/28, списки и ссылки для HTML-текстов
  курсов и SEO.
- Минимум 16 px на мобильном сохранён (в референсе body на ≤575 — 14 px, это осознанное
  отклонение по требованию доступности).

## Отступы и сетка

Шкала из манифеста: `3xs` 0.25rem, `2xs` 0.5rem, `xs` 0.75rem, `sm` 1rem, `md` 1.5rem,
`lg` 2rem, `xl` 3rem, `2xl` 4rem, `section` 120px, `sectionTablet` 100px,
`sectionMobile` 80px, `container` 1320px, `gutter` 12px.

- `Container`: `max-width: var(--container-page)` (1320px), боковые отступы `px-3` (12px);
  контент 1296px на 1440.
- `.section-pad`: `padding-block: 120px`; ≤1199 — 100px, ≤991 — 80px. `.section-pad-top` и
  `.section-pad-bottom` — те же значения для одной стороны.
- `Section`: `tone` — `default` (`background`), `muted` (`mint-soft`), `ink` (`band`),
  `none`; `spacing` — `default`, `tight` (`clamp(2.5rem, 2rem + 2vw, 4rem)`), `top`,
  `bottom`, `none`.
- Сетки: каталог — `lg:grid-cols-[416px_minmax(0,1fr)]`; карточки — 1/2/3 колонки;
  направления — горизонтальная лента `scroll-rail` с `snap-x`; шаги — 1/2/3 колонки и
  4 круга в ряд с ≥1400; счётчики — 2/3/5 (до 576 длинное значение на всю ширину, с 1200
  колонка длинного значения шире); преимущества — 1/2; футер — 1/2/4.
- Горизонтального скролла нет: у `body` `overflow-x: clip`, у изображений
  `max-width: 100%`; у лент направлений и табов курса — локальный `overflow-x: auto`.

## Радиусы

| Токен | Значение | Использование |
|---|---|---|
| `sm` | 14px | Ссылки, поля, мелкие элементы, панели фильтров, FAQ-строки |
| `md` | 18px | Карточки деталей, иллюстраций, флажки, панели `tone="muted"` |
| `lg` | 23px | Карточки курсов, карточки нейтральных блоков, обложки-плитки |
| `xl` | 30px | Крупные рамки hero/иллюстраций |
| `2xl` | 40px | Вкладки на `/about/`, крупные округления |
| `cover` | 20px | Обложка курса, обложки в карточках |
| `pill` | 100px | Кнопки-пилюли, бейджи |
| `full` | 9999px | Круги, иконки-круги, скип-линк; eyebrow — фиксированные 38/40px |

Минимальный радиус поверхностей — 14px (требование preference); в референсе MyStudy
встречаются 4–12 px, у нас они подняты до 14–16px. `--radius` в `:root` равен 23px.
Кнопки и бейджи — пилюли (`rounded-full`).

## Тени

| Токен | Значение | Использование |
|---|---|---|
| `soft` | `0 8px 24px rgb(17 17 17 / 0.08)` | Hover карточек, выпадающие меню, компактная шапка |
| `card` | `0 2px 8px rgb(17 17 17 / 0.04)` | Иконки-круги, мелкие панели |

В компонентах есть локальные значения сверх манифеста (перечислены по коду):

- карточка деталей в `CourseHero` — `0 1px 14px rgb(17 17 17 / 0.12)`;
- таб-бар `CourseTabsNav` — `10px 4px 30px rgb(168 168 168 / 0.2)`;
- hover карточки курса — `0 10px 24px rgb(0 0 0 / 0.06)`;
- карточки в hero — `0 12px 28px rgb(17 17 17 / 0.10)` и `0 18px 40px rgb(17 17 17 / 0.10)`.

Прежнее правило «blur ≤ 24px» этими значениями не соблюдается (blur 28–40 px при
прозрачности 0.10–0.20 у таб-бара — с серым `rgb(168 168 168)`); документация фиксирует
фактическое состояние. `backdrop-filter` и glassmorphism в коде отсутствуют.

## Motion

- Длительности: `fast` 150ms, `base` 200ms, `slow` 300ms.
- Кривая: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Переходы: цвет, фон, тень, трансформация; стрелки ссылок сдвигаются на 2px при hover;
  карточка курса увеличивает обложку до `scale(1.05)`; карточки направлений поднимаются
  (`-translate-y-1`); шевроны поворачиваются у открытых `details`; вопросы FAQ поворачивают
  плюс на 45°.
- `html { scroll-behavior: smooth; scroll-padding-top: 6.5rem; }` — якоря не уходят под
  компактную шапку (104px).
- `@media (prefers-reduced-motion: reduce)` отключает плавный скролл, анимации и переходы
  (`0.01ms`).

## Брейкпоинты и вьюпорты

Манифест фиксирует ориентиры: `mobile: 360`, `mobileWide: 390`, `compact: 575`,
`tablet: 768`, `laptop: 992`, `desktop: 1200`, `wide: 1440`.

Фактические классы (Tailwind 4 + произвольные значения):

- дефолтные `sm` 640, `md` 768, `lg` 1024, `xl` 1280;
- `min-[480px]`, `min-[576px]`, `min-[768px]`, `min-[992px]`, `min-[1200px]`,
  `min-[1400px]`;
- `max-[470px]`, `max-[575px]`, `max-[767px]`, `max-[1199px]`, `max-[1399px]`.

Отдельного CSS-брейкпоинта `360`/`390`/`1440` нет: `360` — минимальная ширина вёрстки,
`390` — ориентир мобильного viewport, шаги перестраиваются на `1400` (не `1440`), шапка —
на `1200`. Вёрстка mobile-first, проверка горизонтального скролла и вьюпортов
360/390/768/1024/1440 — ручная (автотестов нет).

## Доступность и состояния

- Видимый фокус: `:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }`;
  у интерактивных элементов дополнительно `focus-visible:ring-2 ring-ring ring-offset-2`
  (в плавающей шапке и на тёмном `band` — белое/светлое кольцо с `ring-offset` под фон).
- Skip-link в `BaseLayout`, семантические `header`, `nav`, `main`, `footer`.
- Кнопки и ссылки: hover/active для `Button`/`LinkButton`, `disabled` (opacity 0.5),
  `aria-invalid` для `Input` (рамка `destructive` и кольцо).
- `details`/`summary` для FAQ, мега-меню и мобильного меню; мобильное меню удерживает
  фокус, блокирует прокрутку, закрывается по Escape с возвратом фокуса и обновляет
  `aria-expanded`/`aria-label`.
- Состояние не передаётся только цветом: бейджи и ссылки имеют текст/иконку; активный таб
  FAQ — фон и цвет текста.
- Размеры целей: `Button`/`LinkButton` — `sm` 44px, `md` 48px, `lg` 56px, `pill` 62px,
  `icon` 48×48; ссылки меню, футера и контактов — `min-h-11` (44px); мобильное меню
  `size-11`/`min-h-12`; `CatalogSearch` — 44px; поле ввода — 48px. Единственное
  исключение — текстовая ссылка значения в `ContactChannel` (`min-h-6`, 24px).
- Тёмной темы нет; при печати и высокой контрастности специальных стилей нет.

## Запреты

- Без `backdrop-filter`/glassmorphism; тени — только из таблицы и локальных значений
  компонентов.
- Без эмодзи в текстах, alt и коде.
- Без стоковых фото и изображений выдуманных людей; иллюстрации — локальные SVG, включая
  раскрашенные копии `cover-*`, `color-*`, `hero-robot` (см. `assets.md`). Исключение —
  фото реального руководителя ПоКОДим.РФ Дениса Митрофанова
  (`public/assets/mentors/denis-mitrofanov.webp`).
- Без внешних CDN шрифтов и иконочных пакетов; иконки — инлайн-SVG или локальные файлы.
- Без радиусов меньше 14px у карточек, кнопок, полей и табов.
- Без неподтверждённых цифр, рейтингов, отзывов, имён преподавателей и обещаний
  трудоустройства/зарплат.
