import type { PricingPlan } from '../shared/api/content/types';

export const pricing = [
  {
    id: 'courses',
    title: 'Подписка',
    description: 'Подписка открывает уроки всех курсов раздела и новые записи.',
    price: { amount: 1199, currency: 'RUB', period: 'month' },
    features: [
      'Первый урок каждого курса открыт без подписки',
      'Уроки всех курсов раздела по одной подписке',
      'Новые записи внутри подписки без отдельной оплаты',
      'Уроки в браузере: установка и настройка окружения не нужны',
    ],
    cta: { label: 'Выбрать курс', href: '/courses/' },
    note: 'Отдельной покупки одного курса нет: подписка открывает весь раздел.',
    verification: 'verified',
    sourceRef: 'владелец сайта: тарифы заданы 2026-12-30',
  },
  {
    id: 'courses-support',
    title: 'Подписка с сопровождением',
    description: 'Все курсы по подписке и помощь по ходу обучения.',
    price: { amount: 4999, currency: 'RUB', period: 'month' },
    features: [
      'Всё, что входит в подписку',
      'Сопровождение по ходу обучения',
      'Помощь с уроками и практикой на вашей задаче',
    ],
    cta: { label: 'Обсудить сопровождение', href: '/contacts/' },
    note: 'Чтобы подключить сопровождение, напишите нам.',
    verification: 'verified',
    sourceRef: 'владелец сайта: тарифы заданы 2026-12-30',
  },
] satisfies PricingPlan[];
