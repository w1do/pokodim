import type { Mentor } from '../shared/api/content/types';

export const mentors: Mentor[] = [
  {
    id: 'denis-mitrofanov',
    name: 'Денис Митрофанов',
    role: 'AI-инженер, руководитель ПоКОДим.РФ',
    bio: 'Основатель ПоКОДим.РФ, разработчик ИИ и языковых моделей. Учит работать с моделями так, чтобы ответ можно было проверить по исходнику.',
    topics: [
      'ChatGPT в работе',
      'Автоматизация с ИИ',
      'ИИ-агенты и MCP',
      'Видео с ИИ',
      'Сайт с ИИ',
      'Обучение нейросетям',
    ],
    links: [
      { label: 'Telegram-канал W1DO_DIGITAL', href: 'https://t.me/W1DO_DIGITAL' },
      { label: 'YouTube-канал @w1do_digital', href: 'https://www.youtube.com/@w1do_digital' },
    ],
    avatar: {
      src: '/assets/mentors/denis-mitrofanov.webp',
      alt: 'Денис Митрофанов, AI-инженер и руководитель ПоКОДим.РФ',
      width: 720,
      height: 960,
    },
    verification: 'verified',
    sourceRef: 'w1do-frontend/src/pages/about.astro',
  },
];
