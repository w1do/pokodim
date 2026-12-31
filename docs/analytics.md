# Яндекс.Метрика: счётчик, баннер и цели

Состояние на 2026-12-31. Секреты и токены в документе не приводятся.

## Счётчик

| Параметр            | Значение                                 |
| ------------------- | ---------------------------------------- |
| ID                  | `116543032`                              |
| Имя                 | `ПоКОДим.РФ`                             |
| Сайт                | `покодим.рф` (site2 domain `покодим.рф`) |
| Статус              | Active                                   |
| Часовой пояс        | Europe/Moscow                            |
| Валюта              | 643                                      |
| `filter_robots`     | 1                                        |
| `autogoals_enabled` | true                                     |
| Вебвизор            | включён (`webvisor.wv_forms`: 1)         |

`code_options`: visor 1, clickmap 1, ecommerce 0, track_hash 0, in_one_line 0, alternative_cdn 0.

Счётчик создан через API Метрики. OAuth-токен (scopes `metrika:read`, `metrika:write`) и refresh
сохранены в vault: проект «Яндекс», сервис «Яндекс», ключи `Metrika` и `Metrika (refresh)`.

Метрика на сайте ранее отсутствовала; добавлена коммитом `c7ef989` в `main` репозитория
`w1do/pokodim`, выкат в Dokploy — 2026-12-31. Поведение загрузки и баннера изменено коммитом
`af4d26e` (2026-12-31): Метрика стартует при каждом открытии сайта, баннер стал информационным.

## Баннер и согласие

- Баннер информационный: сообщение о cookie и аналитике, ссылка «Политика cookie» на `/cookies/`
  и одна кнопка «Понятно» (`data-cookie-dismiss`). Кнопок «Принять», «Отклонить», «Настроить»,
  чекбокса и кнопки «Сохранить» больше нет.
- По клику «Понятно» вызывается `saveConsent('accepted')`: в `localStorage` под ключом
  `pokodim:cookie-consent` записывается `accepted`, баннер скрывается. Это техническая отметка
  о закрытии баннера, а не согласие на аналитику.
- Баннер рендерится в HTML скрытым (`hidden`) и показывается в `initAnalyticsRuntime()`, только
  если записи `pokodim:cookie-consent` нет (`currentConsent() === null`). При наличии `accepted`
  или старого `declined` баннер не показывается.
- Старые значения `declined` в `localStorage` Метрику не блокируют и не удаляются.
- Тексты баннера — `src/content/cookie.ts`: `message`, `dismiss: 'Понятно'`,
  `policyLabel: 'Политика cookie'`. Правовые документы сайта и их код — [docs/legal.md](legal.md).

## Загрузка и инициализация

- `initAnalyticsRuntime()` вызывается из `BaseLayout.astro` на каждой странице и сразу вызывает
  `startMetrika()`. Выбор в баннере и содержимое `localStorage` на запуск не влияют.
- `startMetrika()` (однократно): сохраняет UTM-метки (`saveUtmParams()`), создаёт очередь
  `window.ym`, если её нет, вставляет асинхронный скрипт
  `https://mc.yandex.ru/metrika/tag.js?id=116543032` (`id="yandex-metrika-script"`), если его
  нет в DOM, и вызывает `ym(COUNTER_ID, 'init', { clickmap, trackLinks, accurateTrackBounce,
  webvisor })`.
- В статическом HTML внешнего скрипта Метрики по-прежнему нет: тег добавляется из JS при
  загрузке. `grep -c 'mc.yandex.ru' dist/index.html` = 0 означает отсутствие тега в исходной
  разметке, а не отсутствие загрузки на странице.
- `trackGoal()` проверяет только, что Метрика запущена (`metrikaStarted`), и наличие `window.ym`;
  согласие не проверяется.

## Конфигурация и код

| Файл                                           | Назначение                                                                         |
| ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| `.env.example`                                 | пример окружения: `PUBLIC_YM_COUNTER_ID=116543032`                                 |
| `src/shared/config/analytics.ts`               | `ymCounterId`: значение `PUBLIC_YM_COUNTER_ID`, иначе `116543032`                  |
| `src/shared/lib/analytics.ts`                  | запуск Метрики, UTM, отметка о закрытии баннера, цели, делегированные обработчики |
| `src/widgets/cookie-banner/CookieBanner.astro` | разметка баннера и обработчик кнопки «Понятно»                                     |
| `src/widgets/cookie-banner/index.ts`           | публичный вход виджета                                                             |
| `src/content/cookie.ts`                        | тексты баннера: `message`, `dismiss`, `policyLabel`                                |
| `src/layouts/BaseLayout.astro`                 | подключение баннера и вызов `initAnalyticsRuntime()`                               |
| `src/shared/ui/link-button/LinkButton.astro`   | атрибут `data-ym-goal` на ссылке (`goalForHref(href)`)                             |

## Цели

17 action-целей созданы через API Метрики, их id начинаются с `775119005…`.

| Цель                     | Действие                                               |
| ------------------------ | ------------------------------------------------------ |
| `cta_click_courses`      | клик по ссылке на `/courses/`                          |
| `cta_click_course`       | клик по ссылке на `/courses/<slug>/`                   |
| `cta_click_pricing`      | клик по ссылке на `/pricing/`                          |
| `cta_click_about`        | клик по ссылке на `/about/`                            |
| `cta_click_mentors`      | клик по ссылке на `/mentors/`                          |
| `cta_click_contacts`     | клик по ссылке на `/contacts/`                         |
| `cta_click_faq`          | клик по ссылке на `/faq/`                              |
| `cta_click_other`        | прочие ссылки (внешние или без совпадения с маршрутом) |
| `contact_email_click`    | клик по ссылке `mailto:`                               |
| `contact_telegram_click` | клик по ссылке на `t.me` / `telegram.me`               |
| `form_submit_search`     | отправка формы поиска каталога с непустым `q`          |
| `faq_open`               | открытие `details[data-faq-row]`                       |
| `mobile_menu_open`       | открытие `details[data-mobile-menu]`                   |
| `scroll_depth_25`        | прокрутка страницы на 25 %                             |
| `scroll_depth_50`        | прокрутка страницы на 50 %                             |
| `scroll_depth_75`        | прокрутка страницы на 75 %                             |
| `scroll_depth_100`       | прокрутка страницы на 100 %                            |

- CTA-цели проставляются в `data-ym-goal` кнопки-ссылки (`LinkButton`, `goalForHref`).
  Делегированный клик по `a[href]` берёт `data-ym-goal`, а для `mailto:` и `t.me` отправляет
  контактные цели.
- `form_submit_search` отправляется при `submit` формы `form[role="search"]` или
  `form[data-catalog-search]` с непустым `input[name="q"]`.
- Цели отправляются после запуска Метрики, который происходит при загрузке страницы; согласие
  в баннере не проверяется.

## UTM

Непустые параметры `utm_*` из query string сохраняются в `sessionStorage` под ключом
`utm_params` в JSON в `saveUtmParams()`, которая вызывается в начале `startMetrika()` при
загрузке страницы. Согласие и баннер на запись не влияют; старые `declined` не мешают.

## Окружение

`PUBLIC_YM_COUNTER_ID` — ID счётчика; читается на сборке. Если переменная не задана или пустая,
используется `116543032`. Значение публичное и не является секретом; должно совпадать с ID
счётчика.

## Как проверить

Сборка и проверки после `af4d26e`:

- `npm run lint`, `npm run typecheck` (0 ошибок), `npm run build` (20 страниц),
  `npm run seo:check` (SEO OK, 20), `npm run budget` (BUDGET OK, JS первого экрана
  4.1–9.4 КБ gzip), prettier — без ошибок.
- `grep -c 'mc.yandex.ru' dist/index.html` → `0`: внешнего скрипта в статическом HTML нет.

Сценарий ручной проверки в браузере (прежняя headless-проверка от 2026-12-31 описывала
поведение с ожиданием согласия и неактуальна):

1. Очистить `localStorage` и открыть страницу: виден баннер cookie; скрипт `tag.js`
   загружается сразу, запросы к `mc.yandex.ru` идут.
2. Нажать «Понятно»: баннер скрыт, в `localStorage` записано
   `pokodim:cookie-consent=accepted`; Метрика продолжает работать.
3. Записать в `localStorage` `pokodim:cookie-consent=declined` и перезагрузить страницу:
   баннер не показан, Метрика работает.
4. Кликнуть CTA, например «Курсы»: уходит `watch` с
   `page-url=goal://xn--d1aiekgbe.xn--p1ai/cta_click_courses`; ошибок в консоли нет.
5. Открыть страницу с `?utm_source=test`: в `sessionStorage` под ключом `utm_params` лежит
   `{"utm_source":"test"}`.

## Ограничения

- GA4 не настраивался: не входило в задачу, ID нет.
- Согласие на аналитику баннер не собирает: в `localStorage` хранится только отметка о закрытии
  баннера, серверного учёта согласий нет.
- Запуск Метрики без согласия через баннер — решение владельца. Юридическая квалификация
  (требуется ли предварительное согласие на cookie/аналитику и достаточно ли уведомления)
  требует проверки юристом; этот документ не юридическое заключение.
- Настройки хоста в Яндекс Вебмастере — в [docs/seo/webmaster.md](seo/webmaster.md).
- Правовые документы сайта (политика ПДн, политика cookie, согласия, оферта, соглашение) —
  [docs/legal.md](legal.md).
