# Яндекс Вебмастер: хост и настройка

Состояние на 2026-12-31. Секреты и токены в документе не приводятся.

## Хост

| Параметр | Значение |
|---|---|
| Хост | `покодим.рф` |
| `host_id` | `https:xn--d1aiekgbe.xn--p1ai:443` |
| URL | `https://xn--d1aiekgbe.xn--p1ai/` |
| Как добавлен | API Яндекс Вебмастера v4 |

## Подтверждение прав

- Способ: `META_TAG`.
- `uin`: `77517415102ae21f`.
- Метатег: `<meta name="yandex-verification" content="77517415102ae21f" />` в `<head>`
  страниц — `src/layouts/BaseLayout.astro` (коммит `df91295`).
- Выкат в прод: 2026-12-31.
- Статус верификации: `VERIFIED` (2026-12-31T10:09:53+03:00).

## Sitemap и robots.txt

- Sitemap: `https://xn--d1aiekgbe.xn--p1ai/sitemap.xml` — 13 URL, генерируется сборкой
  (`src/pages/sitemap.xml.ts`); дерево страниц — [docs/sitemap.md](../sitemap.md).
- `robots.txt` разрешает индексацию (`User-agent: *`, `Allow: /`) и ссылается на sitemap
  строкой `Sitemap: https://xn--d1aiekgbe.xn--p1ai/sitemap.xml`.
- Добавить sitemap через API в «добавленные пользователем» не удалось: `POST
  user-added-sitemaps` многократно возвращал `504 Gateway Time out`, список
  `user-added-sitemaps` пуст. Sitemap сейчас передаётся через `robots.txt` и будет
  обнаружен роботом.

## Состояние на 2026-12-31

- Права подтверждены (`VERIFIED`).
- Данные хоста в Вебмастере ещё не загружены: `host_data_status: NOT_LOADED`. Из-за этого
  `indexing/history` возвращает 404 `HOST_NOT_LOADED`, диагностика пустая. Запросы и
  позиции появятся после загрузки данных.
- Переобход всех 13 URL из sitemap запущен 2026-12-31: `POST .../recrawl/queue/` вернул
  202 на каждый URL, в очереди 13 задач в состоянии `IN_PROGRESS` (2026-12-31T10:15:38+03:00).
  Квота после запуска: `daily_quota` 150, `quota_remainder` 137.

## Что настраивается только в UI

Через API Вебмастера не настраиваются (методов нет):

- регион хоста;
- главное зеркало.

Переобход URL доступен через API — см. «Ограничения API».

## Ограничения API

- Доступны чтение списка хостов и данных хоста, `sitemaps/`, `recrawl/quota/`,
  `user-added-sitemaps/` (у последнего добавление через POST сейчас падает с 504).
- Переобход URL: `GET .../recrawl/queue/` → 200; постановка URL — `POST
  .../recrawl/queue/` с `{"url": ...}`. 2026-12-31 так поставлены все 13 URL из sitemap
  (ответ 202, 13 задач `IN_PROGRESS`), дневная квота 150, остаток 137.
- Приоритетный переобход sitemap — через API v4.1, месячный лимит 10: `GET
  .../sitemaps/recrawl` → 200 (`monthly_limit_requests` 10, `requests_count` 0); не
  запускали.
- Владелец подтверждён: `GET .../owners/` → 200, `verification_type` `META_TAG`.
- `indexing/history` без загруженных данных хоста — 404 `HOST_NOT_LOADED`.
- Регион хоста и главное зеркало — только интерфейс Вебмастера.
