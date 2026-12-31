# Аудит редизайна в стиле Framo (#116)

Сверка фактического состояния кода с правилами Framo (`design.md` change
`redizain-fronta-v-stile-framo-116`). Таблица «маршрут → секция → приём Framo →
параметры 1440/390 → факт → реализация → статус». Значения «факт» сняты с разметки и
классов `src/`; браузерные замеры скриншотов в этом документе не фиксируются. Результаты
проверок в аудит не вносятся.

Источник истины: `src/styles/global.css`, `src/shared/theme/manifest.ts`,
`src/shared/ui/**`, `src/shared/lib/**`, `src/widgets/**`, `src/pages/_views/**`,
`public/fonts`, `public/assets`. Целевые значения — из `design.md` (#116) и
`docs/design/{theme,recipe,kit,assets}.md`. Состояние на 2026-12-30 включает доработки
после приёмки: переписанные тексты, контентные секции и иллюстрации в секциях (см.
`design.md`, раздел «Доработки после приёмки 2026-12-30»).

## Осознанные отклонения от Framo

1. **Ритм 96/60 вместо 160/100.** Все секции `Section` вызывают `spacing="both"`:
   `.custom-section--top` даёт `padding-block: var(--section-space-split)` = 96px на 1440 и
   60px на 390; нижний отступ `PageHero` — тот же `--section-space-split`. Причина: у
   каждой секции собственный фон (чередование `#f7f5ff`/`#ffffff`/`#e7e3ff`), соседние
   блоки уже разделены фоном, вертикальный шаг 160/100 делает страницу чрезмерно длинной.
   `--section-space` 160/100 остаётся у hero главной (`pb`) и как значение по умолчанию
   `.custom-section`. Это осознанное отклонение, а не пропуск ритма.
2. **Короткие акценты `.custom-key`.** Слова-маркеры в H1 сокращены до коротких, чтобы
   плашка не ломала перенос на 360px: на `/mentors/` — «Денис», на курсе «Сайт с ИИ» —
   «с ИИ»; остальные H1 используют одно короткое слово из `titleAccent` (например,
   «ИИ», «Тарифы», «не найдена», «Школа ИИ»). Длинные акценты вроде «Денис Митрофанов» или
   «искусственный интеллект» не используются.
3. **Стикер в счётчиках убран.** В `CountersSection` стикера нет: он дублировал значение
   «0 ₽ первый урок» на `/about/`. Стикеры остались только у hero (24 урока, 6 курсов,
   1 199 ₽/мес) и в преимуществах (24 урока). На главной `HomePage` передаёт
   `heading={page.counters}`: панель выводит eyebrow «ПоКОДим.РФ», H2 «Школа в цифрах» и
   **4 значения** (6 курсов, 7 направлений, 24 урока, 320 минут в курсах) в 2 колонки. На
   `/about/` `CountersSection` вызывается без `heading`: панель без заголовка, 5 значений
   (6, 7, 24, 1 199 ₽/мес, 0 ₽), равные 2 колонки; последний нечётный занимает две
   колонки.
4. **Текст ≥16px, мягкие тени, без blur-эффектов, два шрифта.** Все читаемые тексты и
   контролы — не меньше 16px (`--text-xs`/`--text-sm` переопределены на 1rem; значений
   меньше 1rem в разметке нет). Тени только `soft`/`card`/`hover` с blur не больше 24px
   и opacity не больше 0.12; `backdrop-filter` отсутствует. Шрифтов два (Unbounded и
   Inter), по одному объединённому woff2 на семейство, лимит `LIMIT_WOFF2 = 2` не поднят.
5. **FAQ: один вопрос за раз через `details name`.** `FaqSection` передаёт `name="faq"` в
   `FaqAccordion`; `FaqRow` выводит `<details name="faq">`. В браузерах, поддерживающих
   атрибут `name` у `details`, одновременно открыт один вопрос (первый — по `open`).
   В FAQ курса и в контентных секциях `kind: 'faq'` `FaqRow` без `name` (несколько могут
   быть открыты). Поведение нативное, без JS.
6. **MCP media-assets не подключён.** Новые изображения, иконки, фото и фоны не
   добавлялись: используются существующие иллюстрации `public/assets/illustrations`
   (в HTML — 12 из 13; `scene-about-web-designing.svg` остаётся только в неиспользуемом
   `AboutContent`), иконки `public/assets/icons` (10 из 12; `settings.svg` и `star.svg` не
   используются) и портрет руководителя. `favicon.png`, `apple-touch-icon.png` и
   `logo-pokodim-480.png` остались в старом зелёном `#56755e`, а тема — фиолетовая; растр
   не перекрашивался без бренд-ассетов из media-assets или решения владельца.
   `counters-waves.webp` лежит в проекте, но не используется.
7. **Отзывы — примеры с меткой «Пример отзыва».** На главной 6 черновых примеров
   (`verification: 'draft'`) в стене `ReviewCard`; метка «Пример отзыва» видна, имён,
   фото, звёзд, лайков и чисел нет. `Review`/`AggregateRating` в JSON-LD не выводятся;
   на страницах курсов — нейтральная карточка.
8. **Светлая тема, без блога, кейсов и форм.** Тема одна — светлая `framo-light`; блога,
   кейсов, форм подписки/контактов, выдуманных новостей и партнёров нет. На главной
   нейтральный `NewsSection`, в футере нет формы и маркизы, CTA-панель футер не дублирует.
9. **Движение без магнита, курсора и scroll-highlight.** Только CSS reveal/IO (32px,
   ~1.1s, stagger 110ms), счётчики (2s), marquee с паузой; Swiper, GSAP, jQuery, Alpine не
   подключены. Кнопка паузы marquee — 44×44 (в Framo 40) по требованию WCAG; при
   `prefers-reduced-motion` и без JS она скрыта.
10. **Нативные `details` вместо JS-аккордеона.** FAQ (`/faq/`, главная, курсы, контентные
    секции), меню «Курсы» и мобильное меню — на `details`/`summary`; панели курса не
    скрываются JS. Вкладок на radio в текущих страницах нет: `AboutContent` не
    используется, `/about/` собран текстовыми секциями. Без JS контент видим.
11. **Белая карточка курса с рамкой и padding.** `CourseCard` — белая карточка radius 30 с
    рамкой 1px и padding 20/16 (горизонт/вертикаль) вместо карточки без рамки как в insights
    Framo (380f8ada): цена, мета и pill-CTA должны отделяться от фона `#f7f5ff` и жить в
    одной кликабельной карточке. Отклонение зафиксировано в `design.md`.
12. **Фокус на жёлтом.** На жёлтой CTA-панели фокус `#16132b` (10,79), на ink и тёмной
    карточке — `#ffbd14` (10,79), на светлом — `#6754e9` (5,22/4,84/4,18). `#ffbd14` на
    `#ffbd14` (1:1) не используется.
13. **Вторая карточка тарифа тёмная ink без бейджа.** `PlanCard` `variant="ink"` с
    `custom-ink`, жёлтыми галочками и CTA primary с чипом; бейджа «Популярный» нет.
14. **Hero на существующих обложках.** Сцена hero — две вертикальные marquee-ленты из
    6 существующих обложек курсов (`cover-*.svg`), без новых медиа; три стикера — реальные
    факты. `hero-robot.svg` теперь используется в FAQ главной и `/faq/`.
15. **Высота шапки 124px.** Шапка 124px (48+76; рамка входит в 76), а не 125; на скролле
    topbar схлопывается, `--header-h` становится 76px. Секции `Section` без верхнего
    padding (кроме hero главной, у него `pt` 59/32); верхний отступ `PageHero` —
    `--page-hero-top` 84/40.
16. **Favicon и логотип JSON-LD остались зелёными.** См. пункт 6; это открытый вопрос к
    владельцу, а не самовольная перекраска.
17. **Галочки тарифов различаются по фону.** На светлой карточке `PlanCard` галочки —
    `primary` `#6754e9` (5,22:1 на белом), на ink-карточке — `accent` `#ffbd14` (10,79:1 на
    ink); жёлтые галочки на светлом фоне не используются.
18. **H1 на узких экранах.** H1 внутренних страниц — `clamp(1.75rem, 9.1vw, 5rem)`
    (`--font-size-page`): 32,8px на 360, 35,5px на 390, 80px на 1440. H1 главной при
    ≤479px ограничен `clamp(2.125rem, 10.75vw, 2.625rem)` (≈41,9px на 390, 34,4px на 320);
    на 1440 максимум 82,9px сохранён. Центрированный H1 404 не менялся:
    `clamp(2.25rem, 1.414rem + 3.429vw, 4.5rem)` — 36/72px.
19. **Снятые после ревью расхождения.** Литеральные радиусы 12/14px заменены на 15px
    (`rounded-sm`/`--radius-input`), литералов меньше 15px в разметке нет;
    `motion.duration.slow` в манифесте = 800ms и совпадает с CSS `--duration-slow`.
20. **Отступ по якорям — только `scroll-padding-top`.** В `global.css` на `html` задан
    `scroll-padding-top: calc(var(--header-h) + 2rem)`; отдельного `scroll-margin-top` у
    секций и якорей нет.
21. **Контентные секции после приёмки.** Тексты страниц переписаны и собраны виджетом
    `ContentSections` (`text`, `cards`, `steps`, `compare`, `faq`); вместо прежних
    `SeoSection`/`AboutContent`/`ContactsContent`/`MentorsContent` используются
    `ContentSections` + слот `mentor` на `/about/` и `splitFinalCta` на `/pricing/` и
    `/contacts/`. Это меняет состав блоков и число H2 на `/courses/`, `/pricing/`,
    `/faq/`, `/about/`, `/mentors/`, `/contacts/`, но не трогает токены, шапку, футер и
    сетки. Прежние виджеты из кода не удалены и страницами не используются.
22. **Иллюстрации в контентных секциях.** `ContentText` ставит SVG в колонку 5 из 12,
    чередует стороны и обрезает по `getIllustrationBounds` (`src/shared/lib/illustrations`)
    или выводит full-bleed для `scene-*`, `cover-*`, `/assets/mentors/`. На главной
    иллюстрации появились в четырёх секциях: «О школе» (3 карточки), «Как проходит
    обучение» (4 шага), «Что важно знать до старта» (левая колонка панели) и «Частые
    вопросы о курсах» (левая колонка FAQ). Это существующие локальные файлы, новых медиа
    нет.
23. **Группировка FAQ и текстов.** `FaqSection` при наличии `group` у вопросов выводит
    H2 по группам и nav pill-ссылки (`/faq/`: 20 вопросов, 5 групп). `ContentTextGroup`
    собирает подряд идущие `text`-секции с одинаковым `group` в сетку карточек с H2
    (`/pricing/`: 3 карточки). Это добавляет H2-заголовки внутри секций; порядок
    заголовков остаётся H1 → H2 → H3.
24. **Почта в текстах.** `linkifyEmails` (`src/shared/lib/email.ts`) превращает адреса в
    `mailto:` с punycode-доменом в абзацах, карточках, таблицах, `note` и ответах FAQ;
    `mailto:` по-прежнему только на три разрешённых адреса.

## `/` — главная

| Секция | Приём Framo (id) | Цель 1440 / 390 | Факт | Реализация | Статус |
|---|---|---|---|---|---|
| `SiteHeader` | Шапка 890f6d09, sticky d38e6a1e, подменю e7539f09, мобильное меню e951748b | topbar 48 + navbar 76, отступы 0 60, поиск 44, CTA 50, бургер 44 на ≤1279; sticky | topbar 48 (`bg-stage`, промо+бейдж, почта/Telegram на ≥1024), navbar 76 (`bg-card`, `border-b`), итого 124; меню на ≥1280 pill 16/600, выпадающее «Курсы» на `details` (7 направлений), поиск-ссылка 44, CTA 50 с чипом, бургер 44 при `xl:hidden`; скрипт: `collapsed` при `scrollY > 60`, пока фокус не в topbar, `hidden` при скролле вниз >6px, возврат при вверх/фокусе, не скрывается при открытом меню; `--header-h` 124→76 | `src/widgets/site-header/SiteHeader.astro`, `src/features/mobile-menu/MobileMenu.astro` | Совпадает; 124px вместо 125 (рамка в 76) — см. отклонение 15 |
| Hero | Hero e70f2fd0, сцена 3e15d762, glow 4abde76b, кнопки eae070b1 | H1 82,9/42, лид 20/32 max 528, сцена 470×656 radius 42, 2 ленты 9:16, 3 стикера, пауза 44 | фон `#f7f5ff` + `.custom-glow`; `pt` 59/32, `pb` 160/100; сетка 7fr/5fr gap 72 на `lg`; H1 `type-hero` 82,9 на 1440, при ≤479px `clamp(2.125rem,10.75vw,2.625rem)`, с `.custom-key` («ИИ»), лид max 528, CTA-pill с чипом + `btn-link-arrow`; сцена `bg-stage` radius 42, 470×656 на `lg`; 2 вертикальные ленты, маска, 3 стикера (24 урока, 6 курсов, 1 199 ₽/мес), кнопка «Пауза» 44px | `HeroSection.astro`, `global.css` | Совпадает; кнопка паузы 44 — отклонение 9; медиа — существующие обложки (откл. 14); H1 на ≤479 — откл. 18 |
| Направления | Карточки `#mk1-one-get` f26b6b9c | Сетка 3, gap 24, radius 30, padding 34,4, иконка 60, H3 23,4, текст 17; 390 — 1 колонка gap 16 | `#ffffff`; `SectionHeader` по центру; сетка 1/2/3, gap 16/24; `CategoryCard`: radius 30, рамка, padding 34,4 (≤767 — 24), иконка 60 в круге stage, круглая стрелка 44, H3 23,4/1,2 600, текст 17/1,55, счётчик курсов 16 600, ссылка `/courses/?category=` | `CategoriesSection.astro`, `CategoryCard.astro` | Совпадает |
| Курсы | Insights 380f8ada, интерактив 46f7062a | Сетка 3, gap 32, обложка 4:3 radius 30, чип 16, H3 24/30 600, карточка white radius 30 border padding 16/20 | `#f7f5ff`; `SectionHeader`; сетка 1/2/3 gap 32; `CourseCard`: `custom-card` radius 30, padding 16/20, обложка 4:3 radius 30, чип категории, H3 24/30 600, мета 16, «Первый урок бесплатно», цена 16, pill-CTA 44; 6 курсов; «Все курсы (6)» `btn-link-arrow` | `FeaturedCoursesSection.astro`, `CourseCard.astro` | Совпадает; рамка/padding карточки — отклонение 11 |
| О школе | Case idea 3e76da9d/5eccaaf2, glow 4abde76b | Сцена radius 42, padding 118×74, H2 до 76,8/1,08 max 15ch, 3 пункта с иллюстрациями, 390 — 56×31,6 | `#e7e3ff`; `.custom-stage` с `.custom-glow`; `lg:px-[74px] lg:py-[118px]`, 390 — 31,6×56; H2 `clamp(2.175rem,1.2rem+4vw,4.8rem)` ≈76,8/1,08 с `.custom-key` («ПоКОДим.РФ»), лид 17–18; 3 пункта: `FramedImage`-подобная картинка 4:3 (`color-web-designing.svg` с обрезкой квадрата, `scene-about-app-development.svg`, `scene-about-machine-learning.svg`), иконка 48px в круге `card`, H3 20, текст 17; CTA «Подробнее о школе» | `AboutSection.astro` | Совпадает; иллюстрации — отклонение 22 |
| Счётчики | Ink-панель 04ea0162, счётчики 876c6b2b | Секция `#fff`; panel radius 42 padding 81,6/65,6, grid lg 4fr/7fr gap 64; H2 64/66,6, значения, 2 колонки | `#ffffff`; `.custom-ink` radius 42, padding 44×24 → 56×40 → 81,6×65,6; `heading={page.counters}` — eyebrow «ПоКОДим.РФ», H2 «Школа в цифрах», лида нет; с ≥1024 сетка `4fr/7fr`, gap 64; 4 значения (6 курсов, 7 направлений, 24 урока, 320 минут) в 2 колонки, gap-x 24/48, gap-y 40/56; числа `clamp(2.125rem,1.25rem+3.4vw,4.3rem)`, подписи 16 `on-ink-muted`; стикера нет; растр не используется | `CountersSection.astro`, `HomePage.astro` | Совпадает; 4 значения и стикер убран — отклонение 3 |
| Руководитель | Карточка автора 180292d1 | 704px radius 30 border, аватар 99, имя 24 Unbounded, роль 16 primary-ink, био 17/27,2; 390 — аватар 72, padding 24 | `#f7f5ff`; `SectionHeader` с `titleNowrap="AI-инженер"`; `LeadMentorCard`: 704px, `custom-card` + тень `soft`, padding 24/36, аватар 72/99 круг, имя Unbounded 24/1,7, роль 16 600 `primary-ink`, био 17/27,2, CTA-pill «Подробнее о Денисе»; fallback — нейтральная панель | `TeachersSection.astro`, `LeadMentorCard.astro` | Совпадает |
| Шаги | One steps 2b478f33 | 4 колонки 276, gap 32, иллюстрация 4:3, линия border-top, точка 14, счётчик 01–04 18–24, H3 25/30 600, текст 17/26,4; 390 — 1 колонка gap 44; `id="steps"` | `#ffffff`, `id="steps"`; сетка 1/2/4, gap 44/32; `StepItem`: иллюстрация 4:3 (`custom-media`, 4 шага с `cover-*`/`color-app-development.svg`), `border-top`, точка `bg-accent` 14px, CSS-счётчик 01–04, число `clamp(1.125rem,0.9rem+0.55vw,1.5rem)`, H3 25/1,2 600, текст 17/26,4 `soft` max 18rem | `StepsSection.astro`, `StepItem.astro` | Совпадает; иллюстрации — отклонение 22 |
| Преимущества | Price sprint 23efef70, ticks a32f1570 | Секция `#e7e3ff`; панель `#f7f5ff` radius 42 padding 77,6/69,6; 7fr/5fr; H2 52; список с чеком 26; иллюстрация; стикер «24 урока» | `#e7e3ff`; панель `#f7f5ff` rounded 42, padding 36×27,6 → 77,6×69,6; с 1024 7fr/5fr, gap 86,4 с 1200; H2 52 на 1440, без `.custom-key`; в левой колонке `color-machine-learning.svg` (пропорция 1026/894, max-width 486); 4 пункта (опыт в ИИ не нужен, задачи из разных профессий, видео пока нет, без установки), чек 26px `bg-accent`; стикер «24 урока» `custom-sticker--hot` сверху справа | `FeaturesSection.astro` | Совпадает; иллюстрация — отклонение 22 |
| Тарифы | Тарифы 050cd130, карточка dad3278f | Секция `#ffffff`; 2 карточки от 768, gap 24, white radius 42 border padding clamp(28–40), вторая ink; 390 — 1 колонка | `#ffffff`; `SectionHeader` с лидом о 1 199/4 999 ₽ и `btn-link-arrow` на `/pricing/`; 2 `PlanCard` в сетке 1/2, gap 24/40, `items-stretch`; radius 42, padding 28 (390) / 38 (1440), light и ink (`custom-ink`), H3 22/1,2 600, цена 44–57,6, `/мес` 16, чек 24, CTA внизу; без бейджа; `data-plan-card`, `data-plan-id` | `PricingSection.astro`, `PlanCard.astro` | Совпадает; вторая карточка ink — отклонение 13; галочки — отклонение 17 |
| Отзывы | Стена e1ff8a09, поведение ec015198, отзыв 6d3d0531 | 1 колонка до xl, xl 4fr/8fr; sticky top 172; H2 50,4/52,4; стена 2 колонки gap 20 (вторая pt 80) с 768; <768 snap 84%; карточка white radius 30 padding 24/24/28 | `#f7f5ff`; сетка 1 → `xl` 4fr/8fr (gap 48), заголовок sticky `top: 172px` только на xl; H2 `clamp(2rem,1.35rem+2vw,3.15rem)` = 50,4 на 1440; `reviewsExampleNote`; 6 примеров: `ReviewCard` `custom-card` radius 30, padding 24/24/28, иконка `chat.svg` 44 в круге stage, метка «Пример отзыва» (`badge--accent`), текст 17/1,6, курс 16 600; от 768 — 2 колонки, ниже — snap-лента 84%; стрелок нет; при пустом списке — нейтральная панель | `TestimonialsSection.astro`, `ReviewCard.astro` | Совпадает; отзывы-примеры — отклонение 7 |
| FAQ | Price FAQ d7ac1498, service FAQ 4819f99d | Секция `#fff`; 5fr/7fr gap 86,4; sticky top 172; H2 64 max 11ch; 4 вопроса, первый открыт, нативные `details`; иллюстрация; 390 — 1 колонка | `#ffffff`; сетка 1 → `lg` 5fr/7fr (gap-x 86,4); слева sticky `top: 172px`, `SectionHeader` align left (H2 64/32 max 11ch), лид и `btn-link-arrow` «Все вопросы и ответы» → `/faq/`, ниже с `lg` — `hero-robot.svg` в stage-панели (aspect 1,72, ширина 41%); справа `FaqAccordion` из **4 вопросов `homeFaq`**, `name="faq"`, `openFirst`; `FaqRow` radius 30, icon 40, вопрос 19/1,6 600, ответ 17/1,6 | `FaqSection.astro`, `FaqAccordion.astro`, `FaqRow.astro`, `HomePage.astro` | Совпадает; 4 вопроса вместо прежних 6 — отклонение 21; иллюстрация — откл. 22; один открыт — откл. 5 |
| Новости | Callout 6bc5fcc1 | Секция `#e7e3ff`; белая карточка radius 30 padding 36, иконка 44, текст 17/27,2, ссылки на `/courses/` и `/faq/` | `#e7e3ff`; `SectionHeader`; `custom-card` padding 24/36, иконка `list-boxes.svg` 44 в круге stage, текст 17/1,6 `soft`, ссылки «Выбрать курс» и «Все вопросы и ответы» `btn-link-arrow`; без фиктивных статей | `NewsSection.astro` | Совпадает |
| CTA | Жёлтая панель ff9d9cbd | Секция `#ffffff`; панель `#ffbd14` radius 42 padding 96/80, H2 ≈77,8/1,06 с `.custom-key--ink`, лид 18/1,55 `#16132b`, фокус `#16132b`, тёмная CTA с чипом, 7 направлений, 390 — 40×24, H2 40 | `#ffffff`; `.custom-hot` radius 42, padding 40×24 / 96×80; H2 `clamp(2.5rem,0.9rem+4.4vw,5rem)` с `.custom-key--ink` («бесплатного»); лид 18/1,55; `LinkButton` dark pill с чипом; 7 направлений pill-плашками `bg-stage` в сетке 1/2/3, 44px; фокус на `.custom-hot` — `#16132b` | `CtaSection.astro`, `global.css` | Совпадает; фокус на жёлтом — отклонение 12 |
| Футер | Футер d361ccaf | `#f7f5ff`, 4 колонки `1.2fr 1.65fr .6fr 1.2fr`, padding 96, 390 — 1 колонка, ссылки 44 | `bg-background`, `border-top`, сетка 1 колонка → 4 колонки с `lg`, padding 48 (моб.) / 96 (`lg:py-24`), gap 32; бренд/описание/почта/Telegram, «Полезные ссылки» (5), «Разделы» (3), контакты и реквизиты; нижняя строка 24px; ссылки `min-h-11`; формы и маркизы нет | `SiteFooter.astro` | Совпадает |

## `/courses/` — каталог

| Секция | Приём Framo (id) | Цель 1440 / 390 | Факт | Реализация | Статус |
|---|---|---|---|---|---|
| `PageHero` | Page head 9e82532c / aa680ce3 | padding 84/160, H1 80/84,8, лид 20/32 max 576, крошки 16; 390 — 40/100, H1 40/42,4 | `#f7f5ff` + glow; `pt` 84/40, `pb` 96/60 (отклонение 1); крошки 16/21+, H1 `clamp(1.75rem,9.1vw,5rem)` с `.custom-key` («ИИ»), лид ~17–20 max 576 | `PageHero.astro`, `CoursesPage.astro` | Отклонение 1; H1 — откл. 18 |
| Фильтры и поиск | Пиллы 9c92be59, work 533c507b, данные ffd67cdd | Пиллы 44/16/600 (11×20), активная ink/on-ink, неактивная white/border; поиск 44–50, радиус 15; ≤639 — горизонтальный скролл; 390 — без сайдбара | `#ffffff`; `CatalogFilter` (`client:visible`) — две строки радио-пилюль 44px, на ≤639 `custom-pills--rail` со snap; `CatalogSearch` — счётчик «Показано 1–6 из 6 курсов» и GET-форма (`q`, 50px, радиус 15, кнопка 44); сайдбара нет | `CatalogFilter.tsx`, `CatalogSearch.astro`, `state.ts` | Совпадает |
| Сетка каталога | Grid 3/2/1, insights 380f8ada | 3/2/1, gap 32/24, карточка white radius 30 border padding 16/20, 6 карточек, пустое состояние | сетка 1/2/3, gap 24/32; `CourseCard`; `data-course-slug`; `[data-catalog-empty]`; 6 карточек; H2 «Список курсов» sr-only | `CatalogGrid.astro`, `CourseCard.astro` | Совпадает; карточка с рамкой — отклонение 11 |
| Сравнение | Таблица (Framo-таблица) | Таблица в рамке, шапка ink/on-ink, 6 строк, ссылки; 390 — прокрутка/переносы | `compare` «Шесть курсов: сравнение программ»: 5 колонок, 6 строк со ссылками на курсы, `note` о промпт-инжиниринге; `rounded-xl` (30), `overflow-hidden` | `ContentCompare.astro` | Совпадает; контентная секция — отклонение 21 |
| Тексты | Тело статьи cbc77960 | Колонка/две колонки, H2 36–48, текст 17–19/1,6; иллюстрация в 5 колонок | `text` «Как выбрать курс по ИИ» (`color-machine-learning.svg` справа, 6 абзацев с H3), `text` «Как проходит обучение», `text` «Сколько стоит обучение» (`scene-about-app-development.svg` слева); фоны чередуются | `ContentSections.astro`, `ContentText.astro` | Совпадает; отклонения 21, 22 |
| FAQ | Service FAQ 4819f99d | Секция FAQ 5/7, аккордеон, 3 вопроса | `faq` «Частые вопросы о выборе курса» — 3 вопроса, лид со ссылкой на `/faq/`; `FAQPage` JSON-LD по 3 вопросам | `ContentFaq.astro`, `FaqAccordion.astro` | Совпадает; отклонение 21 |

Сайдбара 416px, `SeoSection`, тарифов и CTA в каталоге нет.

## `/courses/[slug]/` — страница курса (6 slug, один шаблон)

| Секция | Приём Framo (id) | Цель 1440 / 390 | Факт | Реализация | Статус |
|---|---|---|---|---|---|
| `PageHero` | Page head 9e82532c / aa680ce3 | H1 80/84,8 400, лид 20/32, крошки; 390 — 40/42,4 | `#f7f5ff` + glow; H1 `clamp(1.75rem,9.1vw,5rem)` — название курса с `.custom-key` (`titleAccent`), лид — `summary`, крошки «Главная → Каталог → курс»; нижний отступ 96/60 | `PageHero.astro`, `CoursePage.astro` | Отклонение 1; H1 — откл. 18 |
| Обложка | Case head 9bdb431d | figure 16:7 radius 42 bg stage, `eager`/`high`; 390 — 4:3 radius 42 | `#ffffff`; `figure` `aspect-[4/3]` → `md:aspect-[16/7]`, `rounded-2xl` (42), `bg-stage`, `loading="eager"`, `fetchpriority="high"` | `CourseHero.astro` | Совпадает |
| Карточка деталей | Тарифная карточка 050cd130 / sticky a2480d7b | Сетка 8/4, white radius 30 padding 38/28, sticky top `calc(var(--header-h)+2rem)`, 5 фактов `dl`, цена 44–60, CTA pill; 390 — под обложкой, не sticky, padding 28 | сетка 12 колонок `lg`: контент 8, карточка 4; sticky на `lg`; `rounded-xl` (30), рамка, padding 28/38; `dl` 2 колонки, 5 фактов, цена Unbounded 44–57,6 + `/мес`, CTA-pill на всю ширину, примечание; без нахлёста | `CourseHero.astro` | Совпадает |
| Табы и инфо | Вкладки d426aac0, тело статьи cbc77960, FAQ 4819f99d | Pills 44/16/600, 4 якоря, все панели в HTML; FAQ курса первый открыт; тема `#fff` | `CourseTabsNav` — pill-лента 44 со snap, 4 якоря; активная вкладка по hash/прокрутке; `CourseInfoSection` (`#info`): H2 «Описание», абзац описания, `ContentSections` (`embedded` — текстовые и сравнительные секции курса, картинки над текстом), H2 «Вопросы и ответы» и FAQ курса (`FaqAccordion`, первый открыт, все ответы в HTML) | `CourseTabsNav.astro`, `CourseInfoSection.astro`, `ContentSections.astro` | Совпадает; контентные секции — отклонение 21 |
| Программа | Ticks a32f1570, карточки f26b6b9c | Уроки — белые карточки radius 30 padding 24/28, номер 44, название 19/600, темы 17, бейдж «Бесплатно» | `LessonItem`: `rounded-xl` (30), рамка, padding 24/28, номер 44 в круге stage, H3 19 600, темы 17/1,55, длительность 16, `Badge accent`; `id="program"` | `CourseProgramSection.astro`, `LessonItem.astro` | Совпадает |
| Руководитель | Bio 180292d1 | 704px white radius 30 padding 36, аватар 99, имя 24 Unbounded; 390 — аватар 72 | `CourseInstructorsSection` (`#instructors`) → `LeadMentorCard` 704px; fallback — нейтральная панель; ссылка на `/mentors/#denis-mitrofanov` | `CourseInstructorsSection.astro` | Совпадает |
| Отзывы | Одиночный отзыв 6d3d0531 | Нейтральная белая карточка radius 30 padding 36, иконка 44, текст 17/27,2 | `CourseReviewsSection` (`#reviews`): белая карточка `rounded-xl` (30), рамка, padding 24/36, иконка `spark` 44 в круге stage, текст 17/1,6; без звёзд и имён | `CourseReviewsSection.astro` | Совпадает |
| Похожие курсы | Related 4b00c689 | `#e7e3ff`; H2 64/32; сетка 3 gap 32; до 3 курсов | `#e7e3ff`; `SectionHeader` align left (64/32); сетка 1/2/3 gap 32; до 3 `CourseCard` | `RelatedCoursesSection.astro` | Совпадает |

Секции `sections` курсов: у ChatGPT — `cards` (4 роли), `text` с
`scene-about-app-development.svg`, `text`; у «Нейросетей» — 5 `text`, из них с
`color-web-designing.svg` и `scene-about-app-development.svg`; у «Видео» — 4 `text`, из
них с `color-machine-learning.svg` и `scene-about-app-development.svg`; у «Сайта» — 4
`text` (один с `color-machine-learning.svg`) и `compare`; у «Автоматизации» — 4 `text`
(один с `scene-about-machine-learning.svg`) и `compare`; у «Агентов» — `text` с
`color-machine-learning.svg`, `text`, `text` с `scene-about-app-development.svg`, `text`,
`compare`.

## `/pricing/` — тарифы

| Секция | Приём Framo (id) | Цель 1440 / 390 | Факт | Реализация | Статус |
|---|---|---|---|---|---|
| `PageHero` | Page head aa680ce3 | 84/160, H1 80, крошки; 390 — 40/100 | H1 `clamp(1.75rem,9.1vw,5rem)` — «Тарифы на курсы ПоКОДим.РФ» с `.custom-key` («Тарифы»), лид, крошки; `#f7f5ff` + glow; нижний отступ 96/60 | `PageHero.astro`, `PricingPage.astro` | Отклонение 1; H1 — откл. 18 |
| Тарифы | Тарифы 050cd130, страница a13f981a | 2 карточки от 768, items-stretch, gap 24, radius 42 border padding 28–40, H3 22/600, цена 44–60, пункты 17/23, чек 24, CTA внизу; 390 — 1 колонка gap 40 | `#ffffff`; `featuresTitle` «Что входит»; 2 `PlanCard` 1/2 от 768 (gap 24/40), radius 42, padding 28–38, light и ink, цена 44–57,6, `/мес` 16, пункты 17/1,35, чек 24, CTA внизу; без бейджа; `Service`/`Offer` JSON-LD | `PricingSection.astro`, `PlanCard.astro`, `PricingPage.astro` | Совпадает; вторая карточка ink — отклонение 13; галочки — откл. 17 |
| Сравнение | Таблица | Таблица 3 колонки, 6 строк, шапка ink/on-ink | `compare` «Чем тарифы отличаются»: колонки «Что получаете / Подписка / Подписка с сопровождением», 6 строк, лид с `<br><br>` | `ContentCompare.astro` | Совпадает; отклонение 21 |
| Что входит | One-get f26b6b9c | Сетка карточек 3, иконки 48 | `cards` «Что входит в подписку за 1 199 ₽ в месяц» — 3 карточки с иконками (`magic-ball`, `calendar`, `list-boxes`), текст 17/1,55 | `ContentCards.astro` | Совпадает; отклонение 21 |
| Сопровождение и доступ | One-get f26b6b9c | 3 карточки в ряд с иконками и H2 | `text` «Что добавляет сопровождение за 4 999 ₽ в месяц», «Один курс или весь раздел», «Как попробовать без подписки» с `group: 'pricing'` и иконками → `ContentTextGroup`, сетка 3 карточек H2 20px; почта `info@покодим.рф` — `mailto:` через `linkifyEmails` | `ContentTextGroup.astro` | Совпадает; отклонение 21 |
| Вопросы | Service FAQ 4819f99d | Аккордеон, 3 вопроса | `faq` «Вопросы перед оплатой» — 3 вопроса; `FAQPage` JSON-LD по 3 вопросам | `ContentFaq.astro` | Совпадает; отклонение 21 |
| CTA | Жёлтая панель ff9d9cbd | Секция `#fff`, панель hot radius 42, H2, лид, кнопка | `CtaSection` из секции `pricing-cta` (`splitFinalCta`): заголовок «Выбрать курс и обсудить сопровождение», текст со ссылками на каталог, контакты, о школе, руководителя и FAQ, кнопка «Выбрать курс» | `CtaSection.astro`, `PricingPage.astro` | Совпадает |

## `/faq/` — вопросы и ответы

| Секция | Приём Framo (id) | Цель 1440 / 390 | Факт | Реализация | Статус |
|---|---|---|---|---|---|
| `PageHero` | Page head aa680ce3 | 84/160, H1 80, лид, крошки | H1 `clamp(1.75rem,9.1vw,5rem)` — «Вопросы о курсах по ИИ и нейросетям» с `.custom-key` («ИИ»), лид с `info@покодим.рф`, крошки; нижний отступ 96/60 | `PageHero.astro`, `FaqPage.astro` | Отклонение 1; H1 — откл. 18 |
| FAQ | Price FAQ d7ac1498, service FAQ 4819f99d | `#fff`; 5fr/7fr gap 86,4; sticky top 172; H2 64 max 11ch; вопросы, первый открыт, нативные `details`; 390 — 1 колонка | `#ffffff`; сетка 1 → `lg` 5fr/7fr; слева sticky `top: 172px`, H2 «Частые вопросы о курсах» 64/66,6 max 11ch, «Задать вопрос» → `/contacts/`, ниже с `lg` — `hero-robot.svg` в stage-панели; справа nav pill-ссылки на 5 групп и 5 H2-групп (`#faq-group-1…5`): «Подписка, цена и доступ» (5), «Первый урок и практика» (3), «Формат и видео» (4), «Направления и курсы» (6), «О школе и руководителе» (2); всего **20 вопросов** в `FaqRow` (`name="faq"`, первый `open`), иконка 40, вопрос 19/1,6 600, ответ 17/1,6; ответы в HTML; `FAQPage` JSON-LD по 20 вопросам | `FaqSection.astro`, `FaqAccordion.astro`, `FaqRow.astro`, `FaqPage.astro` | Совпадает; 20 вопросов и группы — отклонение 23; иллюстрация — откл. 22; один открыт — откл. 5 |

## `/about/` — о школе

| Секция | Приём Framo (id) | Цель 1440 / 390 | Факт | Реализация | Статус |
|---|---|---|---|---|---|
| `PageHero` + медиа | About page head 9e82532c | 84/160, H1 + лид + медиа 16:7 radius 42 bg stage; 390 — 4:3 radius 42 | H1 `clamp(1.75rem,9.1vw,5rem)` — «Школа ИИ, где учатся на своих задачах» с `.custom-key` («Школа ИИ»), лид, крошки; `figure` с `color-web-designing.svg` (`alt=""`), 16:7 (≤767 — 4:3), radius 42, `bg-stage`; нижний отступ 96/60 | `PageHero.astro`, `AboutPage.astro` | Отклонение 1; H1 — откл. 18 |
| Счётчики | Ink-панель 04ea0162 | Секция `#fff`; панель как на главной; 390 — 2×2 | `Section background="card"`; `CountersSection` без `heading`: ink-панель без заголовка, 5 значений (6, 7, 24, 1 199 ₽/мес, 0 ₽ первый урок), равные 2 колонки; последний нечётный — на две колонки; стикера нет | `AboutPage.astro`, `CountersSection.astro` | Отклонение 3; 5 значений — только на `/about/` |
| Почему с задач | Тело статьи cbc77960 | Две колонки с иллюстрацией, H2 36–48 | `text` «Почему мы начинаем с рабочих задач, а не с теории» с `color-machine-learning.svg` справа, 2 абзаца | `ContentText.astro` | Совпадает; отклонение 22 |
| Один урок | Тело статьи cbc77960 | Две колонки с иллюстрацией | `text` «Один урок изнутри: договор и таблица» с `scene-about-app-development.svg` слева, 4 абзаца | `ContentText.astro` | Совпадает |
| Чему учим | One-get f26b6b9c | Сетка 3 карточек с обложками | `cards` «Чему учим» — 6 карточек курсов с `FramedImage` (`cover-*`), H3 20, ссылка на курс, `note` об уровнях | `ContentCards.astro` | Совпадает; отклонение 21 |
| Ограничения | Тело статьи | H2 + 2 абзаца | `text` «Чего у нас пока нет и кому не подойдём» | `ContentText.astro` | Совпадает |
| Руководитель | Bio 180292d1 | 704px card radius 30 border, аватар 99; 390 — 1 колонка, аватар 72 | `text` «Кто отвечает за обучение» + медиа-слот `LeadMentorCard` (через `mentorAfterId="about-team"`), ссылка на `/mentors/` | `ContentSections.astro`, `LeadMentorCard.astro` | Совпадает |
| Стоимость | Тело статьи | H2 + абзац со ссылкой | `text` «Сколько стоит обучение» со ссылкой на `/pricing/` | `ContentText.astro` | Совпадает |
| Вопросы о школе | Service FAQ 4819f99d | Аккордеон, 3 вопроса | `faq` «Вопросы о школе» — 3 вопроса (где находитесь, на кого оформлена, сколько времени); `FAQPage` JSON-LD по 3 вопросам | `ContentFaq.astro` | Совпадает |
| CTA | Жёлтая панель ff9d9cbd | `#e7e3ff`; панель `#ffbd14` radius 42 padding 96/80 (390 — 40/24), H2 без акцента, 7 направлений, тёмная кнопка | `#e7e3ff`; `custom-hot`, padding 40×24 / 96×80, H2 «Начните с рабочей задачи», текст со ссылкой на `/contacts/`, 7 направлений, `LinkButton` dark pill; `.custom-key` в CTA нет | `AboutPage.astro`, `CtaSection.astro` | Совпадает; акцент только в H1 |

Вкладок `AboutContent` и блока «Навыки и проекты» в текущих страницах нет.

## `/mentors/` — руководитель

| Секция | Приём Framo (id) | Цель 1440 / 390 | Факт | Реализация | Статус |
|---|---|---|---|---|---|
| `PageHero` | Page head 9e82532c / aa680ce3 | H1 80/84,8 400 с `.custom-key`, лид 20/32, крошки; 390 — 40/42,4 | H1 `clamp(1.75rem,9.1vw,5rem)` — «Денис Митрофанов — AI-инженер и руководитель ПоКОДим.РФ» с `.custom-key` («Денис») и `titleNowrap="AI-инженер"`, лид, крошки; нижний отступ 96/60 | `PageHero.astro`, `MentorsPage.astro` | Отклонение 1; короткий акцент — откл. 2; H1 — откл. 18 |
| Чем занимается | Bio 180292d1 | Две колонки с портретом 4:5 | `text` «Чем занимается Денис Митрофанов» с портретом `denis-mitrofanov.webp` (full-bleed для `/assets/mentors/`) справа, 2 абзаца | `ContentText.astro` | Совпадает; контентная секция — отклонение 21 |
| Подход | Тело статьи cbc77960 | H2 + абзацы | `text` «Как он подходит к задаче с моделью» — 2 абзаца | `ContentText.astro` | Совпадает |
| Что меняет в курсах | Related 4b00c689 | Сетка 3 карточек | `cards` «Что его подход меняет в курсах» — 6 карточек курсов с обложками `cover-*` и ссылками | `ContentCards.astro` | Совпадает |
| Где читать | Тело статьи | H2 + ссылки | `text` «Где читать и смотреть» — Telegram W1DO_DIGITAL и YouTube @w1do_digital | `ContentText.astro` | Совпадает |
| CTA | Жёлтая панель ff9d9cbd | `#e7e3ff`; панель hot radius 42 | `CtaSection` (`background="stage"`): заголовок «Начните с первого урока», текст со ссылками на `/about/`, `/pricing/`, `/faq/`, кнопка «Выбрать курс» | `CtaSection.astro`, `MentorsPage.astro` | Совпадает |

`MentorsContent` и `LeadMentorProfile` в текущей композиции не используются.

## `/contacts/` — контакты

| Секция | Приём Framo (id) | Цель 1440 / 390 | Факт | Реализация | Статус |
|---|---|---|---|---|---|
| `PageHero` | Page head 0c29f3f4 | 84/160, H1 80 с `.custom-key`, лид 20/32 max 576, крошки | H1 `clamp(1.75rem,9.1vw,5rem)` — «Контакты ПоКОДим.РФ» с `.custom-key` («Контакты»), лид, крошки; нижний отступ 96/60 | `PageHero.astro`, `ContactsPage.astro` | Отклонение 1; H1 — откл. 18 |
| С чем помочь | One-get f26b6b9c | Сетка карточек с иконками | `cards` «С чем помочь и куда писать» — 4 карточки с иконками (`chat`, `user-arrow`, `file`, `magic-ball`): общие вопросы, партнёрство, коммерческие предложения, Telegram-канал; адреса почты — `mailto:` через `linkifyEmails` | `ContentCards.astro`, `src/shared/lib/email.ts` | Совпадает; отклонение 21 |
| Реквизиты | Case credits 132c164a | `#e7e3ff`; белая карточка, факты | `cards` «Реквизиты исполнителя» — 3 карточки с иконками (`user`, `list-boxes`, `globe`): исполнитель, почта для реквизитов, адрес | `ContentCards.astro` | Совпадает |
| Остались вопросы | Тело статьи | H2 + абзац со ссылками | `text` «Остались вопросы о курсах» — ссылки на `/faq/`, `/courses/`, `/pricing/`, `/mentors/` и почта | `ContentText.astro` | Совпадает |
| CTA | Жёлтая панель ff9d9cbd | `#fff`; панель hot | `CtaSection` из секции `contacts-cta` (`splitFinalCta`): заголовок «Выбрать курс», текст из секции, кнопка «Выбрать курс» | `CtaSection.astro`, `ContactsPage.astro` | Совпадает |

Формы и `ContactsContent`/`ContactChannel` в текущей композиции нет.

## `/404/` — страница не найдена

| Секция | Приём Framo | Цель 1440 / 390 | Факт | Реализация | Статус |
|---|---|---|---|---|---|
| `PageHero` | Центрированная шапка статьи 2e42eb20 (ближайший) | Центр, H1 Unbounded 72/76,3 с `.custom-key`, крошки, без lead; 390 — H1 36/38,16 | `align="center"`, `text-align: center`, крошки центрированы, H1 `clamp(2.25rem,1.414rem+3.429vw,4.5rem)` — 72/36,1.06, с `.custom-key` («не найдена»), лида в hero нет; фон `#f7f5ff` + glow | `PageHero.astro`, `NotFoundPage.astro` | Совпадает; нижний отступ 96/60 — отклонение 1 |
| 404-блок | Case head/факты ff0e9b88, stage 5eccaaf2 (ближайший) | `#fff`; «404» Unbounded `clamp(6rem,18vw,18rem)` `aria-hidden`, лид 17/27,2, pill-CTA → `/`; 390 — ~160–200 | `#ffffff`; цифра `clamp(10rem,18vw,18rem)` (160–288; на 390 — 160, ≤379 — 140) `font-display`, цвет `primary`, `aria-hidden="true"`; лид `type-lead-sm` max 560; pill-CTA «На главную» с чипом; `noindex,follow` | `NotFoundPage.astro` | Совпадает (нижний предел цифры 160px, а не 96px) |

## Технические маршруты

| Маршрут | Реализация | Факт / статус |
|---|---|---|
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | 13 URL без 404/noindex; без изменений |
| `/robots.txt` | `src/pages/robots.txt.ts` | `Allow: /` и абсолютный `Sitemap`; без изменений |
| `/og/[slug].png` | `src/pages/og/[slug].png.ts`, `src/shared/seo/og-card.ts`, `src/shared/seo/og.ts` | 14 PNG 1200×630, палитра Framo, карточка radius 42, шрифт `DejaVu Sans, Arial`; без изменений |
| JSON-LD | `src/pages/_views/*.astro`, `src/shared/seo/jsonld.ts` | `Organization`, `WebSite`, `FAQPage` на `/`; `BreadcrumbList`, `ItemList`, `FAQPage` на `/courses/`; `BreadcrumbList`, `Course`, `FAQPage` на курсах; `BreadcrumbList`, `Service`/`Offer`, `FAQPage` на `/pricing/`; `BreadcrumbList`, `FAQPage` на `/faq/`; `BreadcrumbList`, `FAQPage` на `/about/`; `BreadcrumbList`, `Person` на `/mentors/`; `BreadcrumbList` на `/contacts/` |

## Сводка статусов

- Совпадают: палитра и контраст, два шрифта и два woff2, контейнер 1280/1200,
  типографика H1 hero 82,9 (≤479 — 10,75vw), H1 внутренних 32,8–80 (`clamp(1.75rem, 9.1vw,
  5rem)`), H2 64/52/50,4, счётчики 68,8, радиусы 15/30/42/pill, шапка 48+76 и мобильное
  меню, футер 4 колонки без формы, порядок секций главной и фоны, каталог без сайдбара,
  курс 16:7 и 8/4, тарифы 1+ink, внутренние страницы через контентные секции, 404.
- Отклонения с причинами перечислены в начале документа (ритм 96/60, короткие акценты,
  стикер счётчиков, ≥16px/тени/без blur, `details name`, media-assets и зелёные favicon/
  логотип JSON-LD, отзывы-примеры, светлая тема и отсутствие блога/кейсов/форм, движение,
  нативные `details`, рамка карточки курса, фокус на жёлтом, ink-тариф без бейджа, hero на
  существующих обложках, высота шапки 124, галочки тарифа по контрасту, H1 на узких
  экранах, отступ по якорям только `scroll-padding-top`, контентные секции, иллюстрации в
  секциях, группы FAQ, `mailto:` в текстах).
- После доработок 2026-12-30 число H2 и состав блоков изменились на `/courses/`,
  `/pricing/`, `/faq/`, `/about/`, `/mentors/`, `/contacts/` и в секциях главной; H1,
  title и description переписаны (см. `docs/seo/descriptions.md`), палитра, шапка, футер и
  сетки не менялись.
