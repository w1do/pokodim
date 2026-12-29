import type { PricingPlan } from '../shared/api/content/types';

export const pricing = [
  {
    id: 'courses',
    title: 'Подписка на курсы',
    description: 'Подписка открывает уроки всех курсов раздела и новые записи.',
    price: { amount: 2500, currency: 'RUB', period: 'month' },
    features: [
      'Первый урок каждого курса открыт без подписки',
      'Уроки всех курсов раздела по одной подписке',
      'Новые записи внутри подписки без отдельной оплаты',
      'Уроки в браузере: установка и настройка окружения не нужны',
    ],
    cta: { label: 'Выбрать курс', href: '/courses/' },
    note: 'Отдельной покупки одного курса нет: подписка открывает весь раздел.',
    verification: 'verified',
    sourceRef:
      'w1do-frontend/src/lib/server/w1do/courses.ts (FALLBACK_PLAN); w1do-frontend/src/lib/courses/hub.ts; w1do-frontend/src/lib/courses/seed.ts',
  },
] satisfies PricingPlan[];
