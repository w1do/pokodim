# Тема `light-airy`

Источник значений — `src/shared/theme/manifest.ts` (`theme`), `src/styles/global.css`,
`src/layouts/BaseLayout.astro` и `src/shared/seo/og-card.ts`. Манифест и CSS синхронизируются
вручную; в рантайме `manifest.ts` не импортируется. Тема одна — светлая (`light-airy`) с
тёмными поверхностями шапки, футера и CTA-баннера; отдельной тёмной темы и переключателя
нет.

## Палитра

| Токен | HEX | Назначение |
|---|---|---|
| `background` | `#f6f7fb` | Фон страницы; текст на тёмных поверхностях |
| `foreground` | `#17181c` | Основной текст; фон шапки, футера и CTA-баннера |
| `card` | `#ffffff` | Фон карточек, полей, выпадающих меню |
| `card-foreground` | `#17181c` | Текст на карточке |
| `popover` / `popover-foreground` | `#ffffff` / `#17181c` | Всплывающие поверхности |
| `primary` | `#5b4be0` | Основное действие, ссылки, фокус |
| `primary-hover` | `#4c3fd6` | Hover основного действия |
| `primary-active` | `#3f33b8` | Active основного действия |
| `primary-foreground` | `#ffffff` | Текст на `primary` |
| `secondary` | `#eef0f7` | Вторичный фон, чипы, muted-секции |
| `secondary-foreground` | `#17181c` | Текст на `secondary` |
| `muted` | `#eef0f7` | Приглушённый фон |
| `muted-foreground` | `#5b6472` | Вторичный текст, подписи, лиды |
| `accent` | `#ebe8ff` | Мягкий акцент, eyebrow, бейджи |
| `accent-hover` | `#ded8ff` | Hover акцента |
| `accent-active` | `#cfc8ff` | Active акцента |
| `accent-foreground` | `#2f25a8` | Текст на акценте |
| `highlight` | `#d6f85e` | Лаймовый акцент, кнопка CTA |
| `highlight-foreground` | `#17181c` | Текст на `highlight` |
| `destructive` | `#c63b3b` | Ошибки, invalid-состояния |
| `destructive-foreground` | `#ffffff` | Текст на `destructive` |
| `border` | `#e3e6ef` | Границы карточек, секций, разделителей на светлом фоне; на тёмных шапке/футере — `white/10` |
| `input` | `#7a8294` | Граница полей ввода; контраст к белому 3.85:1, к фону 3.60:1 |
| `ring` | `#5b4be0` | Фокусное кольцо |

Mesh-фон задан CSS-переменными `--mesh-primary` (`rgb(91 75 224 / 0.16)`),
`--mesh-highlight` (`rgb(214 248 94 / 0.38)`), `--mesh-accent` (`rgb(235 232 255 / 0.9)`) в
утилите `bg-mesh-soft`.

### Контраст

Коэффициенты посчитаны по формуле относительной яркости WCAG 2.1/2.2 и округлены до двух
знаков. Для обычного текста AA — 4.5:1, для крупного (≥ 24 px или ≥ 18.66 px bold) — 3:1,
для границ элементов управления — 3:1.

| Пара | Коэффициент | Уровень |
|---|---:|---|
| `foreground` на `background` | 16.57 | AAA |
| `foreground` на `card` | 17.74 | AAA |
| `muted-foreground` на `background` | 5.59 | AA |
| `muted-foreground` на `card` | 5.98 | AA |
| `muted-foreground` на `muted` | 5.25 | AA |
| `muted-foreground` на `accent` | 4.99 | AA |
| `primary` как текст на `card` / `background` | 5.95 / 5.56 | AA |
| `primary-foreground` на `primary` | 5.95 | AA |
| `primary-foreground` на `primary-hover` | 7.03 | AAA |
| `primary-foreground` на `primary-active` | 8.83 | AAA |
| `highlight-foreground` на `highlight` | 14.74 | AAA |
| `destructive-foreground` на `destructive` | 5.13 | AA |
| `accent-foreground` на `accent` | 8.98 | AAA |
| `accent-foreground` на `background` | 10.05 | AAA |
| `secondary-foreground` на `secondary` | 15.58 | AAA |
| `highlight` как текст на `background` | 1.12 | не для текста; используется только как фон |
| `border` на `card` | 1.25 | ниже 3:1 — декоративная граница |
| `input` на `card` | 3.85 | выше 3:1 — граница поля различима |
| `input` на `background` | 3.60 | выше 3:1 |
| `primary` на `foreground` (кольцо фокуса на тёмном CTA) | 2.98 | на границе 3:1; на светлом фоне 5.56 |
| `background` на `foreground` (текст шапки/футера) | 16.57 | AAA |
| `background/70` на `foreground` (вторичный текст шапки/футера) | 8.56 | AAA |
| `background/65` на `foreground` (подписи в футере) | 7.55 | AAA |
| `highlight` на `foreground` (фокусное кольцо на тёмной шапке) | 14.74 | AAA |

Выводы: весь содержательный текст проходит AA, крупные заголовки — AAA; на тёмных
поверхностях текст `background` и его варианты 70%/65% дают AAA. Граница поля ввода
`input` `#7a8294` проходит порог 3:1 (3.85:1 к карточке и 3.60:1 к фону). Граница `border`
`#e3e6ef` на белом (1.25:1) остаётся декоративной и не должна быть единственным
индикатором элемента. Фокусное кольцо `ring` видно на светлом фоне (5.56:1); на тёмной
шапке и футере используется `ring-highlight` (14.74:1 к `foreground`), у CTA-кнопок —
`ring-primary` со светлым `ring-offset-background`.

## Шрифты

- Семейство — **Onest**, вариативный вес 100–900, `font-style: normal`,
  `font-display: swap`.
- Два локальных файла woff2:
  - `public/fonts/onest-cyrillic.woff2` — 15 860 байт; `unicode-range`:
    `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`;
  - `public/fonts/onest-latin.woff2` — 33 760 байт; `unicode-range`:
    `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308,
    U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`.
- Оба файла предзагружаются в `BaseLayout.astro` через
  `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- Fallback — `Onest Fallback` (локальный Arial) с `size-adjust: 104.3%`, `ascent-override:
  93%`, `descent-override: 29.24%`, `line-gap-override: 0%`; общий стек:
  `'Onest', 'Onest Fallback', system-ui, sans-serif`.
- Внешние CDN шрифтов не подключены. Лицензия — `public/fonts/OFL.txt`.
- Для OG-карточек используется системный `DejaVu Sans` (не Onest).

## Типографика

| Роль | Размер | Межстрочный | Где |
|---|---|---|---|
| `display` / H1 | `clamp(2.75rem, 2.1rem + 3vw, 4.5rem)` — 44–72 px | 1.05 | Hero главной, `PageHero`, `CourseHero` |
| `h2` | `clamp(2rem, 1.55rem + 2vw, 3rem)` — 32–48 px | 1.1 | Заголовки секций |
| `h3` | `clamp(1.375rem, 1.2rem + 0.8vw, 1.75rem)` — 22–28 px | 1.2 | Карточки, подзаголовки |
| `lead` | `clamp(1.0625rem, 1rem + 0.4vw, 1.25rem)` — 17–20 px | 1.55 | Лиды, вводные абзацы |
| `body` | 1rem — 16 px | 1.625 | Основной текст; минимум 16 px соблюдён |
| `small` | 0.875rem — 14 px | 1.45 | Подписи, мета, бейджи |

- Базовый `body`: `font-size: 1rem`, `line-height: 1.625`, сглаживание шрифтов.
- Заголовки: `font-weight: 600`, `text-wrap: balance`.
- Размеры заданы в `@theme inline` как `--text-display`, `--text-h2`, `--text-h3`,
  `--text-lead`, `--text-small`; утилиты `text-display`, `text-h2`, `text-h3`, `text-lead`.
- `Prose` настраивает H2/H3/H4, абзацы, списки и ссылки для HTML-текстов курсов и SEO.

## Отступы и сетка

Шкала из манифеста: `3xs` 0.25rem, `2xs` 0.5rem, `xs` 0.75rem, `sm` 1rem, `md` 1.5rem,
`lg` 2rem, `xl` 3rem, `2xl` 4rem, `section` `clamp(4rem, 3rem + 4vw, 7rem)`,
`sectionTight` `clamp(2.5rem, 2rem + 2vw, 4rem)`, `container` 1280px.

- `Section`: вертикальные отступы `default` 4–7rem, `tight` 2.5–4rem, `none` 0;
  тона `default` (background), `muted` (secondary), `ink` (foreground), `none`.
- `Container`: `max-width: 1280px`, боковые отступы 1.25rem (20px) на мобильном, 2rem (32px)
  с `md`, 2.5rem (40px) с `lg`.
- Сетки: карточки курсов 1/2/3 колонки (`sm`/`lg`), категории 1/2/3, шаги 1/2/4,
  преимущества 1/2/3, футер 1/2/4. Горизонтального скролла нет: у `body` `overflow-x: clip`,
  у изображений `max-width: 100%`.

## Радиусы

| Токен | Значение | Использование |
|---|---|---|
| `sm` | 14px | Ссылки, мелкие элементы |
| `md` | 20px | Поля ввода, логотип, вложенные блоки |
| `lg` | 28px | Карточки курсов, категорий, тарифов, FAQ, секции |
| `xl` | 36px | Крупные рамки hero/обложек, CTA-баннер |
| `2xl` | 44px | Зарезервирован |
| `full` | 9999px | Кнопки, бейджи, eyebrow, иконки-круги, skip-link |

Минимальный радиус поверхностей — 14px; кнопки и бейджи — пилюли (`rounded-full`).
`--radius` в `:root` равен 20px.

## Тени

| Токен | Значение | Использование |
|---|---|---|
| `card` | `0 2px 8px rgb(23 24 28 / 0.04)` | Карточки курсов, категорий, тарифов, FAQ |
| `soft` | `0 8px 24px rgb(23 24 28 / 0.08)` | Hover карточек, выпадающие меню |

Ограничения соблюдены: blur ≤ 24px, opacity ≤ 0.08. Тяжёлых теней и `backdrop-filter` в
коде нет. В `CtaSection` есть декоративные размытые круги `blur-3xl` с прозрачностью
`primary/30` и `highlight/10` — это фоновое свечение, не тень карточки; при желании его
можно заменить на CSS-градиент без размытия.

## Motion

- Длительности: `fast` 150ms, `base` 200ms, `slow` 300ms.
- Кривая: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Переходы: цвет, фон, тень, трансформация; стрелки ссылок сдвигаются на 2px при hover;
  шевроны поворачиваются у открытых `details`.
- `html { scroll-behavior: smooth; scroll-padding-top: 5.5rem; }` — якоря не уходят под
  липкую шапку высотой 72px.
- `@media (prefers-reduced-motion: reduce)` отключает плавный скролл, анимации и переходы
  (`0.01ms`).

## Брейкпоинты и вьюпорты

Манифест фиксирует ориентиры: `mobile: 360`, `tablet: 768`, `desktop: 1024`, `wide: 1440`.
Фактические классы используют дефолтные брейкпоинты Tailwind 4: `sm` 640px, `md` 768px,
`lg` 1024px, `xl` 1280px; отдельного `360`-брейкпоинта и правила для `1440` в CSS нет.
Вёрстка mobile-first, минимальная ширина — 360px, контейнер ограничен 1280px. Проверка
горизонтального скролла и вьюпортов 360/768/1024/1440 — ручная (автотестов нет).

## Доступность и состояния

- Видимый фокус: `:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }`;
  у интерактивных элементов дополнительно `focus-visible:ring-2 ring-ring ring-offset-2`
  (на тёмных шапке, футере и мобильном меню — `ring-highlight` с `ring-offset-foreground`).
- Skip-link в `BaseLayout`, семантические `header`, `nav`, `main`, `footer`.
- Кнопки и ссылки: hover/active для `Button`/`LinkButton`, `disabled` (opacity 0.5),
  `aria-invalid` для `Input` (рамка `destructive` и кольцо).
- `details`/`summary` для FAQ, мега-меню и мобильного меню; `summary` скрывает нативный
  маркер и имеет `min-h-11`.
- Состояние не передаётся только цветом: бейджи и ссылки имеют текст/иконку.
- Размер целей: кнопки и ссылки в меню ≥ 44px по высоте (`min-h-11`, кнопки 36/44/52px).
- Тёмной темы нет; при печати и высокой контрастности специальных стилей нет.

## Запреты

- Без `backdrop-filter`/glassmorphism, тяжёлых теней, резких и неоновых градиентов.
- Без эмодзи в текстах, alt и коде.
- Без стоковых фото и изображений выдуманных людей; иллюстрации — локальные SVG.
- Без внешних CDN шрифтов и иконочных пакетов; иконки — инлайн-SVG или локальные файлы.
- Без радиусов меньше 14px у карточек, кнопок, полей и табов.
- Без неподтверждённых цифр, рейтингов, отзывов, имён преподавателей и обещаний
  трудоустройства/зарплат.
