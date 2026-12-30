# Design

## Context

- Проект `/home/w1do/projects/course`: Astro 6 (static), TypeScript strict, Tailwind CSS 4,
  React 19, TanStack Query, zod, FSD с `scripts/check-fsd.mjs`; 14 статических страниц
  (главная, каталог, 6 курсов, тариф, FAQ, о школе, преподаватели, контакты, 404).
- Эталоны MyStudy — `/tmp/mystudy/*.html`, `main.css`, `bootstrap.min.css`, JSON-замеры
  1440×900 и 390×844 (вне репозитория); preference `Frontends/Landing/mystudy` — источник
  ограничений (радиусы ≥14px, мягкие тени, без glassmorphism, без чужих фото/логотипов/
  отзывов/рейтингов, доступность, SEO, бюджеты, LHCI).
- Действующие capabilities `course-frontend`, `seo-course-site`, `course-content` (change
  `front-ai-kursov-na-astro-react-seo-karkas-i-dizain-113`) сохраняются; редизайн уточняет
  визуальную реализацию и не отменяет их.
- Реальные данные AiCRAFT (проверены по `src/content/*`): 7 направлений, 6 курсов, 24 урока,
  ровно один курс в каждом из 6 первых направлений и ни одного в `prompts`, подписка
  2 500 ₽/мес, первый урок каждого курса бесплатно, контакты `info@aicraft.agency`,
  `partners@aicraft.agency`, `offer@aicraft.agency`, Telegram, «Удалённая работа по всей
  России», реквизиты самозанятой; FAQ — 49 уникальных вопросов (6 общих + категорийные +
  курсовые). `mentors`, `reviews`, `articles` пусты — источник нейтральных блоков.

## Фактические решения

### Токены, шрифты, база

- Тема `mystudy-light` в `src/shared/theme/manifest.ts` и `src/styles/global.css`: белый
  фон, `foreground #111111`, `primary #56755e` (hover `#111111`, active `#3f5547`),
  `secondary/muted #f1f1f1`, `muted-foreground #555555`, `accent #eaf4ef`, `highlight/
  mint #f0fbf8`, `mint-soft #edf7f2`, `band #1f3329`, `ring #618169`, `border #e5e5e5`,
  `input #7a827d`.
- Inter вместо Hanken Grotesk: два локальных woff2 — `inter-cyrillic.woff2` (18 084 Б) и
  `inter-latin.woff2` (49 084 Б), `font-display: swap`, `unicode-range`, preload обоих в
  `BaseLayout`, fallback `Inter Fallback` на Arial. Причина: у Hanken Grotesk нет кириллицы,
  бюджет — 2 woff2.
- Типографика: hero 80/115% 500, H2 48/58 600, H3 24/30 600, lead 20/1.4, body 16/28,
  small 14/1.45; H1 внутренних 48/600 (≤470 — 40). Дополнительно CSS-классы `.type-hero/
  .type-h2/.type-h3/.type-lead` с медиа-переопределениями 80→60→45→38 и т. п.
- Контейнер 1320px, боковые поля 12px; отступы секций 120px, ≤1199 — 100px, ≤991 — 80px;
  радиусы 14/18/23/30/40px (минимум 14px), обложка 20px, пилюли 100px/9999px.
- `#56755e` для текста, ссылок и кнопок: 5.12:1 на белом, 4.84:1 на мяте; `#618169` на
  белом даёт 4.33:1 и оставлен для `ring`, фона карточки направления, графика и OG-акцента.
- Тени: в манифесте `soft` `0 8px 24px rgb(17 17 17 / 0.08)` и `card`
  `0 2px 8px rgb(17 17 17 / 0.04)`; в компонентах есть локальные значения (карточка деталей
  курса 0 1px 14px/0.12, таб-бар 10px 4px 30px/0.2, карточки hero 12/28 и 18/40px при 0.10).
  `backdrop-filter` отсутствует; фактические значения зафиксированы в
  `docs/design/theme.md`.

### Шапка и футер

- **Главная:** плавающая зелёная шапка `SiteHeader variant="floating"` — полоса 88px (≤1199 —
  52px, radius 16), логотип `logo-aicraft-480.png`, меню «Курсы» с 7 направлениями, поиск-
  ссылка 47×47, CTA «Выбрать курс» — `h-12` (48px); при `scrollY > 250` шапка фиксируется
  (72px, радиус 0, фон `primary`). Промо-полосы на главной нет.
- **Внутренние страницы:** два яруса — промо min-h 45px (фон `primary`, текст 16/600,
  бейдж 29px radius 10) + основной ряд 88px (sticky при скролле, компоновка
  `is-compact`), высота 134px (≤575 — 140px); логотип `logo-aicraft-dark.png`, меню
  «Категории» с 7 направлениями, навигация, поиск-ссылка 47×47, CTA `size="pill"` 62px,
  мобильное меню при ≤1199.
- Мобильное меню — `MobileMenu` на `<details>` со скриптом: focus trap, блокировка
  прокрутки `body`, Escape с возвратом фокуса, клик вне, закрытие по ссылке,
  `aria-expanded` и `aria-label`; в обеих шапках обёртка скрывает его на ≥1200
  (`min-[1200px]:hidden`). Десктопное меню — `details[data-header-menu]` со скриптом
  (одно открыто, Escape, клик вне). Это не React-острова.
- Футер: мятный `bg-footer-mint`, `border-top: 5px solid primary`, 4 колонки (бренд +
  описание + почта, «Полезные ссылки» 5, «Разделы» 3, контакты), padding 80px и 100px с
  `min-[1200px]`, заголовки 20/700, ссылки с hover-сдвигом 5px, нижняя строка `py-[25px]` с
  линией; формы подписки нет — реальная почта и Telegram.

### Главная (index-2.html)

Порядок: hero-3 → категории → курсы → о школе → счётчики → преподаватели → шаги →
тёмная CTA-полоса → преимущества → отзывы → новости.

- **Hero-3:** `bg-hero-rays` (`#f0fbf8` + лучи), `pt-[210px]` (≤1199 — 150, ≤575 — 104),
  белая волна внизу, сетка 2 колонки с ≥992; eyebrow-пилюля 40px, H1 80/500, лид 20px,
  CTA-пилюля 62px «Выбрать курс» → `/courses/`; справа `hero-robot.svg` (раскрашенная и
  обрезанная копия `ai-assistant.svg`), карточка графика `HeroLessonsChart` («Уроков в
  курсах», 24 урока) и бейдж «24 урока»; чужих фото и цифр нет.
- **Направления:** `scroll-rail` с `snap-x`, 7 карточек 201×237, padding 29, radius 16,
  7 тонов (первый `#56755e`, остальные из референса + `#7A518F` для седьмого), иконка 40px
  с CSS-фильтром, H3 22/600, номер-круг 30px; ≤575 — 2 карточки в ряд; прокрутка с
  клавиатуры (`tabindex="0"`).
- **Курсы:** 6 `CourseCard` в 1/2/3 колонки, обложка `aspect-[414/236]` radius 20,
  нижний блок `secondary` (`#f1f1f1`), цена 20/700 + `/мес`, уроки/длительность, «Первый
  урок бесплатно», CTA `size="sm"` 44px; hover — рамка `#d5ded7`, тень и zoom 1.05;
  кнопка «Все курсы (6)».
- **О школе:** `bg-hero-rays`, split 6/6, коллаж из `scene-about-web-designing.svg`,
  `scene-about-app-development.svg`, `scene-about-machine-learning.svg` (без фото людей),
  3 пункта с точками 12px, CTA «Подробнее о школе».
- **Счётчики:** 5 значений — 6 курсов, 7 направлений, 24 урока, 2 500 ₽/мес, 0 ₽ первый
  урок; число 60px (≤1199 — 45), точки, pill-подпись 34px; сетка 1/2/3/5.
- **Преподаватели:** нейтральный блок `TeachersSection` — панель max-w 960, иконка 80/96px,
  текст «Имена, регалии и фотографии…», CTA «Подробнее» → `/mentors/`.
- **Шаги:** `id="steps"`, 4 круга 420px при ≥1400 (пастель `#f0fbf8/#f3f5f4/#f5f0ff/#f1eee3`,
  пунктирное кольцо, нахлёст −123px), ниже 1400 — карточки 1/2/3, radius 16.
- **CTA-полоса:** `CtaSection` на `bg-band` — сетка 7 реальных направлений pill-плашками
  с иконками (1/2/3 колонки, высота 64/100px), заголовок, текст, кнопка `variant="highlight"`
  62px; без логотипов партнёров.
- **Преимущества:** split 6/6, `color-app-development.svg`, круглая плашка 193px
  «24 урока», 5 pill-пунктов 70px (≤1399 — 55px), иконка-галочка.
- **Отзывы:** нейтральная панель `bg-secondary` radius 23 с текстом и кнопками «Выбрать
  курс» / «Все вопросы и ответы»; без звёзд, имён и рейтингов.
- **Новости:** нейтральная панель `bg-secondary` с текстом «Статьи и новости появятся здесь
  позже…» и теми же ссылками; блога нет.
- Секций тарифа, FAQ и ролей на главной нет; ссылки на тариф и FAQ — в шапке, футере и
  нейтральных блоках.

### Каталог (courses.html)

- `PageHero` с H1 48/600 (≤470 — 40), `min-h-[444px]` / ≤767 — 407, `bg-hero-rays`,
  `pt-[200px]`, крошки под H1.
- `Section` → контейнер с сеткой `lg:grid-cols-[416px_minmax(0,1fr)]`: в DOM контент идёт
  первым (`lg:order-2`), сайдбар — вторым (`lg:order-1`; на мобильном контент выше).
- Контент: скрытый H2, `CatalogSearch` — счётчик `[data-catalog-count]` («Показано 1–6 из 6
  курсов» через `catalogCountLabel`) и GET-форма поиска 367×50 (`q`); `CatalogGrid` — 6
  карточек (1 колонка на `lg` 1024–1279, 2 — на `md` и `xl`), `[data-catalog-empty]`.
- Сайдбар: `CatalogFilter` (`client:visible`) — три панели `#F3F5F4` radius 18, padding
  24/32/36/40: поиск (`q`, кнопка 66px), «Направления» (все + 7, радио-строки 48px),
  «Уровень» (все + 3), сброс. Форма `method="get" action="/courses/"`, поля `q`,
  `category`, `level`.
- Общая логика — `state.ts`: `readCatalogState`, `filterCourses`, `syncCatalogUrl`,
  `dispatchCatalogState` (`catalog:state`), `applyCatalogDom`. `CatalogSearch` использует
  тот же `state.ts` через inline JSON и лёгкий скрипт; остров — TanStack Query с ключом
  `['courses', { q, category, level }]`, `staleTime` 300000, `refetchOnWindowFocus: false`.
- `SeoSection` с SEO-текстом после каталога. Секций тарифа, FAQ и CTA нет.
- `?category=prompts` показывает пустое состояние (курса в направлении нет).

### Страница курса (courses-details.html)

- `PageHero` с H1 = названием курса (SEO-контракт), лид — `summary`, крошки «Главная →
  Каталог → курс».
- `CourseHero`: обложка `aspect-[414/236]` (≥768 — `aspect-[1296/725]`), radius 18,
  `cover-*.svg`, eager/high priority; сетка 8/4: слева категория pill `#f2f4f7`, H2
  28/36px, `CourseTabsNav`, панели; справа карточка деталей с `lg:-mt-20` (80px), `mr-5`,
  radius 14, padding 30/24 и 40/24 при `xl`, тень 0 1px 14px/0.12, 5 фактов (уровень,
  уроков, длительность, формат, первый урок), кнопки «2 500 ₽/мес» и «Оформить подписку»
  на `/pricing/`, примечание про первый урок; share-иконок нет.
- `CourseTabsNav`: radius 14, border, та же тень, padding 14/30, gap 30/50, ссылки 16/500,
  активная — `primary` с подчёркиванием 2px; якоря `info`, `program`, `instructors`,
  `reviews`, все панели в HTML.
- `info`: описание, `seoText`, FAQ курса (`FaqAccordion`, первый открыт); `program`:
  `LessonItem`; `instructors` и `reviews` — нейтральные блоки. Отдельных FAQ и CTA после
  related нет; `RelatedCoursesSection` — до 3 карточек.

### Внутренние страницы

- **`/pricing/`:** `PageHero` + одна `PlanCard` max-w 560 (radius 18, `bg-secondary`
  `#f1f1f1`, padding 24/40×36, цена 60/500 `primary` (≤1199 — 40), кнопка 100% 62px,
  заголовок «Что входит в подписку», 4 пункта с галочками, примечание). Трёх планов,
  «Popular», FAQ и CTA нет.
- **`/faq/`:** `PageHero` + `FaqSection` max-w 1080 со скрытым H2; `FaqAccordion` из 49
  вопросов, первый открыт; блоки border `rgba(22,51,59,.1)`, padding 25/20 и 28.5/25,
  gap 17, вопрос 24/600, иконка-круг 35px, активный блок `#56755e` с белым текстом;
  CTA нет. Блок и `summary` — radius 14px.
- **`/about/`:** `PageHero` + `AboutContent`: split 6/6 с `color-web-designing.svg` и
  вкладками на radio («О школе», «Обучение», «Доступ»), счётчики (5), 3 карточки «Навыки и
  проекты», блок преподавателей со ссылкой на `/mentors/`, затем слот `CtaSection` (тёмная
  полоса с 7 направлениями). Отзывов, новостей и карточек команды нет; `about.cta` удалён.
- **`/mentors/`:** `PageHero` + `MentorsNotice` (панель max-w 960, иконка 120px, честный
  текст, кнопки «Выбрать курс» и «Задать вопрос»); портретов и имён нет.
- **`/contacts/`:** `PageHero` + `ContactsContent`: карточка помощи 7 колонок с кнопками
  «Написать на почту» (`mailto:info@aicraft.agency`) и «Написать в Telegram», ссылками и
  иллюстрацией; карточка «Способы связи» 5 колонок (3 почты, Telegram, адрес); карточка
  «Реквизиты» на всю ширину (1/2/4). Карточки border `#e0e5eb`, radius 14, padding
  24/18 и 32/40/39, заголовки 23/30, иконки 50×50. Формы нет — отправлять некуда.
- **`/404/`:** `PageHero` с H1 «Страница не найдена» и крошками; `Section` с H2 «404»
  100/130/140/350px, лидом и кнопкой «На главную»; `noindex,follow`, не в sitemap, OG
  `notFound.png`.

### Контент, нейтральные блоки и запреты

- Фактические данные AiCRAFT не переписываются; добавлены только нейтральные UI-подписи
  (`categoriesLabel`, `shownCourses`, `ofCourses`, `aboutTab*`, `writeEmail`,
  `firstLessonFreeNote` и др.).
- На `/pricing/` в контенте остались `hero` и секция `pricing-details` (`pricing`, `faq`,
  `cta` и helper `pricingFaq` удалены); поле `pricing` убрано из `PageContent`, на главной
  остаётся только `faq` (не рендерится). Из `UiCopy` удалён 31 неиспользуемый ключ (включая
  `courseEyebrow`, `languageLabel`, `languageValue`, `accessLabel`), осталось 91 поле;
  `StepsSection` и `CtaSection` не принимают проп `ui`. Данные `roleTracks` удалены
  полностью.
- Нейтральные блоки: преподаватели на главной и `/about/`, отзывы и новости на главной,
  преподаватели и отзывы на курсе, `/mentors/`, пустой каталог. Они сохраняют ритм и
  геометрию секций, но не содержат имён, фото, отзывов, рейтингов, звёзд, статей, видео и
  чужих логотипов.
- Запрещено: `AggregateRating`/`Review` в JSON-LD; звёзды и численные рейтинги; имена и
  фото людей из MyStudy; логотипы партнёров; цены и цифры MyStudy; тексты MyStudy; внешние
  изображения, шрифты, CDN; эмодзи; glassmorphism; `backdrop-filter`.
- FAQ курса остаётся видимым в `info`; FAQPage JSON-LD соответствует HTML; на `/faq/` —
  49 вопросов (≥ 20 требуемых `seo:check`).

### Техническая архитектура и ограничения

- Astro static, TypeScript strict, Tailwind CSS 4, React 19 + TanStack Query только для
  `CatalogFilter` (`client:visible`), zod, FSD-слои `shared`, `entities`, `features`,
  `widgets`, `layouts`, `pages`; проверка `scripts/check-fsd.mjs` (текущий прогон —
  `FSD OK: 168 файлов`).
- Новых тяжёлых зависимостей нет (Swiper, GSAP, jQuery, Bootstrap JS, icon-библиотеки не
  подключаются). Ленты — CSS scroll-snap, аккордеон — нативные `details/summary`, табы
  курса — якоря, вкладки `/about/` — radio + CSS `:has()`, мобильное меню — `details` +
  скрипт.
- Компоненты: 53 папки, 56 файлов `.astro`/`.tsx` + 2 `layouts` = 58 файлов, 57
  уникальных имён; `kit` — 57 записей и 57 имён (совпадение один в один). У всех 53 папок
  `index.ts`; `CatalogSearch`, `HeroLessonsChart`,
  `AboutSection`, `CountersSection`, `TeachersSection`, `TestimonialsSection` добавлены;
  `CourseFacts`, `RoleTrackCard`, `StatCard`, `ContactChannels`, `RoleTracksSection`,
  `Card`, `IconBadge`, `FeatureCard` и неиспользуемые примитивы удалены. `Button` —
  в `CatalogFilter` и `LinkButton` (`buttonVariants`), `Badge` — в `LessonItem`.
- SEO/JSON-LD: Organization, WebSite + SearchAction, BreadcrumbList, ItemList, Course,
  FAQPage; `aggregateRating`/`review` запрещены; `check-seo` требует один H1 и первый H1,
  `id="steps"` на главной, `info/program/instructors/reviews` на курсе, `data-course-slug`
  в каталоге, FAQPage ≥ 20 на `/faq/`, sitemap без `/404/`, `noindex,follow` на 404.
- Доступность: контраст текста ≥ 4.5:1, крупного ≥ 3:1, элементов управления ≥ 3:1; видимый
  focus-visible; skip-link; alt/aria; один H1; цели 44px (`Button size="sm"` — 44px, ссылки
  и футер — `min-h-11`, мобильное меню `size-11`/`min-h-12`); FAQ-блоки — radius 14px;
  единственное исключение — текстовая ссылка значения в `ContactChannel` (`min-h-6`, 24px);
  reduced motion.
- Бюджеты: JS первого экрана ≤ 70 КБ gzip, CSS ≤ 50 КБ, первый экран ≤ 500 КБ, ≤ 2 woff2;
  только локальные ресурсы; `scripts/check-budget.mjs` и `lighthouserc.json` не ослаблены.
- `src/shared/theme/manifest.ts` не импортируется в рантайме; токены дублируются в
  `global.css` вручную. `kit.usedIn` пересобраны по фактическим импортам и соответствуют
  коду; синхронизация остаётся ручной.

## Осознанные отклонения от эталона

1. Интерфейс на Inter, не Hanken Grotesk (кириллица, 2 woff2).
2. `#56755e` для текста, кнопок и карточки направления (AA); `#618169` — декор, `ring`,
   графика.
3. Радиусы от 14px (в референсе 4–12px).
4. Нет чужих фото, логотипов, рейтингов, отзывов, имён; используются локальные SVG и
   нейтральные панели.
5. Один тариф вместо трёх планов и «Popular».
6. Нет формы контактов (нечего отправлять); на `/contacts/` — mailto и Telegram.
7. Главная — плавающая зелёная шапка, внутренние — два яруса.
8. 7 направлений в ленте и 7-я карточка с собственным тоном.
9. Body 16/28 на мобильном вместо 14px.
10. Тени компонентов 28–40px blur (при opacity 0.10–0.20) выходят за прежний лимит 24px.
11. На `/about/` нет отзывов/новостей/команды; CTA-полоса стоит после блока преподавателей.
12. На главной нет секций тарифа, FAQ и ролей; FAQ курса — внутри `info`; `roleTracks`
    удалены из контента.

## Проверки и приёмка

- Документация и манифест синхронизированы: `docs/design/{theme,recipe,kit,assets,
  mystudy-audit}.md`, `README.md`, `ARCHITECTURE.md`, `STRUCTURE.md`, `MAP.md`.
- `npm run lint`, `typecheck`, `build`, `seo:check`, `budget` и `lhci` пройдены. LHCI на
  итоговом коде: 13 URL × 3 прогона, performance ≥ 0.98, accessibility/best-practices/SEO
  1.0, LCP ≤ 2026 мс, CLS 0.
- Независимое ревью (Qwen) проведено дважды: первый раз — 9 замечаний, из них график в hero
  признан намеренным; второй раз — 8 из 9 пунктов приняты, последний (неиспользуемые ключи и
  пропсы) исправлен и подтверждён проверками, третьего ревью не было.
- Скриншоты 1440×900 и 390×844 сделаны, но не для всех 14 маршрутов; полный набор,
  посекционная сверка и пользовательская приёмка остаются открытыми (пункты 11.6, 12.x,
  13.4 `tasks.md`).
- Аудит «эталон → у нас → статус → причина» — `docs/design/mystudy-audit.md`; на 2026-12-30
  он составлен по коду, без браузерных замеров и скриншотов.

## Risks / Trade-offs

- **Конфликт 1:1 с MyStudy и запрет фейков.** Без чужих людей, логотипов, отзывов и цифр
  часть секций заменена нейтральными панелями; они сохраняют ритм и геометрию, но
  отличаются от эталона по содержанию. Митигация — честные тексты, реальные факты AiCRAFT и
  фиксация в аудите.
- **Вес и Lighthouse.** Hero/about/choose-us с крупными SVG могут утяжелить первый экран.
  Митигация — локальные SVG, явные размеры, eager/high только у hero и обложки, 2 woff2,
  CSS-анимации; `budget` и `lhci` пройдены.
- **SEO при смене структуры.** Перенос H1 во внутренние PageHero, H2 курса в слот, FAQ
  курса в `info`, удаление секций с главной/каталога/страниц. Митигация — один H1,
  `FAQPage` по видимому HTML, `id="steps"`, `data-course-slug`; `seo:check` пройден.
- **Контраст и доступность.** `#618169` не для обычного текста; цели 44px и FAQ radius 14px
  выполнены; исключение — текстовая ссылка значения в `ContactChannel` (`min-h-6`, 24px).
- **Манифест не подключён.** Токены дублируются в CSS, `kit.usedIn` синхронизирован;
  синхронизация остаётся ручной.

## Migration Plan

1. Токены, Inter, `global.css`, манифест и `recipe` обновлены; документация темы и рецепта
   синхронизирована.
2. Шапка (floating на главной, два яруса на внутренних), футер и мобильное меню собраны;
   футер без формы подписки.
3. Главная, каталог, страница курса и внутренние страницы пересобраны по эталонным
   паттернам; неиспользуемые компоненты и секции удалены.
4. Контент: добавлены только нейтральные UI-подписи; фактические данные не менялись;
   удалён 31 неиспользуемый ui-ключ, поле `pricing` из `PageContent` и проп `ui` у
   `StepsSection`/`CtaSection`.
5. Кит, документация и аудит обновлены; `kit.usedIn` синхронизирован, FAQ radius, цель
   44px, `roleTracks`, `Card`/`IconBadge`/`FeatureCard` и видимость меню исправлены.
6. Проверки lint/typecheck/build/seo/budget/LHCI пройдены; ревью проведено дважды (см.
   выше). Дальше: ручные проверки, полный набор скриншотов 1440/390, сверка секций и
   пользовательская приёмка (пункты 11.6, 12.x, 13.4 `tasks.md`).
