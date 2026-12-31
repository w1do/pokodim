# Архитектура

Документ описывает фактическое состояние репозитория на 2026-12-30: статический сайт курсов
ПоКОДим.РФ, контент-слой, SEO-каркас, острова, дизайн-систему, проверки и ограничения.

## 1. Назначение и границы

- Публичный сайт курсов ПоКОДим.РФ: позиционирование, каталог, страницы шести курсов, тарифы,
  FAQ, о школе, руководитель (Денис Митрофанов), контакты, 404.
- Только фронтенд: нет бэкенда, API приложения, авторизации, личного кабинета, оплаты, LMS и
  видеоплеера. Нет страниц уроков и блога.
- Контент хранится в типизированном слое `src/content/` и отдаётся через
  `ContentRepository`; предусмотрен HTTP-адаптер `/api/v1/content/*`, но CMS не подключена.
- Сборка статическая: все страницы и метаданные генерируются на этапе `npm run build`.
- Ассеты, шрифты и иконки локальные; внешние CDN не используются.

## 2. Стек и версии

| Компонент | Версия | Примечание |
|---|---|---|
| Astro | 6.4.8 | `output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'` |
| `@astrojs/react` | 5.0.7 | React-остров `CatalogFilter` |
| React / React DOM | 19.3.1 | Только в острове `CatalogFilter` |
| TypeScript | 5.9.3 | `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride` |
| Tailwind CSS | 4.3.5 | Через `@tailwindcss/vite`, без `tailwind.config` |
| `@tanstack/react-query` | 5.109.0 | Только в `CatalogFilter` |
| zod | 4.6.7 | Валидация контента и ответов CMS |
| Radix UI | Slot 1.5.6, Label 2.1.23 | Button `asChild`, Label; других Radix-пакетов в зависимостях нет |
| sharp | 0.34.5 | Прямая зависимость: PNG-OG-карточки из SVG |
| `@lhci/cli` | 0.18.0 | Lighthouse CI |
| Vite | 7.3.8 | Транзитивно через Astro/Tailwind |
| ESLint / Prettier | 9.39.5 / 3.10.3 | Flat config, `eslint-plugin-astro`, React Hooks |
| Node.js | `>=22.19.0` | `engines` в `package.json`; CI ставит Node 22 |

`astro.config.mjs`: `site: process.env.SITE_URL || 'https://xn--d1aiekgbe.xn--p1ai'`, алиас `@` → `src`,
React-интеграция и Tailwind Vite-плагин. `tsconfig.json` наследует `astro/tsconfigs/strict`.

## 3. Сборка и статическая генерация

- `npm run build` создаёт 14 HTML-страниц: 7 обязательных маршрутов, 6 курсов и 404, а также
  `/sitemap.xml`, `/robots.txt` и 14 OG-карточек PNG (`/og/*.png`).
- Все данные для страниц читаются на этапе сборки: `getContentRepository()` в frontmatter
  Astro-страниц и `getStaticPaths`.
- `src/pages/*.astro` — тонкие маршрутные файлы; композиции лежат в `src/pages/_views/`
  (каталог с `_` не становится маршрутом).
- `trailingSlash: 'always'` и `build.format: 'directory'`: канонические URL заканчиваются
  на `/`, ссылки и sitemap следуют той же политике.
- `inlineStylesheets: 'auto'`: часть CSS может инлайниться в HTML, остальное — в `_astro/`.
- Контент-изменения требуют пересборки: runtime-запросов к CMS нет.
- `src/middleware.ts` для ответов с `content-type: text/html` прогоняет HTML через
  `protectHyphenatedWords` (`src/shared/lib/typography.ts`): короткие дефисные слова
  оборачиваются в `<span class="whitespace-nowrap">`, чтобы не рвались переносом; `a`,
  `code`, `script`, `style` и другие служебные элементы пропускаются. Сборка от него не
  зависит.

## 4. FSD-слои и импорты

Каталоги: `src/shared`, `src/entities`, `src/features`, `src/widgets`, `src/layouts`,
`src/pages`, `src/content`.

| Слой | Фактическое содержимое | Разрешённые зависимости |
|---|---|---|
| `shared` | UI-примитивы, конфиг маршрутов и сайта, утилиты, контент-API, SEO-билдеры, тема/рецепт/кит | Внутри `shared` |
| `entities` | Карточки и элементы домена: курс, категория, тариф, FAQ, урок, шаг, контакт, отзыв, SEO-текст | `shared` |
| `features` | Каталог (`CatalogFilter` + `CatalogSearch` + `state.ts`), мобильное меню, якорные табы курса, FAQ-аккордеон | `shared`, `entities` |
| `widgets` | Секции страниц: шапка, футер, hero, каталог, программа курса, CTA и др. | `shared`, `entities`, `features` |
| `layouts` | `BaseLayout`, `PageLayout` | `shared`, `widgets` |
| `pages` | Маршрутные файлы и `_views` | Все нижние слои |

Наблюдения о границах:

- Границы проверяет `scripts/check-fsd.mjs` (`npm run check:fsd`; вызывается также из
  `npm run lint`): запрещён импорт слоя выше своего, в `entities`/`features`/`widgets`
  запрещены импорты из другого слайса; внутри `shared`, `layouts` и `pages` импорты между
  файлами допустимы. Результат прогона фиксируется при проверке задачи.
- После редизайна #114 удалены неиспользуемые сущности и виджеты: `CourseFacts`,
  `RoleTrackCard`, `StatCard`, `ContactChannels`, `RoleTracksSection`, `Card`, `IconBadge`,
  `FeatureCard`, а также `Divider`, `Field`, `ImageFrame`, `LinkArrow`, `StatItem`,
  `TagList`, `VisuallyHidden`. Данные `roleTracks` и
  упоминание блока ролей в SEO-тексте каталога тоже удалены.
- Компонентов теперь 58 папок, 70 файлов `.astro`/`.tsx` в слоях и 2 файла `layouts` =
  72 файла, 71 уникальное имя компонентов (в `kit` к ним добавлена утилита `Heading`):
  `shared/ui` — 17 папок (18 файлов: `Icon` в двух реализациях, `FramedImage`, `TitleParts`
  и утилита `splitTitle` в `heading`), `entities` — 10 папок (12 файлов, `mentor-card` —
  3 компонента), `features` — 4 папки (5 файлов: `CatalogFilter` и `CatalogSearch` в одной
  папке), `widgets` — 27 папок (35 файлов: `content-sections` — 9 компонентов). Публичный
  вход `index.ts` есть у 57 из 58 папок (нет у `shared/ui/framed-image`); Astro-компоненты
  реэкспортируют `default`, React-примитивы — именованные экспорты. `layouts` — два файла слоя без папок и
  `index.ts`. Часть импортов идёт напрямую к `.astro`-файлу; это не нарушение FSD, скрипт
  проверяет слой и слайс, а не способ импорта. `shared/ui/icon/index.ts` экспортирует
  React-реализацию `Icon` (в разметке не используется), Astro-версия импортируется из
  `Icon.astro`. `Button` в разметке не используется, его `buttonVariants` — в
  `LinkButton`; `Badge` — в `LessonItem`; `Input` и `Label` экспортируются, но разметкой
  не используются. Не используются текущими страницами виджеты `AboutContent`,
  `ContactsContent`, `MentorsContent` (с `LeadMentorProfile`) и `SeoSection`.

## 5. Маршруты и `getStaticPaths`

| Маршрут | Файл | Данные |
|---|---|---|
| `/` | `src/pages/index.astro` → `_views/HomePage.astro` | `site`, `pages`, `courses`, `categories`, `pricing`, `mentors`, `reviews`; JSON-LD `Organization`, `WebSite`, `FAQPage` (4 вопроса `homeFaq`) |
| `/courses/` | `src/pages/courses/index.astro` → `_views/CoursesPage.astro` | `site`, `pages`, `courses`, `categories`, `pricing`; `CatalogSearch` + `CatalogFilter`; `ContentSections` (сравнение, тексты, FAQ); JSON-LD `BreadcrumbList`, `ItemList`, `FAQPage` (3 вопроса секции) |
| `/courses/[slug]/` | `src/pages/courses/[slug].astro` → `_views/CoursePage.astro` | `getStaticPaths` вызывает `repository.listCourses()` и возвращает 6 слагов; FAQ курса и секций объединяет `mergeFaqQuestions`; JSON-LD `BreadcrumbList`, `Course`, `FAQPage` |
| `/pricing/` | `src/pages/pricing.astro` → `_views/PricingPage.astro` | `pricing` (два тарифа), `pages` (`sections`: сравнение, карточки, групповые тексты, FAQ, финальный CTA); JSON-LD `BreadcrumbList`, `Service` с `Offer`, `FAQPage` (3 вопроса секции) |
| `/faq/` | `src/pages/faq.astro` → `_views/FaqPage.astro` | `repository.listFaq()` — 20 вопросов, 5 групп по полю `group`; JSON-LD `BreadcrumbList`, `FAQPage` |
| `/about/` | `src/pages/about.astro` → `_views/AboutPage.astro` | `pages`, `courses`, `categories`, `pricing`, `mentors`; `PageHero` + `CountersSection` (5 значений) + `ContentSections` (слот `mentor` на `about-team`) + `CtaSection`; JSON-LD `BreadcrumbList`, `FAQPage` (3 вопроса секции) |
| `/mentors/` | `src/pages/mentors.astro` → `_views/MentorsPage.astro` | `site`, `pages`, `mentors`; `ContentSections` (профиль, подход, курсы, ссылки) + `CtaSection`; JSON-LD `BreadcrumbList`, `Person` |
| `/contacts/` | `src/pages/contacts.astro` → `_views/ContactsPage.astro` | `site`, `pages` (`sections`: карточки каналов и реквизитов, текст, финальный CTA); JSON-LD `BreadcrumbList` |
| `/404/` | `src/pages/404.astro` → `_views/NotFoundPage.astro` | `noindex,follow`; JSON-LD `BreadcrumbList`; в sitemap не входит |
| `/og/[slug].png` | `src/pages/og/[slug].png.ts` | `getStaticPaths`: 8 статических slug (`home`, `courses`, `pricing`, `faq`, `about`, `mentors`, `contacts`, `notFound`) + 6 `course-<slug>` |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | `APIRoute`; 13 URL (без 404 и `noindex`) |
| `/robots.txt` | `src/pages/robots.txt.ts` | `APIRoute`; `Allow: /` и абсолютный `Sitemap` |

Особенности композиции (после редизайна в стиле Framo, #116):

- Шапка одна на всех маршрутах — `SiteHeader` (topbar 48 на `stage` + navbar 76 на `card`,
  sticky). Меню «Курсы» — выпадающее на
  `details`; мега-меню нет (решение владельца от 2026-12-30).
- Главная рендерит 13 секций в порядке: `HeroSection` (сцена-лента из 6 обложек,
  `.custom-key`, стикеры, пауза 44px), `CategoriesSection`, `FeaturedCoursesSection`,
  `AboutSection` (3 пункта с иллюстрациями), `CountersSection` (ink-панель с
  `heading={page.counters}`: H2 «Школа в цифрах», 4 значения — 6 курсов, 7 направлений,
  24 урока, 320 минут), `TeachersSection` (карточка Дениса Митрофанова), `StepsSection`
  (`id="steps"`, 4 шага с иллюстрациями, жёлтая точка и CSS-счётчик), `FeaturesSection`
  (иллюстрация в левой колонке, 4 пункта, стикер «24 урока»), `PricingSection`
  (2 карточки 1 199/4 999 ₽/мес), `TestimonialsSection` (стена 6 черновых примеров с
  меткой «Пример отзыва»), `FaqSection` (4 вопроса `homeFaq`, `name="faq"`, первый открыт,
  иллюстрация `hero-robot.svg`), `NewsSection` (нейтральный callout), `CtaSection`
  (жёлтая панель). Фоны соседних секций различаются:
  `#f7f5ff`/`#ffffff`/`#e7e3ff`; футер `#f7f5ff`. `SeoSection` не используется на текущих
  страницах.
- Каталог: `PageHero`, `Section` (`#ffffff`) с `CatalogFilter` (`client:visible` —
  pill-фильтры «Направления»/«Уровень» и сброс), `CatalogSearch` (счётчик + GET-форма),
  `CatalogGrid` (сетка 1/2/3), затем `ContentSections`: `compare` «Шесть курсов:
  сравнение программ», `text` «Как выбрать курс по ИИ» (иллюстрация
  `color-machine-learning.svg`), `text` «Как проходит обучение», `text` «Сколько стоит
  обучение» (иллюстрация `scene-about-app-development.svg`), `faq` «Частые вопросы о
  выборе курса» (3 вопроса). Сайдбара 416px и `SeoSection` нет, отдельных тарифов и CTA
  в каталоге нет. Счётчик каталога — `catalogCountLabel` (`Показано 1–6 из 6 курсов`).
- Страница курса: `PageHero` (H1 — название курса), `CourseHero` (обложка 4:3/16:7 radius
  42, сетка 12: контент 8 и sticky-карточка деталей 4 без нахлёста, 5 фактов `dl`, цена,
  слот с категорией, pill-табами и панелями `info`/`program`/`instructors`/`reviews`),
  затем `RelatedCoursesSection` (до 3 карточек на `#e7e3ff`). FAQ курса находится внутри
  `info`; описание и `ContentSections` в режиме `embedded` (секции `text`/`cards`/
  `compare`, картинки над текстом), затем FAQ курса; блок отзывов нейтральный; отдельных
  FAQ/CTA после похожих курсов нет.
- `/about/`: `PageHero` с декоративным медиа `color-web-designing.svg`, `CountersSection`
  (5 значений, без заголовка), `ContentSections` (7 блоков: 5 `text` с картинками и
  `LeadMentorCard` в медиа-слоте на `about-team`, `cards` «Чему учим» с 6 курсами, `faq`
  «Вопросы о школе» из 3 вопросов), `CtaSection`. Отзывов и новостей нет.
- `/contacts/`: `ContentSections` — `cards` «С чем помочь и куда писать» (4 канала с
  иконками, почта в `mailto:`), `cards` «Реквизиты исполнителя» (3 карточки), `text`
  «Остались вопросы о курсах», затем `CtaSection` из финальной секции `contacts-cta`;
  формы нет.
- `/pricing/`: `PricingSection` с двумя карточками `PlanCard` (light и ink) и
  `ContentSections` — `compare` «Чем тарифы отличаются», `cards` «Что входит в подписку за
  1 199 ₽ в месяц», три `text` с `group: 'pricing'` (сетка карточек через
  `ContentTextGroup`), `faq` «Вопросы перед оплатой» (3 вопроса), затем `CtaSection` из
  финальной секции `pricing-cta`.
- `/faq/`: `FaqSection` с 20 вопросами, распределёнными по 5 группам `group` (H2 групп и
  nav pill-ссылки), `name="faq"`, первый открыт, иллюстрация `hero-robot.svg`.
- `/mentors/`: `ContentSections` (4 блока: `text` с портретом, `text`, `cards` с 6
  курсами, `text` со ссылками) и `CtaSection`. `/404/`: центрированный `PageHero`,
  декоративная цифра «404» Unbounded и pill-«На главную».
- Направление «Промпт-инжиниринг» есть среди категорий, но курса в нём нет; фильтр
  `?category=prompts` показывает пустое состояние.

## 6. Контент-слой

### Типы и данные

`src/shared/api/content/types.ts` — строгие модели: `SiteSettings` (бренд, навигация,
`promo`, `footerNav`, `footerSections`, контакты, `UiCopy`), `SeoMeta`, `PageContent`
(`hero`: `eyebrow?`, `title`, `titleAccent?`, `titleNowrap?`, `lead`; `categories`, `courses`, `about`,
`counters`, `teachers`, `features`, `steps`, `pricing`, `faq`, `news`, `testimonials`,
`cta`, `sections`),
`Course` (`format`, `level`, `price`,
`cover`, `mentorIds`, `program`, `programTitle?`, `programLead?`, `instructorLead?`,
`outcomes?`, `sections?`, `seo`, `seoText?`, `faq`, `keywords`,
`lessonCount`, `totalMinutes`, `order`, `updatedAt`, `verification`, `sourceRef?`),
`Category`, `Mentor`, `PricingPlan`, `FaqItem`, `Review`, `Article`, `ImageRef` и
`ContentBundle`. У записей есть `verification: 'verified' | 'draft'`; для `verified`
обязателен `sourceRef`.

Секции контента (`ContentSection`, поле `sections` у `PageContent` и `Course`) — пять
видов: `text` (`paragraphs[]` с `heading?`/`html`, `icon?`, `group?`), `cards` (`items[]`
с `title`, `text`, `href?`, `icon?`, `image?`, от 3 до 6, у каждой иконка или картинка,
`note?`), `steps` (`items[]` с `title`, `text`, `image?`), `compare` (`columns[]` от 2,
`rows[]` с `label`/`values[]` по числу колонок без первой, `note?`), `faq` (`items[]` с
`id?`, `question`, `answer`, `category?`, `group?`). Общие поля — `id`, `kind`, `eyebrow?`,
`title`, `lead?`, `image?`, `cta?`. Старый `PageSection` в объединении оставлен для
совместимости, но в контенте не используется. Поле `seoText` осталось в типах и схеме
(`PageContent`, `Course`), в текущих `pages.ts` и `courses.ts` не задано; `categories.ts`
хранит свой `seoText` для будущих страниц направлений.

Фактическое наполнение:

- 7 категорий: `chatgpt`, `start`, `video`, `sites`, `automation`, `agents`, `prompts`.
- 6 курсов: `chatgpt-dlya-raboty` (4 урока, 53 мин), `neyroseti-s-nulya` (4, 50),
  `video-s-ii` (3, 35), `sayt-s-ii` (4, 52), `avtomatizatsiya-s-ii` (4, 57),
  `ii-agenty-i-mcp` (5, 73). Всего 24 урока, 320 минут.
- 2 тарифа: `courses` — «Подписка», 1 199 ₽/мес (уроки всех курсов и новые записи);
  `courses-support` — «Подписка с сопровождением», 4 999 ₽/мес (всё из подписки и помощь
  по ходу обучения, подключается через `/contacts/`). В карточке второго тарифа три пункта:
  «Всё, что входит в подписку», «Сопровождение по ходу обучения», «Помощь с уроками и
  практикой на вашей задаче» — общая формулировка, отдельного описания формата от владельца
  нет. Первая запись базовая: её цену показывают карточки курсов, страница курса и `/about/`.
- FAQ: `generalFaq` (6 общих вопросов) объявлен в `faq.ts`, но в текущих страницах не
  выводится; на главной — `homeFaq` (4 вопроса), на `/faq/` — `faq` (20 вопросов,
  5 групп по `group`); категории хранят свои FAQ для будущих страниц направлений, у
  курсов свои 4–6 вопросов.
- 1 руководитель: `denis-mitrofanov` (Денис Митрофанов), `verification: verified`,
  `sourceRef` — `w1do-frontend/src/pages/about.astro`; у него расширенный профиль
  (`roleParagraphs`, `applications`, `experience`, `highlights`, `topics`, `courseSlugs`,
  `links`, `avatar`). Все 6 курсов ссылаются на него через `mentorIds`.
- `reviews` — 6 черновых примеров (`verification: 'draft'`, видимая метка «Пример отзыва»,
  без имён, фото, звёзд и чисел); карточка — `ReviewCard`
  (`src/entities/review-card/ReviewCard.astro`), стена — `TestimonialsSection`;
  `articles` — пустой массив. Настоящий отзыв — запись `verified` с `author`, `text`,
  `courseSlug`, `sourceUrl`, `sourceRef`; метка у такой записи не выводится.
- `news` главной — нейтральный `NewsContent` с текстом «Статьи и новости появятся здесь
  позже…»; блок выводится после FAQ, ссылки ведут на `/courses/` и `/faq/`.
- `HeroContent` содержит только `eyebrow?`, `title`, `titleAccent?`, `titleNowrap?`,
  `lead`; поля `lessons` и `benefits` удалены из типа, схемы и контента. Hero берёт
  обложки курсов и подписи стикеров из реальных данных.
- На главной рендерятся `pricing` (`PricingSection` по `page.pricing`), `faq`
  (`FaqSection` по 4 вопросам `page.faq.items` = `homeFaq`) и `cta`; на `/pricing/`
  `hero` и `sections` (сравнение, карточки, групповые тексты, FAQ, финальный CTA);
  `/about/` берёт CTA из корневого поля `cta`.
- В `UiCopy` 97 полей, все используется разметкой и валидируются схемой. Поля
  `categoriesLabel`, `reviewPrevLabel`, `reviewNextLabel`, `openMenu`, `closeMenu` удалены;
  добавлен `menuLabel` («Меню» — `aria-label` бургера и мобильного меню). У девяти подписей
  (`allPlans`, `marqueePause`, `askQuestion`, `menuLabel`, `mentorRoleTitle`,
  `mentorApplicationsTitle`, `mentorExperienceTitle`, `mentorCoursesTitle`,
  `mentorMoreLabel`) общие значения по умолчанию вынесены в
  `src/shared/api/content/ui-copy-defaults.ts` (`uiCopyFallbacks`): их использует
  `src/content/site.ts`, и обновлённая схема `cmsUiCopySchema` подставляет их для старого
  ответа CMS, где новых полей ещё нет. `StepsSection` и `CtaSection` не принимают проп
  `ui`: их подписи и заголовки приходят отдельными пропсами.
- Для отзывов в `UiCopy` есть ключи `reviewExampleLabel` («Пример отзыва») и
  `reviewsExampleNote`.
- В контент-слое почта хранится в кириллице (`info@покодим.рф`), а для `mailto:` и JSON-LD
  домен переводится в punycode функцией `toAsciiEmail` из `src/shared/lib/email.ts`.
  В текстах секций, карточек, таблиц, `note` и ответов FAQ адреса автоматически
  становятся ссылками `mailto:`, а короткие дефисные слова защищаются от переноса
  функцией `formatContentHtml` (`protectHyphenatedWords(linkifyEmails(html))` из
  `src/shared/lib/typography.ts`) — в `ContentTextContent`, `ContentCards`,
  `ContentTextGroup`, `ContentCompare`, `FaqRow`, а также в `HeroSection`, `AboutSection`,
  `CtaSection`, `CourseProgramSection`; заголовки и описания курса обрабатываются
  `protectHyphenatedText`/`protectHyphenatedWords`.
- Типографика контента нормализуется адаптерами (`normalizeContentTypography` из
  `src/shared/lib/typography.ts`): в ценах между разрядами и перед `₽` ставится
  неразрывный пробел (`normalizePriceSpacing`). Там же `escapeHtml`,
  `protectHyphenatedText` (текст без HTML), `protectHyphenatedWords` (HTML с пропуском
  `a`, `code`, `script`, `style` и других служебных элементов) и `formatContentHtml`.
  `src/middleware.ts` для HTML-ответов с `text/html` прогоняет их через
  `protectHyphenatedWords`; элементы с `whitespace-nowrap`/`custom-key` пропускаются.
- Записи курсов, направлений, FAQ и руководителя имеют `verification: 'verified'` и
  `sourceRef` на `w1do-frontend` либо редакционную пометку (404); шесть отзывов —
  `verification: 'draft'`.

### Валидация

`src/shared/api/content/schema.ts` на zod 4:

- `strictObject` для всех моделей: лишние поля отклоняются.
- Проверки slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), маршрутов (`/.../`), ISO-дат, непустых строк.
- Уникальность `id`/`slug`/`route`/вопросов FAQ; существование `categoryIds` и `mentorIds`;
  допустимые `category` у FAQ.
- `mentorSchema` — `strictObject` с обязательным `avatar`; `roleParagraphs`,
  `applications`, `experience`, `highlights`, `topics`, `courseSlugs`, `links`,
  `credentials` опциональны.
- `lessonCount` равен числу модулей `program`; `totalMinutes` равен сумме `durationMinutes`,
  если они заданы у всех модулей.
- Для `verified` требуется `sourceRef` (включая `seo`).
- Ошибки собираются с путём вида `courses[slug].faq[id]` и останавливают сборку.

`localContentRepository` валидирует `contentBundle` один раз за процесс при первом обращении
(`ensureValid`) и возвращает `structuredClone` данных. Валидация происходит во время сборки
при первом вызове репозитория, а не при импорте модуля.

### `ContentRepository` и выбор источника

Интерфейс (`src/shared/api/content/repository.ts`): `getSite`, `listPages`, `listCourses`,
`getCourse`, `listCategories`, `listMentors`, `listPricing`, `listFaq`, `listReviews`,
`listArticles`, `getArticle`.

`getContentRepository()` читает `CONTENT_SOURCE` (trim + lower): пусто или `local` —
локальный адаптер; `cms` — HTTP-адаптер; иное значение — ошибка с перечнем допустимых.

### HTTP-адаптер `/api/v1/content/*`

Базовый URL — `CMS_API_URL` (обязателен, хвостовые слэши обрезаются). Заголовки:
`Accept: application/json`, при заданном `CMS_API_TOKEN` — `Authorization: Bearer …`.

| Метод | HTTP-запрос |
|---|---|
| `getSite` | `GET /api/v1/content/site` |
| `listPages` | `GET /api/v1/content/pages` |
| `listCourses` | `GET /api/v1/content/courses` |
| `getCourse(slug)` | `GET /api/v1/content/courses/{slug}` |
| `listCategories` | `GET /api/v1/content/categories` |
| `listMentors` | `GET /api/v1/content/mentors` |
| `listPricing` | `GET /api/v1/content/pricing` |
| `listFaq` | `GET /api/v1/content/faq` |
| `listReviews` | `GET /api/v1/content/reviews` |
| `listArticles` | `GET /api/v1/content/articles` |
| `getArticle(slug)` | `GET /api/v1/content/articles/{slug}` |

Поведение:

- `getCourse` и `getArticle` — опциональные: HTTP 404 возвращает `null`; остальные ответы
  разбираются схемой.
- Списки и `getSite` обязательны: любой не-2xx — ошибка.
- Ошибка сети: `CMS недоступна при запросе GET /api/v1/content/...: <причина>`.
- Не-2xx: `CMS вернула HTTP <код> на GET ...`, если в JSON есть `error.code`/`error.message`,
  они добавляются в сообщение.
- Некорректный JSON: `CMS вернула некорректный JSON на GET ...`.
- Неполный ответ или несоответствие схеме: ошибка с перечнем путей и сообщений zod.
- При `CONTENT_SOURCE=cms` без `CMS_API_URL` — ошибка до запроса.
- Сборка падает при любой такой ошибке; неполные страницы не публикуются.
- Адаптер читает окружение на этапе сборки; в браузерные острова он не попадает.

## 7. SEO-архитектура

### Метаданные

`src/shared/seo/meta.ts` → `buildMeta({ seo, path, siteName, ogImage, ogImageAlt, type })`:

- `path` нормализуется с завершающим `/`; `canonical` — абсолютный URL от `SITE_URL`.
  `SITE_URL` берётся из `site` Astro (в `astro.config.mjs` из `SITE_URL`), в
  `shared/config/site.ts` — сначала `import.meta.env.SITE`, затем `process.env.SITE_URL`,
  затем `https://xn--d1aiekgbe.xn--p1ai`.
- `robots`: `noindex,follow`, если `seo.noindex === true` или путь равен `/404/`; иначе
  `index,follow`.
- OG: `title`, `description`, `type` (`website` по умолчанию), `url`, `siteName`,
  `locale: ru_RU`, `image` (абсолютный), `imageWidth: 1200`, `imageHeight: 630`,
  `imageAlt` (по умолчанию title).
- Twitter: `summary_large_image`, title, description, image.

`BaseLayout` выводит `title`, `description`, `robots`, `canonical`, OG/Twitter, favicon,
apple-touch-icon, preload двух woff2, `theme-color`, JSON-LD и слот `head`. `lang="ru"`.
`PageLayout` добавляет `SiteHeader`/`SiteFooter` и передаёт `ui`/`siteName`.

### JSON-LD

Генераторы — `src/shared/seo/jsonld.ts`; сериализация экранирует `<`, `>` и `&`.

| Схема | Где используется | Состав |
|---|---|---|
| `Organization` | `/` | `@id` `#organization`, имя, URL, логотип `/assets/brand/logo-pokodim-480.png` (480×160), email первого контакта в punycode, `sameAs` с Telegram |
| `WebSite` | `/` | `@id` `#website`, имя, URL, `inLanguage: ru`, `SearchAction` на `/courses/?q={search_term_string}` |
| `BreadcrumbList` | все внутренние страницы, включая курсы, `/faq/`, `/pricing/`, `/about/`, `/mentors/`, `/contacts/` | видимые элементы крошек с абсолютными URL |
| `ItemList` | `/courses/` | 6 курсов: позиция, URL, название |
| `Course` | каждая страница курса | `name`, `description`, `url`, `inLanguage: ru`, `image` (обложка), `educationalLevel` (`Beginner`/`Intermediate`/`Advanced`), `provider`, `hasCourseInstance` (`Online`, `PT<totalMinutes>M`), `offers` только если `price !== null` |
| `FAQPage` | `/faq/` (20 вопросов), `/` (4 вопроса `homeFaq`), `/courses/` (3), `/pricing/` (3), `/about/` (3), каждая страница курса (FAQ курса + FAQ секций через `mergeFaqQuestions`) | вопросы и ответы из репозитория/страниц/курса, совпадают с видимым HTML; на `/mentors/` и `/contacts/` `FAQPage` нет |
| `Service` | `/pricing/` | `Offer` на каждый тариф; названия и цены сверяются с карточками `check-seo` |
| `Person` | `/mentors/` | Денис Митрофанов: `name`, `jobTitle`, `image`, `url` (`/mentors/#denis-mitrofanov`), `worksFor` (`#organization`), `knowsAbout` (темы), `sameAs` — Telegram и YouTube W1DO_DIGITAL |

- Все курсы имеют `price: null`, поэтому `offers` в `Course` по-прежнему отсутствует.
- `FAQPage` собирается из `sectionFaqQuestions(sections)` (`src/shared/lib/content-sections.ts`):
  на `/courses/`, `/pricing/`, `/about/` это по 3 вопроса из секции `kind: 'faq'`, на
  главной — `page.faq.items` (4 вопроса), на курсах — `course.faq` плюс вопросы секций
  (дубли отсеиваются по тексту вопроса в `mergeFaqQuestions`).
- `aggregateRating`, `review` и `BlogPosting` не используются: подтверждённых отзывов,
  рейтингов и статей нет. `Review` и `AggregateRating` не выводятся и для черновых примеров
  отзывов; проверка `seo:check` явно запрещает `aggregateRating`/`review` в JSON-LD.
- На `/mentors/` `Person` строится из `mentors[0]` (Денис Митрофанов); `seo:check` требует
  ровно один `Person` на странице, наличие перечисленных полей и видимость имени в HTML.
  Ссылки на `/blog` того же хоста `seo:check` считает внешними.
- `SearchAction` указывает на клиентский фильтр каталога: без JavaScript ссылка `?q=`
  откроет полный список курсов, а не отфильтрованный.

### sitemap и robots

- `src/pages/sitemap.xml.ts`: `REQUIRED_ROUTES` (7 страниц), страницы из `pages`, курсы;
  исключаются `noindex` и 404; `lastmod` — первые 10 символов `updatedAt`; абсолютные URL с
  завершающим `/`. В собранном `dist/sitemap.xml` — 13 URL.
- `src/pages/robots.txt.ts`: `User-agent: *`, `Allow: /`, `Sitemap: <SITE_URL>/sitemap.xml`.
- Значения зависят от `SITE_URL` сборки.

### OG-карточки

`src/pages/og/[slug].png.ts` + `src/shared/seo/og.ts` + `src/shared/seo/og-card.ts`:

- SVG 1200×630: фон `#f7f5ff`, карточка-градиент `#ffffff` → `#f7f5ff` с радиусом 42,
  сцена `#e7e3ff`, акценты `#6754e9` и `#ffbd14`, текст `#16132b`/`#56516e`, граница
  `#e2ddf5`, бренд, заголовок (до 3 строк, автоподбор размера 60/54/48), подзаголовок (до
  2 строк), домен.
- Текст рендерится `sharp` из SVG; шрифт — `DejaVu Sans, Arial, sans-serif` (не Unbounded
  и не Inter).
- `sharp.png({ compressionLevel: 9 })`, ответ `image/png`, `Cache-Control: public, max-age=86400`.
- Статические slug: `home`, `courses`, `pricing`, `faq`, `about`, `mentors`, `contacts`,
  `notFound`; курсы — `course-<slug>`. Итого 14 PNG.
- В мета `og:image` — абсолютный URL `/og/<slug>.png`; для курсов —
  `/og/course-<slug>.png`; для 404 — `/og/notFound.png`.

### Проверка SEO

`scripts/check-seo.mjs` (`npm run seo:check`) читает `dist/` и проверяет: наличие 14
HTML-страниц и маршрутов, один H1 и порядок заголовков, уникальность id, длины и
уникальность title/description, canonical, robots, OG/Twitter и уникальность OG-файлов,
наличие PNG 1200×630, JSON-LD и обязательные типы, отсутствие `aggregateRating`/`review`,
`Service`/`Offer` на `/pricing/` и их совпадение с карточками тарифов,
карточки отзывов на главной (`data-review-card`) и видимую метку «Пример отзыва» у `draft`,
HTML без JS, допустимые директивы гидрации (`idle`, `visible`), внутренние ссылки, якоря,
изображения и alt, `sitemap.xml` и `robots.txt`. Ожидаемый домен — `SITE_URL` или
`https://xn--d1aiekgbe.xn--p1ai`; сборка и проверка должны запускаться с одним значением `SITE_URL`.

## 8. Острова, TanStack Query и клиентский JS

| Остров | Где | Директива | Назначение |
|---|---|---|---|
| `CatalogFilter` | `/courses/` | `client:visible` | Pill-фильтры «Направления» и «Уровень», сброс, синхронизация URL |

- `CatalogFilter` создаёт собственный `QueryClient` через `useState` (не глобальный
  синглтон): `staleTime: 300000` (5 минут), `refetchOnWindowFocus: false`.
- Ключ запроса: `['courses', { q, category, level }]`. `queryFn` фильтрует переданные в
  пропсах курсы локально, сетевых запросов нет. `initialData` — все курсы,
  `initialDataUpdatedAt: 0`; `placeholderData` сохраняет предыдущий результат.
- URL: при монтировании читаются `?q=`, `?category=`, `?level=`; изменения пишутся через
  `history.replaceState` без перезагрузки. Направление принимает `slug` или `id`.
  Состояние — `{ q, category, level }`, допустимые уровни — `beginner`, `middle`,
  `advanced` (`LEVELS`).
- Общая логика вынесена в `src/features/catalog-filter/state.ts`: `readCatalogState`,
  `filterCourses` (поиск по названию, `summary`, `description`, id и названиям категорий;
  нормализация `ё` → `е`), `syncCatalogUrl`, `dispatchCatalogState` (событие
  `catalog:state`), `applyCatalogDom` (скрывает/показывает `[data-course-card]`, управляет
  `[data-catalog-empty]` и `[data-catalog-count]`).
- Форма — нативная `method="get" action="/courses/"` (`CatalogSearch`, `id="catalog-search-form"`)
  с полем `q`; без JS отправляется GET-запрос, но статическая страница показывает все
  карточки: серверной фильтрации нет. Радиокнопки `category` и `level` в острове привязаны
  к форме через атрибут `form`. Кнопка поиска — 44px, сброс — ссылка `.btn btn-outline
  btn-sm`; React `Button`/`Icon` в разметке не используются. `CatalogSearch`
  (`CatalogSearch.astro`) — Astro-тулбар со счётчиком и GET-формой (поле 50px), inline JSON
  `#catalog-filter-data` и лёгкий `<script>` на том же `state.ts`. Он читает
  `?q=`/`?category=`/`?level=`, фильтрует карточки по `input`, обновляет URL и обменивается
  состоянием с островом через событие `catalog:state`. Счётчик формирует
  `catalogCountLabel` (`src/shared/lib/catalog.ts`).
- Фильтра по формату нет: у всех курсов один формат; неиспользуемые подписи формата из
  `UiCopy` удалены.
- `MobileMenu` — Astro-компонент `src/features/mobile-menu/MobileMenu.astro` без директивы
  гидрации: нативный `<details>` и `<script>` в компоненте. Панель под navbar
  (`top: 124px`, `max-height: calc(100dvh - var(--header-h) - 2.5rem)`, собственный
  `overflow-y: auto`), скрипт обновляет `aria-expanded`, удерживает фокус
  внутри панели (Tab/Shift+Tab), закрывает меню по Escape с возвратом фокуса на `summary`
  (сначала закрывает вложенное подменю направлений), по клику вне меню и по клику на
  ссылку; вложенные `<details>` — для направлений. Подпись бургера — `ui.menuLabel`, а не
  переключаемая `aria-label`; при переходе через 1280px все открытые меню (включая
  вложенные) закрываются. Обёртка в `SiteHeader` скрывает меню на ≥1280 (`xl:hidden`),
  бургер 44px.
- Десктопное меню — нативные `<details data-header-menu>` в `SiteHeader` с отдельным
  inline-скриптом: открытие одного меню закрывает остальные; наведение мышью, фокус
  `:focus-visible` и клик открывают/закрывают; Escape закрывает и возвращает фокус на
  `summary`; клик вне меню закрывает. Меню «Курсы» — выпадающее с «Все курсы» и 7
  направлениями, мега-меню нет. Скрипт шапки также переключает `data-collapsed` при
  `scrollY > 60`, если фокус не в topbar (`topbarFocused()`; topbar схлопывается и
  получает `inert`, `--header-h: 76px`, появляется `shadow-hover`), закрывает меню при
  переходе через 1280px (`matchMedia('(min-width: 1280px)')`),
  `data-hidden` при скролле вниз > 6px, возвращает шапку при скролле вверх/фокусе и не
  скрывает её при открытом меню; `data-menu-open` синхронизируется с `details[open]`. Это
  не React-остров.
- React используется только в `CatalogFilter`; `client:idle` в проекте больше не
  применяется. Других островов нет. Табы курса — якорная навигация `CourseTabsNav` (`#info`,
  `#program`, `#instructors`, `#reviews`), все секции присутствуют в HTML; активная вкладка
  подсвечивается скриптом по `hash` (включая `hashchange` и открытие со ссылкой на якорь) и
  по прокрутке (`IntersectionObserver`; если пересечений нет — пересчёт по позиции),
  ей ставится `aria-current="location"`. FAQ — нативные `<details>/<summary>`. Лента отзывов
  на мобиле отдаёт `role="region"`, `tabindex="0"` и `aria-label` уже в HTML; скрипт
  снимает их, когда лента не прокручивается (`scrollWidth <= clientWidth + 1`), и
  возвращает при прокрутке. Пауза
  marquee независима от фокуса на кнопке: CSS останавливает ленту по hover/focus-within
  самой `.custom-marquee__track`, а кнопка переключает `data-paused`. `client:load` и
  `client:only` отсутствуют; это проверяет `seo:check`.

## 9. Дизайн-система

- `src/shared/theme/manifest.ts` экспортирует `theme` (палитра, типографика, отступы,
  радиусы, тени, брейкпоинты, motion), `recipe` (порядок секций и варианты для маршрутов) и
  `kit`. После добавления `FramedImage`, `TitleParts` и виджета `content-sections`
  манифест отстаёт от кода: `kit` содержит 61 запись (`shared` — 16, включая утилиту
  `Heading`; `entities` — 12, `features` — 5, `widgets` — 26, `layouts` — 2), тогда как
  фактически 58 папок, 72 файла компонентов и 71 имя (`shared/ui` — 17, `widgets` — 35);
  в `kit` нет `FramedImage`, `TitleParts` и компонентов `ContentSections`, а `usedIn` и
  `recipe` не пересобраны под контентные секции. Актуальный инвентарь —
  [STRUCTURE.md](STRUCTURE.md) и [docs/design/kit.md](docs/design/kit.md).
- Манифест — контракт и документация; в рантайме он не импортируется. CSS-переменные и
  Tailwind-тема заданы вручную в `src/styles/global.css` и синхронизируются с манифестом
  вручную. При изменении токенов нужно править оба файла и документацию.
- Тема одна — светлая `framo-light`: фон `#f7f5ff`, `primary #6754e9`, `stage #e7e3ff`,
  `accent #ffbd14`, `ink #16132b`; отдельной тёмной темы нет. Дизайн-система перенесена с
  визуального языка Framo; тёмными остаются только ink-панель счётчиков, вторая карточка
  тарифа и тёмные кнопки. Подробности — [docs/design/theme.md](docs/design/theme.md),
  [docs/design/recipe.md](docs/design/recipe.md), [docs/design/kit.md](docs/design/kit.md),
  [docs/design/assets.md](docs/design/assets.md),
  [docs/design/framo-audit.md](docs/design/framo-audit.md);
  [docs/design/mystudy-audit.md](docs/design/mystudy-audit.md) — история #114.
- Шрифты — Unbounded (заголовки) и Inter (текст): два локальных объединённых сабсета
  `unbounded-cyrillic-latin.woff2` (42 460 Б) и `inter-cyrillic-latin.woff2` (25 464 Б) с
  `font-display: swap`, общим `unicode-range`, preload обоих в `BaseLayout`, fallback
  `Unbounded Fallback`/`Inter Fallback` на локальном Arial с метрическими overrides;
  лицензии — `OFL-Unbounded.txt` и `OFL-Inter.txt`.
- `BaseLayout` выводит `theme-color: #f7f5ff`.

## 10. Бюджеты, Lighthouse CI и CI

- `scripts/check-budget.mjs` (`npm run budget`) проверяет все 14 HTML-страниц `dist/` (7
  обязательных маршрутов, 6 курсов и 404), считает gzip JS и CSS, вес первого экрана, число
  woff2; лимиты: JS первого экрана ≤ 70 КБ gzip, CSS ≤ 50 КБ gzip, первый экран ≤ 500 КБ,
  woff2 ≤ 2 файла. Скрипт учитывает внешние скрипты, `modulepreload`, инлайн-скрипты и стили;
  JS островов с `client:visible` считается отложенным и печатается отдельной колонкой.
  Ошибка — код возврата 1. Фактические значения по `dist/` печатаются при прогоне
  `npm run budget` на итоговой сборке.
- `lighthouserc.json`: mobile (412×823, throttling simulate), `numberOfRuns: 3`, 13 URL (7
  обязательных страниц и 6 курсов, без 404). Assertions: performance ≥ 0.9, accessibility
  ≥ 0.95, best-practices ≥ 0.95, SEO = 1, LCP ≤ 2500, CLS ≤ 0.1, TBT ≤ 200. INP в
  лаборатории не измеряется; TBT используется как прокси, цель INP < 200 мс — для поля.
- `scripts/lighthouse.mjs` (`npm run lhci`) поднимает собственный HTTP-сервер над `dist/`,
  подставляет его URL в копию конфигурации, удаляет `staticDistDir`, ищет Chrome
  (`CHROME_PATH`, системные пути, кэш Playwright) и запускает `@lhci/cli autorun`;
  артефакты — `.lighthouseci/` (в `.gitignore`).
- `.github/workflows/ci.yml`: Node 22, `npm ci`, lint (ESLint + `check:fsd`), typecheck, build, budget, seo:check,
  установка Chrome и `npm run lhci`. `npm run check` выполняет ту же цепочку целиком:
  lint → typecheck → build → budget → seo:check → lhci; для последнего шага нужен
  установленный Chrome.
- Тестов (unit/e2e) в репозитории нет.

## 11. Research-panel: фактический workflow

- Проект 1 (id 1): 11 успешных прогонов — 181 (`курсы ии`),
  183 (`курсы ии бесплатно`), 60 (`курсы по chatgpt`), 61 (`обучение нейросетям с нуля`),
  62 (`курсы по созданию видео с помощью ии`), 63 (`курсы по созданию сайтов с помощью ии`),
  64 (`курсы по автоматизации с помощью ии`), 65 (`промпт инжиниринг обучение`),
  66 (`обучение ии агентам`), 100 (`вайб кодинг`), 195 (`обучение ии`). По каждому есть
  успешная `get_recommendation`.
- Проект 4 «Курсы по ИИ (course)» создан 2026-12-29: 18 сидов, 14 конкурентов,
  `site_url` не задан. Прогоны 1051, 1052 (запрос «курсы по искусственному интеллекту») и
  1053 («обучение нейросетям») — `partial`: Keys.so исчерпан (5009/5000), в 1053 также
  SemRush (5000/5000). Рекомендации 95–97 — `error` (LLM 429). Брифы 30, 32, 34, 36, 39, 40
  — `error` (429/таймаут), бриф 43 — `pending`. Навыковые сиды 489–492 не прогонялись.
- Успешные брифы есть только у проекта 1: run 181 — id 7–10 (article), run 100 — id 4–5
  (service), run 195 — id 19 (service). Они относятся к страницам агентства/w1do.ru и не
  соответствуют маршрутам сайта курсов; как брифы страниц не использовались.
- Поэтому метаданные и тексты страниц взяты из контента `w1do-frontend` и проверены по
  кластерам/рекомендациям панели постфактум. Актуальные карты, кластеры, пробелы и план
  повтора — в [docs/seo/keywords.md](docs/seo/keywords.md) и
  [docs/seo/briefs/README.md](docs/seo/briefs/README.md).

## 12. Ассеты

- Локальные файлы: `public/assets/illustrations/*.svg` (13 файлов, 12 используются в
  собранном HTML; `scene-about-web-designing.svg` — только в неиспользуемом
  `AboutContent`), `public/assets/icons/*.svg` (12 иконок, 10 используются),
  `public/assets/backgrounds/counters-waves.webp` (лежит в проекте, не используется),
  `public/assets/mentors/denis-mitrofanov.webp` (портрет руководителя),
  `public/assets/backgrounds/mesh-08.svg` (не используется),
  `public/assets/brand/logo-pokodim-480.png` (480×160, только JSON-LD `Organization`),
  `public/favicon.png`, `public/apple-touch-icon.png` (буква «П» на зелёном `#56755e`),
  `public/fonts/unbounded-cyrillic-latin.woff2`, `public/fonts/inter-cyrillic-latin.woff2`,
  `public/fonts/OFL-Unbounded.txt`, `public/fonts/OFL-Inter.txt`.
- Новые `cover-*.svg` (6 обложек курсов), `color-web-designing.svg`,
  `color-app-development.svg`, `color-machine-learning.svg` и `hero-robot.svg` —
  раскрашенные копии собственных иллюстраций (кроме `hero-robot.svg` — иллюстрация
  прежнего hero); `scene-about-*.svg` (3 файла) — сцены; `scene-about-web-designing.svg`
  остаётся только в неиспользуемом `AboutContent`. Иллюстрации стоят в карточках «О
  школе», шагах, преимуществах и FAQ главной, в текстовых секциях каталога, тарифов,
  `/about/`, `/mentors/` и шести курсов; обрезка — `getIllustrationBounds`, full-bleed —
  `isFullBleedIllustration` (`src/shared/lib/illustrations.ts`).
  Исходные чёрно-белые SVG (`ai-assistant`, `machine-learning`, `generative-ai`,
  `web-app-development`, `ai-automation`, `agentic-ai`, `app-development`,
  `web-designing`) удалены из репозитория. Логотип в интерфейсе — текстовый компонент
  `src/shared/ui/logo/Logo.astro`; `logo-pokodim-480.png` остаётся только для
  `Organization.logo`. Для исходных иллюстраций и иконок точный источник/`object_key`
  media-assets в репозитории не зафиксирован; часть имён и содержания совпадает с
  `w1do-frontend/public/images/blog/*` и `assistant-robot.svg`, но файлы отличаются по
  размеру. Новые медиа в #116 не добавлялись: MCP media-assets не подключён. Favicon,
  apple-touch-icon и `logo-pokodim-480.png` остались в старом зелёном `#56755e` (тема
  фиолетовая) — зафиксированное расхождение до решения владельца/новых бренд-ассетов.
  Подробный манифест и правила — в [docs/design/assets.md](docs/design/assets.md).
- `public/assets/mentors/`: портрет Дениса Митрофанова (`denis-mitrofanov.webp`, 720×960,
  32 386 Б) — предоставлен заказчиком 30.12.2026, сделан из его фото с обработкой
  нейросетью (одежда, фон, поза), кадрирован и пережат.
- Хотлинков нет: все `src` локальные. Декоративные фоны — CSS-классы `.custom-glow`,
  `.custom-stage`, `.custom-ink`, `.custom-hot` в `src/styles/global.css`; растр
  `counters-waves.webp` и отдельный SVG-фон в интерфейсе не используются.

## 13. Риски и открытые вопросы

1. **Домен и почта.** Домен задан — покодим.рф; `SITE_URL` по умолчанию и в `.env.example` —
   `https://xn--d1aiekgbe.xn--p1ai`. Собирать и проверять сайт нужно с тем же `SITE_URL`:
   canonical, sitemap, robots, OG и JSON-LD зависят от значения при сборке. Почтовые ящики
   `info@покодим.рф`, `partners@покодим.рф`, `offer@покодим.рф` не проверены — считать их
   подтверждёнными контактами нельзя до проверки.
2. **Нет уроков и оплаты.** Страниц уроков, плеера, корзины и личного кабинета нет.
   «Первый урок бесплатно» и два тарифа — 1 199 и 4 999 ₽/мес — факты контента; кнопки
   ведут в каталог, на `/pricing/`, `mailto:` или Telegram. В карточке деталей курса цена
   1 199 ₽/мес и кнопка «Оформить подписку» ведут на `/pricing/`. Сопровождение
   подключается через `/contacts/`; отдельного описания его формата от владельца нет. Формы
   контактов нет: на `/contacts/` — почта и Telegram. Нет данных владельца о способах
   оплаты, продлении и отмене подписки, возврате и составе сопровождения за 4 999 ₽ —
   в текстах они не утверждаются (перечень — `docs/seo/descriptions.md`).
3. **Отзывы и статьи не подтверждены.** Из преподавателей задан один руководитель — Денис
   Митрофанов (`verified`, `sourceRef` — `w1do-frontend/src/pages/about.astro`). Реальных
   отзывов и статей нет, рейтингов и разметки доверия нет. На главной — стена карточек
   `TestimonialsSection` из `src/content/reviews.ts` с шестью черновыми примерами, каждый с
   видимой меткой «Пример отзыва», без имён, фото, звёзд и чисел; выдавать их за настоящие
   и выводить `Review`/`AggregateRating` в JSON-LD нельзя. На страницах курсов блок отзывов
   нейтральный. После FAQ на главной — нейтральный блок «Новости и материалы»
   (`NewsSection`) без ссылок на статьи; блога и маршрутов `/blog/` нет. Это осознанное
   ограничение, а не баг; для запуска рекламы и конверсии потребуются реальные данные.
4. **Направление «Промпты» без курса.** Категория и текст есть, курса нет; фильтр
   `?category=prompts` пуст. Нужен либо курс, либо скрытие направления из навигации.
5. **Research-panel.** У проекта 4 нет `site_url`, лимиты Keys.so/SemRush исчерпаны, LLM
   отвечает 429, брифы страниц не сгенерированы, навыковые запросы не прогонялись.
   Рекомендации проекта 1 написаны для агентства (Москва/Тюмень, CRM/1С, Python, офлайн,
   сертификаты, менторы) и частично противоречат фактам сайта курсов; их нельзя переносить
   в метаданные без сверки.
6. **Манифест не подключён к коду.** `src/shared/theme/manifest.ts` не импортируется;
   `global.css` дублирует токены. Риск рассинхронизации при правках; `motion.duration.slow`
   (800ms) и CSS `--duration-slow` (800ms) согласованы. `kit` и `recipe` отстали от кода
   после доработок: в `kit` 61 запись (`shared` 16 — с утилитой `Heading`; `entities` 12,
   `features` 5, `widgets` 26, `layouts` 2), фактически — 58 папок, 72 файла компонентов,
   71 имя (`shared/ui` 17, `entities` 12, `features` 5, `widgets` 35, `layouts` 2) плюс
   утилита `splitTitle`; в `kit` нет `FramedImage`, `TitleParts` и девяти компонентов
   `content-sections`, `usedIn` не пересобраны, а `recipe` не перечисляет контентные
   секции. `Icon.tsx` учитывается в одной позиции `Icon`, `CatalogSearch` — отдельное имя,
   `mentor-card` — 3 компонента в одной папке. Все пути в `kit` существуют; удалённые
   компоненты (`Card`, `IconBadge`, `FeatureCard`, роли и др.) из него убраны. Подробно —
   в [docs/design/kit.md](docs/design/kit.md).
7. **Доступность.** Контраст текста проходит AA/AAA (см. `docs/design/theme.md`); граница
   поля `controlBorder` `#7c75a6` даёт 4.24:1 к белому / 3.93:1 к фону / 3.40:1 к сцене,
   то есть выше 3:1. Граница `border` `#e2ddf5` (1.32:1 на белом) используется как
   декоративная, не как единственный индикатор элемента. Фокус: на светлом `ring #6754e9`
   (5,22/4,84/4,18), на ink и тёмной карточке `focusOnDark #ffbd14` (10,79), на жёлтой
   панели `focusOnAccent #16132b` (10,79); `#ffbd14` на `#ffbd14` не используется.
   Галочки тарифов: на светлой карточке `primary` (5,22), на ink — `accent` (10,79).
   Мобильное и десктопное меню обрабатывают Escape, клик вне и возврат фокуса; мобильное
   меню обновляет `aria-expanded`, подпись — `ui.menuLabel`, и удерживает фокус. Автоматических
   axe-тестов нет: доступность контролируется Lighthouse (порог 0.95) и ручной проверкой.
   FAQ-блоки — radius 30px; кнопки и ссылки — цели 44px (ссылки `min-h-11`).
8. **Бюджеты и остров.** JS `CatalogFilter` считается отложенным из-за `client:visible`.
   Лимиты: JS первого экрана ≤70 КБ gzip, CSS ≤50 КБ, первый экран ≤500 КБ, woff2 ≤2;
   `npm run budget` и `npm run lhci` — отдельные проверки на итоговой сборке. `npm run
   check` включает LHCI и требует установленный Chrome (в CI Chrome ставится отдельным
   шагом). OG-карточки рендерятся системным DejaVu Sans, а не Unbounded/Inter.
9. **Контент-CMS.** Реальный CMS не подключён; контракт `/api/v1/content/*` не проверен
    на живом сервисе. Любое изменение контента в CMS потребует пересборки и повторной
    проверки SEO/бюджетов. Токен CMS передаётся только через окружение.
10. **Тесты.** Unit/e2e-тестов нет — известное ограничение: `npm run check` и CI покрывают
    lint, типы, сборку, бюджеты, SEO и Lighthouse, но не сценарные проверки. Интерактив
    проверяется вручную и через Lighthouse.
