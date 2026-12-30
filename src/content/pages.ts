import type { PageContent } from '../shared/api/content/types';
import { faq, generalFaq } from './faq';
import { coursesHub } from './hub';
import { site } from './site';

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
      lessons: {
        chartTitle: 'Уроков в курсах',
        badgeLabel: 'в шести курсах',
        totalLabel: 'Всего',
      },
      benefits: [
        'Семь направлений обучения',
        'Первый урок каждого курса открыт без подписки',
        'Подписка 2 500 ₽ в месяц открывает все курсы раздела',
      ],
    },
    categories: {
      eyebrow: 'Направления',
      title: 'Направления обучения',
      lead: 'Курсы собраны вокруг рабочих задач: документы, контент, сайт, процессы и агенты.',
    },
    courses: {
      eyebrow: 'Курсы AiCRAFT',
      title: 'Курсы по направлениям',
      lead: 'В разделе шесть курсов и семь направлений: от первого знакомства с нейросетями до агентов с MCP.',
    },
    about: {
      eyebrow: 'О школе',
      title: 'О курсах AiCRAFT',
      lead: 'AiCRAFT — курсы по ИИ и нейросетям для тех, кто применяет модели в работе: от первого запроса к ChatGPT до сборки агента с инструментами MCP.',
      items: [
        {
          title: 'Практика на своих задачах',
          text: 'Повторяем шаги урока на своей задаче: письмах, таблицах, заявках, документах — и сверяем результат с исходником.',
        },
        {
          title: 'Первый урок без подписки',
          text: 'Первый урок каждого курса открыт до подписки: его можно пройти целиком, чтобы оценить формат.',
        },
        {
          title: 'Все курсы по одной подписке',
          text: 'Подписка 2 500 ₽ в месяц открывает уроки всех курсов раздела и новые записи.',
        },
      ],
      cta: { label: 'Подробнее о школе', href: '/about/' },
    },
    counters: {
      items: [
        { value: '6', label: 'курсов' },
        { value: '7', label: 'направлений' },
        { value: '24', label: 'урока' },
        { value: '2 500 ₽', label: 'в месяц за все курсы' },
        { value: '0 ₽', label: 'первый урок' },
      ],
    },
    teachers: {
      eyebrow: 'Команда',
      title: 'Преподаватели и менторы',
      lead: 'Состав преподавателей и менторов уточняется.',
      text: 'Имена, регалии и фотографии преподавателей и менторов не публикуются без подтверждения.',
      cta: { label: 'Подробнее', href: '/mentors/' },
    },
    features: {
      eyebrow: 'Почему AiCRAFT',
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
        {
          title: '6 курсов и 24 урока в одном разделе',
          text: 'Семь направлений: от ChatGPT в ежедневной работе до агентов с инструментами MCP.',
        },
      ],
    },
    steps: {
      eyebrow: 'Как начать',
      title: 'Как проходит обучение',
      items: coursesHub.steps,
    },
    faq: {
      eyebrow: 'Вопросы и ответы',
      title: 'Частые вопросы о курсах',
      items: generalFaq,
    },
    news: {
      eyebrow: 'Новости',
      title: 'Новости и материалы',
      lead: 'Раздел готовится: публикаций пока нет.',
      text: 'Статьи и новости появятся здесь позже. Пока можно выбрать курс и начать с бесплатного урока.',
    },
    testimonials: {
      eyebrow: 'Отзывы',
      title: 'Отзывы учеников',
      text: 'Отзывы появятся после первых потоков: публикуем только подтверждённые отзывы учеников с указанием курса.',
      cta: { label: 'Выбрать курс', href: '/courses/' },
      secondary: { label: 'Все вопросы и ответы', href: '/faq/' },
    },
    cta: {
      title: 'Начните с бесплатного урока',
      lead: 'Семь направлений и шесть курсов: первый урок каждого курса открыт без подписки, подписка 2 500 ₽ в месяц открывает уроки всех курсов раздела.',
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
        title: 'Что входит в подписку',
        items: [
          {
            title: 'Уроки всех курсов раздела',
            text: 'Одна подписка открывает все шесть курсов и семь направлений — покупать курсы по отдельности не нужно.',
          },
          {
            title: 'Новые записи без доплат',
            text: 'Новые уроки и записи внутри подписки: за обновления мы не берём отдельно.',
          },
          {
            title: 'Первый урок бесплатно',
            text: 'Первый урок каждого курса открыт без подписки: его можно пройти целиком до оформления.',
          },
          {
            title: 'Уроки в браузере',
            text: 'Установка и настройка окружения не нужны: текст урока и порядок практики открыты с самого начала.',
          },
          {
            title: 'Видео по мере записи',
            text: 'Видео уроков пока нет: добавляем записи по мере готовности, на месте плеера стоит пометка.',
          },
        ],
      },
    ],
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
      title: 'Частые вопросы о курсах',
      items: faq,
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
      title: 'О школе',
      lead: 'AiCRAFT — курсы по ИИ и нейросетям для тех, кто применяет модели в работе: от первого запроса к ChatGPT до сборки агента с инструментами MCP.',
    },
    about: {
      eyebrow: 'Наш подход',
      title: 'Обучение ИИ на своих задачах',
      lead: 'Курсы собраны вокруг рабочих задач: от первого запроса к модели до сборки агента с инструментами MCP. Каждый шаг повторяем на ваших письмах, таблицах, заявках и документах.',
      items: [
        {
          title: 'Практика на своих задачах',
          text: 'Повторяем шаги урока на своей задаче: письма, таблицы, заявки, документы — и сверяем результат с исходником.',
        },
        {
          title: 'Первый урок без подписки',
          text: 'Первый урок каждого курса открыт до подписки: его можно пройти целиком, чтобы оценить формат.',
        },
        {
          title: 'Все курсы по одной подписке',
          text: 'Подписка 2 500 ₽ в месяц открывает уроки всех курсов раздела и новые записи.',
        },
      ],
    },
    sections: [
      {
        id: 'about-approach',
        eyebrow: 'Обучение',
        title: 'Подход к обучению',
        text: 'Обучение ИИ начинается не с теории модели, а с операции, которую вы выполняете каждый день. В разделе семь направлений: работа с текстами, контент, сайт, процессы и агенты.',
      },
      {
        id: 'about-skills',
        eyebrow: 'Навыки',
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
        eyebrow: 'Формат',
        title: 'Формат работы',
        text: 'Уроки открываются в браузере: установка и настройка окружения не нужны, доступ к модели обычный. Видео уроков пока нет — добавляем записи по мере готовности, текст урока и порядок практики открыты с самого начала.',
      },
      {
        id: 'about-access',
        eyebrow: 'Доступ',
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
        eyebrow: 'Команда',
        title: 'Состав уточняется',
        text: 'Имена, регалии и фотографии преподавателей и менторов не публикуются без подтверждения. Когда данные подтвердятся, добавим их в этот раздел.',
      },
    ],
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
      {
        id: 'contacts-help',
        title: 'Остались вопросы по курсам?',
        text: 'Посмотрите ответы на частые вопросы или выберите курс — первый урок каждого курса открыт без подписки.',
      },
    ],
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
