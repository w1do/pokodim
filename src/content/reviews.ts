import type { Review } from '../shared/api/content/types';

export const reviews: Review[] = [
  {
    id: 'review-chatgpt-dlya-raboty',
    author: 'Имя ученика',
    text: 'Разобрал на своих письмах, как ставить задачу ChatGPT, чтобы ответ можно было проверить. Теперь сначала сверяю факты с исходным документом, потом отправляю.',
    courseSlug: 'chatgpt-dlya-raboty',
    verification: 'draft',
  },
  {
    id: 'review-neyroseti-s-nulya',
    author: 'Имя ученика',
    text: 'Начинал с нуля. Понял, из чего складывается запрос и почему модель теряет нить в длинном диалоге. Помогло, что каждый шаг пробуешь на своём примере.',
    courseSlug: 'neyroseti-s-nulya',
    verification: 'draft',
  },
  {
    id: 'review-video-s-ii',
    author: 'Имя ученика',
    text: 'Собрал короткий ролик по шагам: сценарий, раскадровка, кадры, озвучка. Раньше начинал с генерации картинок и каждый раз переделывал.',
    courseSlug: 'video-s-ii',
    verification: 'draft',
  },
  {
    id: 'review-sayt-s-ii',
    author: 'Имя ученика',
    text: 'Сначала структура страницы, потом тексты и вёрстка. Полезнее всего оказался урок про проверку адаптива: увидел, что ломалось на телефоне.',
    courseSlug: 'sayt-s-ii',
    verification: 'draft',
  },
  {
    id: 'review-avtomatizatsiya-s-ii',
    author: 'Имя ученика',
    text: 'Выбрал одну операцию с заявками и расписал её по шагам. Стало видно, где нужен ИИ, а где хватает обычного правила.',
    courseSlug: 'avtomatizatsiya-s-ii',
    verification: 'draft',
  },
  {
    id: 'review-ii-agenty-i-mcp',
    author: 'Имя ученика',
    text: 'Разобрался, чем агент отличается от чата, и подключил первый MCP-сервер. Отдельно понравился урок про права и журнал вызовов.',
    courseSlug: 'ii-agenty-i-mcp',
    verification: 'draft',
  },
];
