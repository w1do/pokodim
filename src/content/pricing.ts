import type { PricingPlan } from '../shared/api/content/types';

export const pricing = [
  {
    id: 'courses',
    title: 'Подписка',
    description: 'Подписка открывает уроки всех курсов раздела и новые записи.',
    price: { amount: 1199, currency: 'RUB', period: 'month' },
    features: [
      'Уроки всех шести курсов',
      'Новые записи без доплаты',
      'Практика на своей задаче',
    ],
    cta: { label: 'Выбрать курс', href: '/courses/' },
    verification: 'verified',
    sourceRef: 'владелец сайта: тарифы заданы 2026-12-30',
  },
  {
    id: 'courses-support',
    title: 'Подписка с сопровождением',
    description: 'Сопровождение по ходу обучения и помощь с уроками и практикой на вашей задаче.',
    price: { amount: 4999, currency: 'RUB', period: 'month' },
    features: [
      'Всё, что входит в подписку',
      'Сопровождение по ходу обучения',
      'Помощь с уроками и практикой на вашей задаче',
    ],
    cta: { label: 'Обсудить сопровождение', href: '/contacts/' },
    verification: 'verified',
    sourceRef: 'владелец сайта: тарифы заданы 2026-12-30',
  },
] satisfies PricingPlan[];
