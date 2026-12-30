import type { FaqItem } from '../shared/api/content/types';
import { categories } from './categories';
import { courses } from './courses';

export const generalFaq = [
  {
    id: 'general-faq-1',
    question: 'Нужна ли подписка, чтобы начать учиться?',
    answer:
      'Нет. Первый урок каждого курса открыт без подписки: его можно прочитать и повторить на своём примере. Остальные уроки открывает подписка за 1 199 ₽ в месяц.',
    category: 'general',
    verification: 'verified',
    sourceRef: 'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB.faq[0]',
  },
  {
    id: 'general-faq-2',
    question: 'Подписка открывает один курс или все?',
    answer:
      'Все курсы раздела сразу: ChatGPT, нейросети с нуля, видео, сайты, автоматизация, агенты с MCP и промпты. Отдельная покупка одного курса не предусмотрена.',
    category: 'general',
    verification: 'verified',
    sourceRef: 'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB.faq[1]',
  },
  {
    id: 'general-faq-3',
    question: 'В уроках уже есть видео?',
    answer:
      'Пока нет. Видео добавляем по мере записи, на месте плеера стоит пометка. Текст урока и порядок практики открыты с самого начала.',
    category: 'general',
    verification: 'verified',
    sourceRef: 'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB.faq[2]',
  },
  {
    id: 'general-faq-4',
    question: 'С чего начать, если опыта с нейросетями нет?',
    answer:
      'С направления «Обучение нейросетям с нуля»: там разбираем, как работает модель, из чего состоит запрос и как проверить ответ. Дальше можно перейти к тому курсу, где стоит рабочая задача.',
    category: 'general',
    verification: 'verified',
    sourceRef: 'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB.faq[3]',
  },
  {
    id: 'general-faq-5',
    question: 'Чем направление отличается от курса?',
    answer:
      'Направление — это кластер задач: в разделе их семь, от ChatGPT до агентов с MCP. Внутри направления идут курсы: уроки по порядку и практика на своей задаче. Поэтому выбирают сначала направление по задаче, потом курс внутри него.',
    category: 'general',
    verification: 'verified',
    sourceRef: 'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB.faq[4]',
  },
  {
    id: 'general-faq-6',
    question: 'Как проходит практика на своей задаче?',
    answer:
      'Берём операцию, которую выполняете регулярно: письмо, выжимку из документа, заявку, страницу сайта. На уроке разбираем шаги, повторяем их на ваших данных и сверяем результат с исходником. Оценку за задание никто не ставит.',
    category: 'general',
    verification: 'verified',
    sourceRef: 'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB.faq[5]',
  },
] satisfies FaqItem[];

const seenQuestions = new Set<string>();

export const faq: FaqItem[] = [
  ...generalFaq,
  ...categories.flatMap((category) => category.faq),
  ...courses.flatMap((course) => course.faq),
].filter((item) => {
  const key = item.question.trim().toLowerCase();
  if (seenQuestions.has(key)) return false;
  seenQuestions.add(key);
  return true;
});
