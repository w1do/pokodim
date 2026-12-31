# Яндекс.Метрика: счётчик, согласие и цели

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
`w1do/pokodim`, выкат в Dokploy — 2026-12-31.

## Согласие и баннер

- Согласие хранится в `localStorage` под ключом `pokodim:cookie-consent`, значения —
  `accepted` и `declined`.
- Без согласия Метрика не загружается; при `declined` счётчик не запускается.
- Баннер рендерится на сервере скрытым (`hidden`) и показывается, пока согласие не выбрано.
- Кнопки: «Принять», «Отклонить» и «Настроить». «Отклонить» сразу сохраняет `declined` и
  закрывает баннер. «Настроить» раскрывает чекбокс «Аналитика» и кнопку «Сохранить»:
  с отмеченным чекбоксом сохраняется `accepted`, без него — `declined`.
- В тексте баннера есть ссылка «Политика cookie» на `/cookies/`.
- Тексты баннера — `src/content/cookie.ts`. Правовые документы сайта и их код —
  [docs/legal.md](legal.md).

## Загрузка и инициализация

- Внешний скрипт `https://mc.yandex.ru/metrika/tag.js?id=116543032` создаётся динамически
  только после согласия. В исходном HTML страниц внешних скриптов Метрики нет:
  `grep -c 'mc.yandex.ru' dist/index.html` = 0.
- Инициализация счётчика: `clickmap`, `trackLinks`, `accurateTrackBounce`, `webvisor`.

## Конфигурация и код

| Файл                                           | Назначение                                                               |
| ---------------------------------------------- | ------------------------------------------------------------------------ |
| `.env.example`                                 | пример окружения: `PUBLIC_YM_COUNTER_ID=116543032`                       |
| `src/shared/config/analytics.ts`               | `ymCounterId`: значение `PUBLIC_YM_COUNTER_ID`, иначе `116543032`        |
| `src/shared/lib/analytics.ts`                  | согласие, загрузка и init Метрики, цели, UTM, делегированные обработчики |
| `src/widgets/cookie-banner/CookieBanner.astro` | разметка и логика баннера                                                |
| `src/widgets/cookie-banner/index.ts`           | публичный вход виджета                                                   |
| `src/content/cookie.ts`                        | тексты баннера                                                           |
| `src/layouts/BaseLayout.astro`                 | подключение баннера и вызов `initAnalyticsRuntime()`                     |
| `src/shared/ui/link-button/LinkButton.astro`   | атрибут `data-ym-goal` на ссылке (`goalForHref(href)`)                   |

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
- Цели отправляются только после запуска Метрики (согласие `accepted`).

## UTM

Непустые параметры `utm_*` из query string сохраняются в `sessionStorage` под ключом
`utm_params` в JSON только после согласия `accepted`: вызов перенесён в `startMetrika`
(`src/shared/lib/analytics.ts`). До согласия и при `declined` UTM не записываются.

## Окружение

`PUBLIC_YM_COUNTER_ID` — ID счётчика; читается на сборке. Если переменная не задана или пустая,
используется `116543032`. Значение публичное и не является секретом; должно совпадать с ID
счётчика.

## Как проверить

Сборка и проверки:

- `npm run lint`, `npm run typecheck` (0 ошибок), `npm run build` (20 страниц),
  `npm run seo:check` (SEO OK, 20), `npm run budget` (BUDGET OK, JS первого экрана
  4.1–9.4 КБ gzip), prettier — без ошибок.
- `grep -c 'mc.yandex.ru' dist/index.html` → `0`: внешнего скрипта в статическом HTML нет.

Поведение в браузере (проверено в headless Chromium на проде
`https://xn--d1aiekgbe.xn--p1ai`, 2026-12-31):

1. Очистить `localStorage` и открыть страницу: виден баннер cookie; `window.ym` —
   `undefined`; запросов к `mc.yandex.ru` нет.
2. Нажать «Принять»: баннер скрыт, в `localStorage` записано
   `pokodim:cookie-consent=accepted`, загружается `tag.js`, уходят `watch`-запросы.
3. Кликнуть CTA, например «Курсы»: уходит `watch` с
   `page-url=goal://xn--d1aiekgbe.xn--p1ai/cta_click_courses`; ошибок в консоли нет.

## Ограничения

- GA4 не настраивался: не входило в задачу, ID нет.
- Согласие хранится только в браузере (`localStorage`), серверного учёта согласий нет.
- Настройки хоста в Яндекс Вебмастере — в [docs/seo/webmaster.md](seo/webmaster.md).
- Правовые документы сайта (политика ПДн, политика cookie, согласия, оферта, соглашение) —
  [docs/legal.md](legal.md).
