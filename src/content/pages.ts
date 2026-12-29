import type { PageContent } from '../shared/api/content/types';
import { faq, generalFaq } from './faq';
import { coursesHub } from './hub';
import { site } from './site';

const pricingFaqIds = ['general-faq-1', 'general-faq-2', 'general-faq-3'];
const pricingFaq = generalFaq.filter((item) => pricingFaqIds.includes(item.id));

const contactItems = [
  ...site.contacts.emails.map((item) => ({ title: item.label, text: item.email })),
  ...(site.contacts.telegram
    ? [
        {
          title: site.ui.telegramLabel,
          text: `${site.contacts.telegram.label}: примеры внедрения агентов и заметки о работе с ИИ.`,
        },
      ]
    : []),
  ...(site.contacts.address ? [{ title: site.ui.addressLabel, text: site.contacts.address }] : []),
];

const requisitesItems = [
  { title: site.ui.legalNameLabel, text: site.contacts.legal.legalName },
  { title: site.ui.legalStatus, text: site.contacts.legal.status },
  { title: site.ui.innLabel, text: site.contacts.legal.inn },
  { title: site.ui.emailLabel, text: site.contacts.legal.email },
];

export const pages = [
  {
    id: 'page-home',
    route: '/',
    hero: {
      eyebrow: 'Онлайн-курсы по ИИ',
      title: coursesHub.h1,
      lead: coursesHub.intro,
      benefits: [
        'Семь направлений обучения',
        'Первый урок каждого курса открыт без подписки',
        'Подписка 2 500 ₽ в месяц открывает все курсы раздела',
      ],
    },
    categories: {
      title: 'Направления обучения',
      lead: 'Курсы собраны вокруг рабочих задач: документы, контент, сайт, процессы и агенты.',
    },
    courses: {
      title: 'Курсы по направлениям',
      lead: 'В разделе шесть курсов и семь направлений: от первого знакомства с нейросетями до агентов с MCP.',
    },
    features: {
      title: 'Что важно знать до старта',
      items: [
        {
          title: 'Первый урок бесплатно',
          text: 'Первый урок каждого курса открыт без подписки: его можно пройти целиком, чтобы понять формат.',
        },
        {
          title: 'Одна подписка на весь раздел',
          text: 'Подписка 2 500 ₽ в месяц открывает уроки всех курсов раздела и новые записи.',
        },
        {
          title: 'Практика на своей задаче',
          text: 'Разбираем шаги урока и повторяем их на ваших данных: письмах, таблицах, заявках, документах.',
        },
        {
          title: 'Уроки в браузере',
          text: 'Установка и настройка окружения не нужны, доступ к модели — обычный.',
        },
      ],
    },
    roleTracks: {
      title: 'Курсы по ИИ для вашей роли',
      lead: 'Роль, рабочая задача и направление, которое её закрывает.',
      items: coursesHub.roleTracks,
    },
    steps: {
      title: 'Как проходит обучение',
      items: coursesHub.steps,
    },
    pricing: {
      title: 'Стоимость обучения',
      lead: 'Подписка 2 500 ₽ в месяц открывает уроки всех курсов раздела. Первый урок каждого курса открыт без подписки.',
    },
    faq: {
      title: 'Вопросы и ответы',
      items: generalFaq,
    },
    news: {
      title: 'Статьи и новости',
      lead: 'Раздел готовится: публикаций пока нет.',
      text: 'Статьи и новости появятся здесь позже. Пока можно выбрать курс и начать с бесплатного урока.',
    },
    cta: {
      title: 'Начните с бесплатного урока',
      lead: 'Первый урок каждого курса открыт без подписки: его можно пройти целиком, чтобы оценить формат.',
      label: 'Выбрать курс',
      href: '/courses/',
    },
    seo: {
      title: 'Курсы по ИИ и нейросетям: обучение онлайн | AiCRAFT',
      description:
        'Обучение ИИ и нейросетям в AiCRAFT: семь направлений, шесть курсов и первый урок каждого курса бесплатно. Подписка на все курсы — 2 500 ₽ в месяц.',
      verification: 'verified',
      sourceRef:
        'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB; w1do-frontend/src/lib/courses/seed.ts#seedCourses',
    },
    updatedAt: '2026-12-06',
    verification: 'verified',
    sourceRef:
      'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB; w1do-frontend/src/lib/courses/seed.ts#seedCourses',
  },
  {
    id: 'page-courses',
    route: '/courses/',
    hero: {
      eyebrow: 'Каталог курсов',
      title: coursesHub.catalogH1,
      lead: coursesHub.catalogLead,
      benefits: [
        'Первый урок каждого курса открыт без подписки',
        'Подписка 2 500 ₽ в месяц открывает все курсы раздела',
      ],
    },
    seoText: coursesHub.seoText,
    cta: {
      title: 'Начните с бесплатного урока',
      lead: 'Первый урок каждого курса открыт без подписки: его можно пройти целиком, чтобы понять формат.',
      label: 'Пройти первый урок бесплатно',
      href: '/courses/chatgpt-dlya-raboty/',
    },
    seo: {
      title: coursesHub.seoTitle,
      description: coursesHub.seoDescription,
      verification: 'verified',
      sourceRef: 'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB.seoTitle',
    },
    updatedAt: '2026-12-06',
    verification: 'verified',
    sourceRef:
      'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB; w1do-frontend/src/lib/courses/seed.ts#seedCourses',
  },
  {
    id: 'page-pricing',
    route: '/pricing/',
    hero: {
      eyebrow: 'Тариф',
      title: 'Подписка на курсы AiCRAFT',
      lead: 'Одна подписка открывает уроки всех курсов раздела: ChatGPT, нейросети с нуля, видео, сайты, автоматизация, агенты с MCP и промпты.',
    },
    sections: [
      {
        id: 'pricing-details',
        title: 'Что важно знать о подписке',
        items: [
          {
            title: 'Первый урок бесплатно',
            text: 'Первый урок каждого курса открыт без подписки: его можно пройти целиком до оформления.',
          },
          {
            title: 'Одна подписка на весь раздел',
            text: 'Подписка 2 500 ₽ в месяц открывает уроки всех курсов раздела и новые записи.',
          },
          {
            title: 'Отдельной покупки курса нет',
            text: 'Покупки одного курса нет — отдельной оплаты направления не предусмотрено.',
          },
          {
            title: 'Новые записи входят в подписку',
            text: 'Новые записи внутри подписки: за обновления мы не берём отдельно.',
          },
          {
            title: 'Видео уроков пока нет',
            text: 'Видео добавляем по мере записи, на месте плеера стоит пометка. Текст урока и порядок практики открыты с самого начала.',
          },
        ],
      },
    ],
    faq: {
      title: 'Вопросы о подписке',
      items: pricingFaq,
    },
    cta: {
      title: 'Начните с бесплатного урока',
      lead: 'Первый урок каждого курса открыт без подписки.',
      label: 'Выбрать курс',
      href: '/courses/',
    },
    seo: {
      title: 'Подписка на курсы AiCRAFT: 2 500 ₽ в месяц, все курсы',
      description:
        'Подписка 2 500 ₽ в месяц открывает уроки всех курсов раздела: ChatGPT, нейросети с нуля, видео, сайты, автоматизация, агенты с MCP и промпты.',
      verification: 'verified',
      sourceRef:
        'w1do-frontend/src/lib/server/w1do/courses.ts (FALLBACK_PLAN); w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB',
    },
    updatedAt: '2026-12-29',
    verification: 'verified',
    sourceRef:
      'w1do-frontend/src/lib/server/w1do/courses.ts (FALLBACK_PLAN); w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB',
  },
  {
    id: 'page-faq',
    route: '/faq/',
    hero: {
      eyebrow: 'Вопросы и ответы',
      title: 'Вопросы и ответы о курсах AiCRAFT',
      lead: 'Собрали ответы о подписке, бесплатном первом уроке, формате занятий и практике на своих задачах. Если вопроса нет в списке, напишите на info@aicraft.agency.',
    },
    faq: {
      title: 'Вопросы и ответы',
      items: faq,
    },
    cta: {
      title: 'Не нашли ответ?',
      lead: 'Вопросы о курсах и подписке — на info@aicraft.agency.',
      label: 'Задать вопрос',
      href: 'mailto:info@aicraft.agency',
    },
    seo: {
      title: 'Вопросы и ответы о курсах по ИИ и нейросетям | AiCRAFT',
      description:
        'Ответы на вопросы о курсах AiCRAFT: зачем нужна подписка, как устроен бесплатный первый урок, есть ли видео и как проходит практика на своих задачах.',
      verification: 'verified',
      sourceRef:
        'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB.faq; w1do-frontend/src/lib/courses/seed.ts',
    },
    updatedAt: '2026-12-29',
    verification: 'verified',
    sourceRef:
      'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB.faq; w1do-frontend/src/lib/courses/seed.ts',
  },
  {
    id: 'page-about',
    route: '/about/',
    hero: {
      eyebrow: 'О школе',
      title: 'О курсах AiCRAFT',
      lead: 'AiCRAFT — курсы по ИИ и нейросетям для тех, кто применяет модели в работе: от первого запроса к ChatGPT до сборки агента с инструментами MCP.',
    },
    sections: [
      {
        id: 'about-approach',
        title: 'Подход к обучению',
        text: 'Обучение ИИ начинается не с теории модели, а с операции, которую вы выполняете каждый день. В разделе семь направлений: работа с текстами, контент, сайт, процессы и агенты.',
      },
      {
        id: 'about-skills',
        title: 'Навыки и проекты',
        items: [
          {
            title: 'Запросы к моделям',
            text: 'Собираем запрос из четырёх частей: что сделать, на каких данных, в каком виде вернуть результат и чего делать нельзя.',
          },
          {
            title: 'Практика на своих задачах',
            text: 'Повторяем шаги урока на своей задаче: письма, таблицы, заявки, документы — и сверяем результат с исходником.',
          },
          {
            title: 'Проекты средствами ИИ',
            text: 'Собираем ролик, страницу сайта, сценарий автоматизации и агента с инструментами MCP.',
          },
        ],
      },
      {
        id: 'about-format',
        title: 'Формат работы',
        text: 'Уроки открываются в браузере: установка и настройка окружения не нужны, доступ к модели обычный. Видео уроков пока нет — добавляем записи по мере готовности, текст урока и порядок практики открыты с самого начала.',
      },
      {
        id: 'about-access',
        title: 'Доступ и стоимость',
        text: 'Первый урок каждого курса открыт без подписки. Остальные уроки открывает подписка 2 500 ₽ в месяц на весь раздел, включая новые материалы.',
      },
    ],
    cta: {
      title: 'Начните с бесплатного урока',
      lead: 'Первый урок каждого курса открыт без подписки.',
      label: 'Выбрать курс',
      href: '/courses/',
    },
    seo: {
      title: 'О курсах AiCRAFT: обучение работе с ИИ и нейросетям',
      description:
        'AiCRAFT — курсы по ИИ и нейросетям: семь направлений, шесть курсов, практика на своих задачах и первый урок каждого курса без подписки. Подписка — 2 500 ₽/мес.',
      verification: 'verified',
      sourceRef:
        'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB; w1do-frontend/src/lib/courses/seed.ts#seedCourses',
    },
    updatedAt: '2026-12-29',
    verification: 'verified',
    sourceRef:
      'w1do-frontend/src/lib/courses/hub.ts#COURSES_HUB; w1do-frontend/src/lib/courses/seed.ts#seedCourses',
  },
  {
    id: 'page-mentors',
    route: '/mentors/',
    hero: {
      eyebrow: 'Преподаватели и менторы',
      title: 'Преподаватели и менторы курсов AiCRAFT',
      lead: 'Состав преподавателей и менторов уточняется.',
    },
    sections: [
      {
        id: 'mentors-status',
        title: 'Состав уточняется',
        text: 'Имена, регалии и фотографии преподавателей и менторов не публикуются без подтверждения.',
      },
    ],
    cta: {
      title: 'Начните с бесплатного урока',
      lead: 'Первый урок каждого курса открыт без подписки.',
      label: 'Выбрать курс',
      href: '/courses/',
    },
    seo: {
      title: 'Преподаватели и менторы курсов AiCRAFT по ИИ и нейросетям',
      description:
        'Преподаватели и менторы курсов AiCRAFT по ИИ и нейросетям: состав уточняется. Первый урок каждого курса открыт без подписки, подписка — 2 500 ₽/мес.',
      verification: 'verified',
      sourceRef: 'w1do-frontend: подтверждённые данные о преподавателях и менторах отсутствуют',
    },
    updatedAt: '2026-12-29',
    verification: 'verified',
    sourceRef: 'w1do-frontend: подтверждённые данные о преподавателях и менторах отсутствуют',
  },
  {
    id: 'page-contacts',
    route: '/contacts/',
    hero: {
      eyebrow: 'Контакты',
      title: 'Контакты AiCRAFT',
      lead: 'Вопросы о курсах, подписке и сотрудничестве — напишите на почту или в Telegram.',
    },
    sections: [
      {
        id: 'contacts-channels',
        title: 'Способы связи',
        items: contactItems,
      },
      {
        id: 'contacts-requisites',
        title: 'Реквизиты',
        items: requisitesItems,
      },
    ],
    cta: {
      title: 'Напишите в Telegram',
      lead: '«IT-ИИшница в Telegram»: примеры внедрения агентов и заметки о работе с ИИ.',
      label: 'Написать в Telegram',
      href: 'https://t.me/+sJeHrjLGkbNjN2Yy',
    },
    seo: {
      title: 'Контакты AiCRAFT: почта, Telegram-канал и реквизиты',
      description:
        'Связаться с AiCRAFT: info@aicraft.agency, partners@aicraft.agency, offer@aicraft.agency и Telegram-канал «IT-ИИшница». Реквизиты исполнителя и адрес.',
      verification: 'verified',
      sourceRef:
        'w1do-frontend/src/lib/contact-emails.ts; w1do-frontend/src/lib/requisites.ts; w1do-frontend/src/components/shared/Footer.astro',
    },
    updatedAt: '2026-12-29',
    verification: 'verified',
    sourceRef:
      'w1do-frontend/src/lib/contact-emails.ts; w1do-frontend/src/lib/requisites.ts; w1do-frontend/src/components/shared/Footer.astro',
  },
  {
    id: 'page-404',
    route: '/404/',
    hero: {
      title: 'Страница не найдена',
      lead: 'Возможно, страница удалена или в адресе опечатка. Перейдите на главную или в каталог курсов.',
    },
    seo: {
      title: 'Страница не найдена — курсы по ИИ и нейросетям AiCRAFT',
      description:
        'Запрошенная страница не найдена или перемещена. Перейдите на главную или в каталог курсов AiCRAFT, а если нужна помощь — напишите на info@aicraft.agency.',
      noindex: true,
      verification: 'verified',
      sourceRef: 'editorial: служебная страница 404 без фактических утверждений',
    },
    updatedAt: '2026-12-29',
    verification: 'verified',
    sourceRef: 'editorial: служебная страница 404 без фактических утверждений',
  },
] satisfies PageContent[];
