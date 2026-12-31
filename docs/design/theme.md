# Тема `framo-light`

Источник значений — `src/shared/theme/manifest.ts` (`theme`), `src/styles/global.css`,
`src/layouts/BaseLayout.astro`, `src/shared/seo/og-card.ts`. Манифест и CSS синхронизируются
вручную; в рантайме `manifest.ts` не импортируется. Тема одна — светлая (`framo-light`):
лавандовый фон `#f7f5ff`, белые карточки, тёмный ink `#16132b`, фиолетовый `primary #6754e9`
и жёлтый `accent #ffbd14`. Отдельной тёмной темы и переключателя нет; тёмными сделаны
только ink-панель счётчиков, вторая карточка тарифа и тёмные кнопки.

Дизайн-система перенесена с визуального языка Framo (см.
[framo-audit.md](framo-audit.md)); история предыдущего этапа — в [mystudy-audit.md](mystudy-audit.md).

## Палитра

| Токен манифеста | HEX | Назначение |
|---|---|---|
| `background` | `#f7f5ff` | Фон страницы, футер, светлые секции |
| `foreground` | `#16132b` | Основной текст, заголовки, текст на жёлтом |
| `card` | `#ffffff` | Карточки, поля, выпадающие меню, панели на stage |
| `cardForeground` | `#16132b` | Текст на карточках |
| `popover` / `popoverForeground` | `#ffffff` / `#16132b` | Всплывающие поверхности |
| `primary` | `#6754e9` | Основное действие, ссылки, активные элементы, кольцо фокуса |
| `primaryHover` | `#5a48d8` | Hover основной кнопки |
| `primaryActive` | `#4a3bb5` | Active основной кнопки и тёмной кнопки |
| `primaryForeground` | `#ffffff` | Текст и иконки на `primary` |
| `primaryInk` | `#4f3dc9` | Текст-акцент на светлом: ссылки-стрелки, роли, цены, eyebrow |
| `secondary` / `ink` | `#16132b` | Ink-панель счётчиков, тёмная карточка тарифа, тёмная кнопка |
| `onInk` | `#f4f2ff` | Текст на ink |
| `onInkMuted` | `#adabbb` | Вторичный текст на ink |
| `stage` | `#e7e3ff` | Сцены, круги иконок, темы, чипы, фон секции |
| `mutedForeground` / `soft` | `#56516e` | Вторичный текст, лиды, подписи |
| `tertiary` | `#b1b3ff` | Декор: glow, плитки, eyebrow на ink |
| `quaternary` | `#a9caff` | Декор: glow, подсветка ink-панели |
| `accent` / `hot` | `#ffbd14` | Жёлтая панель CTA, `.custom-key`, стикеры, галочки, открытый FAQ |
| `accentForeground` | `#16132b` | Текст на жёлтом |
| `destructive` / `destructiveForeground` | `#b42318` / `#ffffff` | Ошибки, invalid-состояния |
| `border` / `line` | `#e2ddf5` | Границы карточек, разделителей; декоративная |
| `controlBorder` | `#7c75a6` | Граница полей, неактивных пилюль, outline-кнопок |
| `ring` | `#6754e9` | Кольцо фокуса на светлом |
| `focusOnDark` | `#ffbd14` | Кольцо фокуса на ink и тёмной карточке |
| `focusOnAccent` | `#16132b` | Кольцо фокуса на жёлтой панели |

Декоративные классы и утилиты в `src/styles/global.css`:

- `.custom-glow` — две радиальные подсветки (`tertiary` слева сверху, `quaternary` справа
  сверху), opacity 0.3, маска `linear-gradient(transparent, currentColor 22%, currentColor
  78%, transparent)`; без `filter: blur` и без `backdrop-filter`. Используется в
  `HeroSection`, `AboutSection` (сцена), `PageHero` и `ContactsContent` (stage-панель).
- `.custom-stage` — `border-radius: var(--radius-stage)` (42px), фон `stage`.
- `.custom-ink` — фон `ink`, радиус 42px, две радиальные подсветки: `primary` 46% (448×352)
  и `quaternary` 12% (320×280); текст `on-ink`.
- `.custom-hot` — фон `accent`, радиус 42px, текст `accent-foreground`.
- `.custom-card` — белая карточка с рамкой `line` и радиусом 30px; `.custom-media` — обрезка
  медиа с радиусом 30px и зум 1.04 при hover/focus карточки.
- `.page-hero` — фон `background`, верхний отступ `--page-hero-top`, нижний
  `--section-space-split`; `.page-hero__figure` — медиа 16:7 (≤767 — 4:3) с радиусом 42px.

Отдельного фонового растра в разметке нет. `public/assets/backgrounds/counters-waves.webp`
лежит в проекте, но не используется (исторический фон панели счётчиков #114);
`public/assets/backgrounds/mesh-08.svg` тоже не используется.

### Контраст

Коэффициенты посчитаны по формуле относительной яркости WCAG 2.1/2.2 и округлены до двух
знаков. Для обычного текста AA — 4.5:1, для крупного (≥ 24 px или ≥ 18.66 px bold) — 3:1,
для границ элементов управления — 3:1.

| Пара | Коэффициент | Уровень / применение |
|---|---:|---|
| `foreground` на `background` | 16.74 | AAA |
| `foreground` на `card` | 18.07 | AAA |
| `foreground` на `stage` | 14.48 | AAA |
| `foreground` на `accent` | 10.79 | AAA |
| `soft` на `card` | 7.51 | AAA |
| `soft` на `background` | 6.96 | AAA |
| `soft` на `stage` | 6.02 | AA |
| `soft` на `accent` | 4.48 | не для текста на жёлтом |
| `onInk` на `ink` | 16.34 | AAA |
| `onInkMuted` на `ink` | 8.02 | AAA |
| `onInk` на `primaryActive` | 7.35 | AAA |
| `tertiary` на `ink` | 9.26 | AAA (eyebrow на ink) |
| `tertiary` на `background` | 1.81 | только декор |
| `quaternary` на `background` | 1.55 | только декор |
| `primaryInk` на `card` | 7.39 | AAA |
| `primaryInk` на `background` | 6.84 | AA |
| `primaryInk` на `stage` | 5.92 | AA |
| `primaryInk` на `accent` | 4.41 | ниже AA — на жёлтом не использовать |
| `primary` на `card` | 5.22 | AA (текст, ссылки) |
| `primary` на `background` | 4.84 | AA |
| `primary` на `stage` | 4.18 | не для текста; допустимо для кольца фокуса ≥3:1 |
| `primaryForeground` на `primary` | 5.22 | AA |
| `primaryForeground` на `primaryHover` | 6.26 | AA |
| `primaryForeground` на `primaryActive` | 8.13 | AAA |
| `accentForeground` на `accent` | 10.79 | AAA |
| `primaryForeground` на `accent` | 1.67 | не для текста на жёлтом |
| `ring` на `card` | 5.22 | ≥3:1 для фокуса |
| `ring` на `background` | 4.84 | ≥3:1 для фокуса |
| `ring` на `stage` | 4.18 | ≥3:1 для фокуса |
| `ring` на `ink` | 3.46 | не используется: на ink фокус `focusOnDark` |
| `focusOnDark` на `ink` | 10.79 | AAA |
| `focusOnDark` на `card` | 1.67 | не используется |
| `focusOnAccent` на `accent` | 10.79 | AAA |
| `focusOnAccent` на `stage` | 14.48 | AAA |
| `controlBorder` на `card` | 4.24 | ≥3:1 для границ контролов |
| `controlBorder` на `background` | 3.93 | ≥3:1 |
| `controlBorder` на `stage` | 3.40 | ≥3:1 |
| `border` на `card` | 1.32 | декоративная граница |
| `border` на `background` | 1.22 | декоративная граница |
| `border` на `stage` | 1.06 | декоративная граница |
| `destructive` на `card` | 6.57 | AA |
| `destructive` на `background` | 6.09 | AA |
| `primaryForeground` на `destructive` | 6.57 | AA |
| `primary` на `ink` | 3.46 | не для текста; декор |

Выводы: весь содержательный текст проходит AA: на белом и фоне — `foreground`/`soft`/
`primaryInk`, на stage — `foreground`/`soft`/`primaryInk`, на жёлтом — только
`accentForeground`, на ink — `onInk`/`onInkMuted`/`tertiary`. `primary` `#6754e9` на stage
(4.18) не используется для текста, только для кольца фокуса (≥3:1) и декора. Жёлтый
`#ffbd14` — только фон с тёмным текстом `#16132b`; `primaryForeground` на жёлтом (1.67) и
светлые `tertiary`/`quaternary` на светлом не используются как текст. Граница `border`
декоративная и не должна быть единственным индикатором элемента.

Фокус: на светлом — `ring #6754e9` (5.22 / 4.84 / 4.18), на ink и тёмной карточке —
`focusOnDark #ffbd14` (10.79), на жёлтой панели — `focusOnAccent #16132b` (10.79);
`#ffbd14` на `#ffbd14` (1:1) не используется. В CSS это задано `:focus-visible { outline:
3px solid var(--ring); outline-offset: 3px }` и переопределениями `.on-ink
:focus-visible, .custom-ink :focus-visible` (жёлтый) и `.on-hot :focus-visible, .custom-hot
:focus-visible` (ink).

## Шрифты

- Два семейства: **Unbounded** (заголовки H1/H2 и акцентные числа, вес 400–800) и **Inter**
  (текст, H3–H6, кнопки, подписи, вес 400–700). Оба локальные, `font-style: normal`,
  `font-display: swap`, вариативные.
- Два файла woff2 в `public/fonts/` — объединённые кириллица+латиница сабсеты:
  - `unbounded-cyrillic-latin.woff2` — 42 460 Б, `font-weight: 400 800`;
  - `inter-cyrillic-latin.woff2` — 25 464 Б, `font-weight: 400 700`.
- Общий `unicode-range` в `global.css`: `U+0020-007E, U+00A0, U+00A9, U+00AB, U+00B7,
  U+00BB, U+0400-045F, U+2013-2014, U+2018-201E, U+2022, U+2026, U+2039-203A, U+20BD,
  U+2116, U+2122, U+2212` (кириллица, латиница, цифры, `₽`, `№`, кавычки-ёлочки, тире,
  многоточие, `™`, `−`).
- Оба файла предзагружаются в `BaseLayout.astro` через
  `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- Fallback-метрики на локальном Arial: `Unbounded Fallback` (`size-adjust: 129.4%`,
  `ascent-override: 76.89%`, `descent-override: 18.93%`, `line-gap-override: 0%`) и
  `Inter Fallback` (`size-adjust: 107.4%`, `ascent-override: 90.2%`, `descent-override:
  22.48%`, `line-gap-override: 0%`). Стеки: `--font-heading: 'Unbounded', 'Unbounded
  Fallback', 'Inter', 'Inter Fallback', system-ui, sans-serif`; `--font-body: 'Inter', 'Inter
  Fallback', system-ui, sans-serif`.
- Внешние CDN шрифтов не подключены. Лицензии — `public/fonts/OFL-Unbounded.txt` (4 392 Б)
  и `public/fonts/OFL-Inter.txt` (4 377 Б), SIL Open Font License 1.1.
- Лимит `LIMIT_WOFF2 = 2` в `scripts/check-budget.mjs` не менялся.
- Для OG-карточек используется системный `DejaVu Sans, Arial, sans-serif` (не Unbounded и
  не Inter), чтобы не добавлять третий woff2.

## Типографика

Значения шкалы — в `manifest.ts` (`theme.typography`), CSS-переменные и классы — в
`global.css`.

| Роль | Значение | Межстрочный | Трекинг | Где |
|---|---|---|---:|---|
| `hero` | `clamp(2.625rem, 1.575rem + 4.3vw, 5.18125rem)` — 42–82,9 px, вес 400; при ≤479px `clamp(2.125rem, 10.75vw, 2.625rem)` (≈41,9 px на 390) | 1.02 | −0.055em | `.type-hero` — H1 главной |
| `pageTitle` | `clamp(1.75rem, 9.1vw, 5rem)` — 32,8 / 35,5 / 80 px на 360 / 390 / 1440, вес 400 | 1.06 | −0.05em | `.type-page-title` — H1 внутренних страниц |
| `h2` | `clamp(2rem, 1.257rem + 3.048vw, 4rem)` — 32–64 px, вес 400 | 1.0406 | −0.045em | `.type-h2` — заголовки секций |
| `h3` | `clamp(1.375rem, 1.25rem + 0.4vw, 1.5625rem)` — 22–25 px, вес 600 | 1.2 | −0.01em | `.type-h3`; в карточках часто фиксированные 19–25 px |
| `lead` | `clamp(1.075rem, 1rem + 0.5vw, 1.25rem)` — ~17–20 px | 1.6 | — | `.type-lead` — лиды |
| `leadSection` | `clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)` — 17–18 px | 1.6 | — | `.type-lead-sm` |
| `prose` | `clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)` — 17–19 px | 1.7 | — | `.custom-prose` |
| `body` | 1rem — 16 px | 1.625 | −0.01em | `body` |
| `counter` | `clamp(2.125rem, 1.37rem + 3.3vw, 4.5rem)` — 34–72 px | 1.5 | — | в манифесте; в `CountersSection` `clamp(2.125rem, 1.25rem + 3.4vw, 4.3rem)` (68,8 px на 1440), при ≤479px `clamp(1.5rem, 8.2vw, 2.125rem)` |
| `small` | 1rem — 16 px | — | — | `--text-xs`/`--text-sm` переопределены на 1rem |

- Базовые правила: `h1, h2` — Unbounded 400, `line-height: 1.05`, `letter-spacing:
  -0.045em`, `text-wrap: balance`; `h3–h6` — Inter 600, `line-height: 1.2`.
- `.page-hero--center .page-hero__title` — центрированный H1 404:
  `clamp(2.25rem, 1.414rem + 3.429vw, 4.5rem)` — 36–72 px.
- H1 hero — 82,9 px на 1440, на ≤479px ограничен `clamp(2.125rem, 10.75vw, 2.625rem)`
  (≈41,9 px на 390, 34,4 px на 320); H1 внутренних страниц — `clamp(1.75rem, 9.1vw, 5rem)`:
  32,8 px на 360, 35,5 px на 390, 80 px на 1440. Нижний предел снижен, чтобы «Автоматизация»
  и другие длинные названия курсов помещались на 360px. Это проверяется в `framo-audit.md`.
- `Prose` (`.custom-prose`): текст `--font-size-prose` / 1.7 `soft`; H2 Unbounded
  `clamp(1.75rem, 1.5rem + 1vw, 2.25rem)` / 1.15; H3 `clamp(1.25rem, 1.15rem + 0.4vw,
  1.5rem)` 600 / 1.25; H4 1.125rem 600; абзацы `margin-top: 1rem`; ссылки `primaryInk` с
  подчёркиванием; `strong` 600 `foreground`.
- Минимум 16 px соблюдён: в проекте нет классов текста меньше `1rem`; значения Framo
  13–15 px подняты до 16 px. Верхний регистр — только короткие eyebrow (16 px,
  `letter-spacing: 0.12em`, `primaryInk`, на ink — `tertiary`, на жёлтом — ink).
- Числа-счётчики и цены — Unbounded с `tabular-nums`; у счётчиков также `[data-counter]`
  `font-variant-numeric: tabular-nums`.

## Отступы и сетка

Шкала манифеста: `3xs` 0.25rem, `2xs` 0.5rem, `xs` 0.75rem, `sm` 1rem, `md` 1.5rem,
`lg` 2rem, `xl` 3rem, `2xl` 4rem, `section` 160px, `sectionMobile` 100px, `sectionFluid`
`calc(clamp(5rem, 10vw, 8rem) * 1.25)`, `sectionSplit` 96px, `sectionSplitMobile` 60px,
`sectionSplitFluid` `calc(clamp(5rem, 10vw, 8rem) * 0.75)`, `head`
`clamp(2.5rem, 1.5rem + 3vw, 4.5rem)`, `pageHeroTop` `clamp(2.5rem, 1.3rem + 4.4vw, 5.25rem)`,
`container` `min(80rem, 1320px)`, `content` 1200px, `gutter` `clamp(1.25rem, 5vw, 2.5rem)`.

Фактические значения в CSS на 1440 / 390:

- `--section-space` (160/100) — нижний отступ `.custom-section` по умолчанию и нижний отступ
  hero главной (`pb-[var(--section-space)]`).
- `--section-space-split` (96/60) — `padding-block` у `.custom-section--top` (все секции
  вызывают `Section` с `spacing="both"`) и нижний отступ `.page-hero`. Это осознанное
  отклонение от ритма Framo 160/100: у секций с собственным фоном соседние фоны уже
  разделяют блоки, поэтому вертикальный шаг уменьшен до 96/60 (см. `framo-audit.md`).
- `--custom-head-space` (72/40) — отступ под заголовком секции (`.custom-head`).
- `--page-hero-top` (84/40) — верхний отступ `PageHero`; фактически `clamp`: 84,16 px на
  1440 и 40 px на 390.
- Hero главной: `pt-[clamp(2rem,4.1vw,3.7rem)]` (59 px на 1440, 32 px на 390), `pb` 160/100.
- `Container` (`.container`): `max-width: min(80rem, 1320px)` = 1280px, поля
  `clamp(1.25rem, 5vw, 2.5rem)` = 40 px на 1440 и 20 px на 390; контент 1200 px на 1440,
  около 335 px на 390 при видимой полосе прокрутки 15 px. Отдельной утилиты `.container`
  в Tailwind-классах нет — все секции оборачивают контент в `Container.astro`.
- Сетки по факту: каталог и подборки курсов `1/2/3` (`lg:grid-cols-3`, gap 24–32);
  направления `1/2/3`; преимущества — панель, с `min-[1024px]` `7fr/5fr`; тарифы —
  `1/2` с `md`, gap 24/40; счётчики — панель с `heading` (главная) `4fr/7fr` на ≥1024
  (gap 64), без `heading` (`/about/`) панель из равных 2 колонок; отзывы — 1 колонка до
  `xl`, затем `4fr/8fr`, стена 2 колонки от
  `md` (на мобиле горизонтальный snap 84%); FAQ — 1 колонка, с `lg` `5fr/7fr` (gap-x
  86,4); курс — 12 колонок `8/4` с `lg`; похожие курсы `1/2/3`; `/about/` вкладки — 1
  колонка, с `1024px` `4fr/8fr` (gap 57,6), навыки `1/2/3`; `/mentors/` профиль `5fr/7fr` с
  `lg` (gap 72); `/contacts/` `7fr/5fr` с `lg` (gap 57,6); шапка `1fr auto 1fr`; футер 1
  колонка, с `lg` `[1.2fr 1.65fr 0.6fr 1.2fr]`.
- Горизонтального скролла нет: `body { overflow-x: clip }`, у изображений `max-width:
  100%`; локальный `overflow-x: auto` — у лент (`custom-pills--rail`, `scroll-rail`,
  `about-tabs__list`, лента отзывов).

## Радиусы

| Токен манифеста | Значение | Tailwind | Использование |
|---|---:|---|---|
| `input` / `control` / `sm` | 15px | `rounded-sm` | Поля, выпадающее меню «Курсы» (`.rounded-sm`), плашка `.custom-key`, строки шапки/футера, пилюли, кнопка-пилюля |
| `md` | 18px | `rounded-md` | Зарезервирован |
| `lg` | 24px | `rounded-lg` | Стикеры (`.custom-sticker`), плитки навыков, кадры hero 9:16 |
| `chip` | 24px | — | Плитка иконки, стикеры |
| `xl` / `card` | 30px | `rounded-xl` | Карточки, панели, FAQ, уроки, обложки карточек |
| `2xl` / `stage` | 42px | `rounded-2xl` | Сцены, ink/hot-панели, обложка курса, панель тарифа |
| `pill` / `full` | 9999px | `rounded-full` | Кнопки, бейджи, пилюли, круги иконок |

- В `:root` `--radius: 30px`; в `@theme inline` `--radius-2xl: 42px`, `--radius-xl: 30px`,
  `--radius-lg: 24px`, `--radius-md: 18px`, `--radius-sm: 15px`. Поэтому `rounded-xl` —
  это 30 px, `rounded-2xl` — 42 px (например, `PlanCard` и `FaqRow` берут `rounded-2xl` и
  `rounded-xl` соответственно).
- Минимальный радиус поверхностей — 15 px (поле/контрол ≥14px по требованию preference).
- Литеральных радиусов 12/14 px в разметке нет: все значения ≤14 сведены к `rounded-sm` /
  `--radius-input` = 15 px; в `AboutContent` строка вкладки тоже использует `var(--radius-input)`.
- Исключение: у карточки отзыва `custom-card` — 30 px; у бейджей и пилюль — pill.

## Тени

| Токен | Значение | Использование |
|---|---|---|
| `soft` / `card` | `0 1px 2px rgb(22 19 43 / 0.06), 0 8px 24px -12px rgb(22 19 43 / 0.12)` | Стикеры, выпадающее меню, иконки каналов, `LeadMentorCard`, панель вкладок `/about/` |
| `hover` | `0 8px 20px -10px rgb(22 19 43 / 0.12)` | Hover кнопок, схлопнутая шапка, мобильное меню |

- blur не больше 24px, opacity не больше 0.12; других теней в компонентах нет. Фокус-хало
  поля — `0 0 0 4px color-mix(in srgb, var(--primary) 16%, transparent)` (и 20% у
  `destructive`), это не тень, а кольцо.
- `backdrop-filter`, glassmorphism и полупрозрачные стеклянные панели не используются:
  все поверхности непрозрачные (`card`, `stage`, `background`, `ink`).

## Motion

- Длительности в манифесте: `fast` 150ms, `base` 200ms, `slow` 800ms, `reveal` 1100ms,
  `counter` 2000ms; `easing: cubic-bezier(0.22, 1, 0.36, 1)`. В CSS: `--duration-fast:
  150ms`, `--duration-base: 200ms`, `--duration-slow: 800ms` (используется для зума медиа
  1.04), `--reveal-shift: 32px`, `--stagger-step: 110ms`. `motion.duration.slow`,
  `--duration-slow` и зум медиа согласованы (800ms); длительность reveal (transform 1.1s,
  opacity 0.8s) и счётчиков 2s задана в `global.css` / `src/shared/lib/motion.ts` напрямую.
- Reveal: базовое состояние контента видимо; класс `is-anim-ready` на `<html>` добавляет
  `motion.ts` только при `prefers-reduced-motion: no-preference` и наличии
  `IntersectionObserver`. Под ним `.custom-reveal`/`[data-anim='fade-up']` получают
  `opacity: 0; translateY(32px)` и плавное появление (opacity 0.8s, transform 1.1s),
  `[data-anim='zoom-in']` — `scale(0.92)`; stagger 110ms для 2–8 детей
  `[data-anim-stagger]`. Без JS класс не ставится, контент видим.
- Счётчики: `[data-counter]` при попадании в вьюпорт (threshold 0.5) пересчитываются за
  2000 мс с easing `1-(1-p)^3`, конечное значение есть в HTML; при reduced motion и без IO
  не запускаются.
- Marquee в hero: две вертикальные ленты, CSS-анимации `custom-marquee-y`; `--marquee-duration`
  32s/44s (первая) и 26s/36s с `animation-direction: reverse` (вторая) на мобиле/`lg`;
  пауза по hover/focus-within самой ленты (`.custom-marquee__track`), атрибутам
  `data-paused="true"` и `data-visible="false"`; фокус на кнопке паузы ленту не
  останавливает. Кнопка паузы 44px по высоте (ширина не меньше 44px) показывается только
  при `.is-anim-ready` (`aria-pressed`), при reduced motion скрыта; `IntersectionObserver`
  ставит паузу вне вьюпорта. Скорость 22–36 px/s зафиксирована в манифесте как ориентир
  (`motion.marqueeSpeed`).
- Hover/focus: зум обложки карточки 1.04, сдвиг стрелки `btn-link-arrow::after` (`scaleX(1.5)`),
  шевроны `details` поворачиваются на 180°, плюс FAQ на 45°, hover-подъёмов карточек нет.
- `html { scroll-behavior: smooth; scroll-padding-top: calc(var(--header-h) + 2rem) }`;
  шапка задаёт `--header-h: 124px`, в схлопнутом состоянии (data-collapsed) — 76px.
- `@media (prefers-reduced-motion: reduce)` отключает плавный скролл, анимации и переходы
  (`0.01ms`), `custom-reveal`/`[data-anim]` показываются без сдвига, marquee не
  анимируется, кнопка паузы скрыта, зум медиа отключён.

## Брейкпоинты и вьюпорты

Манифест: `sm: 640`, `md: 768`, `lg: 1024`, `xl: 1280`, `2xl: 1536`; viewports: `mobile:
360`, `compact: 390`, `wide: 1440`.

Фактические классы (Tailwind 4 + произвольные значения): `md` 768, `lg` 1024, `xl` 1280
(меню и сетка отзывов), `min-[480px]`, `min-[768px]`, `min-[1024px]`, `min-[1200px]`,
`max-md`, `max-[379px]`. Отдельного CSS-брейкпоинта `360`/`390`/`1440` нет: `360` —
минимальная ширина вёрстки, `390` — ориентир мобильного viewport, `1440` — десктоп.

## Доступность и состояния

- Видимый фокус: `:focus-visible { outline: 3px solid var(--ring); outline-offset: 3px }`;
  на ink/тёмной карточке — `focusOnDark #ffbd14`, на жёлтой панели — `focusOnAccent
  #16132b`. Поля `.form-input:focus-visible` — рамка `primary` и кольцо 4px.
- Skip-link в `BaseLayout`, семантические `header`, `nav`, `main`, `footer`; H1 — первый
  заголовок страницы, крошки — `nav` перед ним.
- Кнопки: `.btn` `min-height: 44px`, padding 0.85rem 1.625rem, Inter 600 16px, `pill`;
  `.btn-pill` 50px; `.btn-sm`/`.btn-md` 44px; `disabled`/`aria-disabled` — opacity 0.5;
  hover/active: `primary` → `primaryHover`, `primaryActive`; `dark` → `ink`; `outline` —
  рамка `controlBorder`, hover `primary`. На ink/жёлтом `outline` перекрашивается.
  Чип-стрелка `.btn-chip` 36×36.
- Ссылки-стрелки `.btn-link-arrow` — `min-height: 44px`, 16px 600 `primaryInk`, на ink —
  `onInk`, на жёлтом — ink; декоративный `::after` 20×2px.
- Пилюли `.custom-pill` — 44px, 16px 600, активная `ink`/`onInk`, неактивная `card` с
  рамкой `controlBorder`; на ≤639 — горизонтальная лента `custom-pills--rail` со snap и
  скрытым скроллбаром. Бейджи `.badge` — минимум 2rem, 16px 600; интерактивные `a.badge`/
  `button.badge` — 44px.
- Поля `.form-input` — 50px, радиус 15px, рамка 1.5px `controlBorder`, 16px; focus — рамка
  `primary` + кольцо; `aria-invalid` — `destructive`.
- Цели: ссылки меню шапки, мобильного меню, футера, крошек, каналов связи, пилюли, кнопки,
  поиск (44px), логотип (`min-h-11`), стрелки `ContactChannel` (ссылка значения `min-h-11`).
  Кнопка паузы marquee — высота 44px, ширина не меньше 44px (`min-w-11`, по тексту «Пауза»).
- `details`/`summary` — FAQ (нативный `name="faq"` на `/` и `/faq/`: в поддерживающих
  браузерах открыт один вопрос за раз; в FAQ курса `name` не задан), выпадающее меню
  «Курсы» в шапке (hover/focus/клик, Escape с возвратом фокуса), мобильное меню
  (focus trap, Escape, `aria-expanded`, `aria-controls`, клик вне).
- Состояние не передаётся только цветом: активная пилюля меняет фон и текст, бейдж
  «Пример отзыва» — текст, ссылка-стрелка — подчёркивание.
- Вкладки `/about/` — radio + `:has()` без JS; при отсутствии `:has()` видны все панели.
- Тёмной темы нет; при печати и высокой контрастности специальных стилей нет.

## Решения конфликтов Framo с ограничениями проекта

- **Светлая палитра Framo вместо тёмных тонов.** Владелец просит стиль Framo; тёмными
  оставлены только приёмы Framo: ink-панель счётчиков, вторая карточка тарифа и тёмные
  кнопки.
- **Радиусы ≤14px → 15px.** Требование проекта — не меньше 14px; литеральных 12/14px в
  разметке нет, все значения сведены к 15px; карточки 30px, сцены 42px, pill — без
  изменений.
- **Тени Framo `0 14px 32px -16px` → `soft`/`hover`.** blur ≤24px, opacity ≤0.12; тяжёлые
  и glass-тени не переносятся.
- **`backdrop-filter` → нет.** Поверхности непрозрачные, шапка solid `card`.
- **Три шрифта Framo → два (Unbounded + Inter).** JetBrains Mono не берётся; два
  объединённых сабсета, `LIMIT_WOFF2 = 2` не поднимается.
- **Мелкий текст 13–15px → 16px.** Меняются размеры, не иерархия.
- **H1 на узких экранах.** Длинные названия («Автоматизация») не помещались на 360px:
  H1 внутренних страниц — `clamp(1.75rem, 9.1vw, 5rem)` (32,8 / 35,5 / 80 px на 360 / 390 /
  1440), H1 главной при ≤479px — `clamp(2.125rem, 10.75vw, 2.625rem)`; максимумы 80 и
  82,9px на 1440 сохранены.
- **`data-anim` с opacity 0 до JS → контент видим базово.** `is-anim-ready` добавляет
  скрипт; без JS и при reduced motion всё видно.
- **Hover-only действия → кнопки и focus.** Пауза marquee — кнопка 44px + hover/focus;
  стрелки отзывов убраны в пользу доступной snap-ленты.
- **Тёмная карточка тарифа без «Популярный».** Акцент допустим, выдуманное доверие — нет.
- **Галочки тарифов по контрасту.** На светлой карточке — `primary` `#6754e9` (5,22:1 на
  белом), на ink — `accent` `#ffbd14` (10,79:1 на ink); жёлтый на светлом фоне для
  галочек не используется.
- **Формы, подписка, адреса и контакты Framo не переносятся.** На `/contacts/` — реальные
  `mailto:` и Telegram без имитации отправки.
- **Люди, логотипы, отзывы, кейсы, цифры Framo не переносятся.** Отзывы — черновые
  примеры с меткой «Пример отзыва»; портрет — существующий `denis-mitrofanov.webp`;
  секции без данных (блог, кейсы, команда, партнёры) не выводятся или нейтральны.
- **Phosphor и ручные SVG → существующий `Icon`/`public/assets/icons`.** Новые иконки
  только из media-assets (сейчас MCP не подключён).
- **Swiper, Alpine, GSAP, jQuery, Bootstrap JS → нативные `details`/`summary`, radio +
  `:has()`, CSS scroll-snap, CSS-анимации.** Новых зависимостей нет.
- **Растр `counters-waves.webp` → CSS-radial подсветки `.custom-ink`.** Сам файл не
  удалён до решения владельца.
- **Фокус на жёлтом `#16132b`.** Жёлтый focus на жёлтом фоне дал бы 1:1; `#ffbd14` — только
  на ink и тёмной карточке (10,79), на светлом — `#6754e9` (5,22/4,84/4,18).
- **`motion.duration.slow` 300ms → 800ms в манифесте.** Манифест и CSS-переменная
  `--duration-slow` согласованы (800ms, зум обложек 1.04); расхождение снято.
- **Favicon и растровый логотип JSON-LD остались зелёными** (`#56755e`), пока нет новых
  бренд-ассетов из media-assets или решения владельца; растры не перекрашивались.
- **Порядок секций главной и меню.** Решение владельца от 2026-12-30: на главной есть
  тарифы и FAQ, курсы — сетка без слайдера, блог не добавляется, меню «Курсы» —
  выпадающее без мега-меню.

## Запреты

- Без `backdrop-filter`/glassmorphism; тени — только `soft`/`card`/`hover` и кольца
  фокуса; blur не больше 24px, opacity не больше 0.12.
- Без текста меньше 16px.
- Без эмодзи в текстах, alt и коде; в `src/` нет комментариев.
- Без стоковых фото и изображений выдуманных людей; иллюстрации — локальные SVG, фото
  реального руководителя — `public/assets/mentors/denis-mitrofanov.webp` (см.
  [assets.md](assets.md)).
- Без внешних CDN шрифтов и иконочных пакетов (Phosphor не подключён); иконки — инлайн-SVG
  из `src/shared/ui/icon/icons.ts` или локальные файлы `public/assets/icons/`.
- Без радиусов меньше 15px у карточек, кнопок, полей и табов.
- Без неподтверждённых цифр, рейтингов, отзывов, имён преподавателей и обещаний
  трудоустройства/зарплат.
