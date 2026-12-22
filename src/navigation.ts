import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';
import merge from 'lodash.merge';

export const headerData = {
  links: [
    {
      text: 'Портфолио',
      href: '/portfolio',
    },
    {
      text: 'Услуги',
      href: '/services',
      links: [
        {
          text: 'Дизайн',
          href: getPermalink('/ux-design'),
        },
        {
          text: 'Исследования',
          href: getPermalink('/ux-researches'),
        },
        {
          text: 'UX-аутстафф',
          href: getPermalink('/ux-outstaff'),
        },
        /*{
          text: 'Все услуги',
          href: getPermalink('/services'),
        },
        {
          text: 'UX/UI-дизайн под ключ',
          href: getPermalink('/services/ux-design'),
        },
        {
          text: 'Точечный редизайн интерфейса',
          href: getPermalink('/services/redesign'),
        },
        {
          text: 'Добавление новой функциональности',
          href: getPermalink('/services/new-features'),
        },
        {
          text: 'Прототип под инвестиции',
          href: getPermalink('/services/prototype'),
        },
        {
          text: 'UI-редизайн',
          href: getPermalink('/services/ui-redesign'),
        },
        {
          text: 'Продуктовое исследование',
          href: getPermalink('/services/research'),
        }, 
        {
          text: 'UX-аудит',
          href: getPermalink('/services/ux-audit'),
        }, 
        {
          text: 'UX-отдел на аутсорсе',
          href: getPermalink('/services/ux-outsource'),
        },
        {
          text: 'Работа в продуктовой команде',
          href: getPermalink('/services/product-team'),
        },
        {
          text: 'Контент-дизайн',
          href: getPermalink('/services/content-design'),
        },*/
      ],
    },
    {
      text: 'Отрасли',
      links: [
        {
          text: 'Медицина',
          href: getPermalink('/industries/healthcare'),
        },
        {
          text: 'Промышленность и безопасность',
          href: getPermalink('/industries/heavy'),
        },
        {
          text: 'B2B и сложные системы',
          href: getPermalink('/industries/enterprise'),
        },
        {
          text: 'E-коммерция',
          href: getPermalink('/industries/ecommerce'),
        },
        {
          text: 'Финансы',
          href: getPermalink('/industries/fintech'),
        },
        {
          text: 'Образование и культура',
          href: getPermalink('/industries/education'),
        },
        {
          text: 'Логистика и транспорт',
          href: getPermalink('/industries/logistics'),
        },
        {
          text: 'Госсектор',
          href: getPermalink('/industries/govtech'),
        },
        {
          text: 'Устройства и приборы',
          href: getPermalink('/interface-types/gui'),
        },
      ],
     },  
    {
      text: 'Экспертиза',
      links: [
        {
          text: 'Статьи',
          href: getPermalink('/publications'),
        },
        {
          text: 'Книги',
          href: getPermalink('/books'),
        },
        {
          text: 'Видео',
          href: getPermalink('/video'),
        },
        {
          text: 'UX-исследования',
          href: getPermalink('/ux-research'),
        }, 
        {
          text: 'Передача макетов в разработку',
          href: getPermalink('/design2dev'),
        },
        {
          text: '100 шпаргалок по дизайну интерфейсов',
          href: getPermalink('/cheatsheets'),
        },    
       ],
    },

    {
      text: 'О нас',
      links: [
        {
          text: 'О компании',
          href: getPermalink('/about'),
        },
        {
          text: 'Награды',
          href: getPermalink('/awards'),
        },
        {
          text: 'Вакансии',
          href: getPermalink('/vacancy'),
        },
        {
          text: 'Выпускники',
          href: getPermalink('/graduates'),
        },
        {
          text: 'Соцсети',
          href: getPermalink('/social-network'),
        },
        {
          text: 'Контакты',
          href: getPermalink('/contacts'),
        },
        {
          text: 'Информация об IT-деятельности',
          href: getPermalink('/accreditation'),
        },
       ],
    },  
    
    /*{
      text: 'UX-аутстафф',
      href: getPermalink('/ux-outstaff'),
    },
    {
      text: 'Дизайн интерфейсов',
      href: getPermalink('/ux-design'),
    }, 
    {
      text: 'Продуктовые исследования',
      href: getPermalink('/ux-researches'),
    },*/    
  ],

};

export const footerData = {
  links: [
    {
      title: 'Услуги',
      links: [
        {
          text: 'UX/UI-дизайн под ключ',
          href: getPermalink('/services/turnkey'),
        },
        {
          text: 'Прототип под инвестицию',
          href: getPermalink('/services/prototype'),
        },
        {
          text: 'UI-редизайн',
          href: getPermalink('/services/ui-redesign'),
        },
        {
          text: 'Точечный редизайн интерфейса',
          href: getPermalink('/services/spot-redesign'),
        },
        {
          text: 'Добавление новых возможностей',
          href: getPermalink('/services/new-features'),
        },
        {
          text: 'UX-аудит',
          href: getPermalink('/services/ux-audit'),
        }
      ],
    },
    {
        title: ' ',
        links: [
          {
            text: 'Продуктовое исследование',
            href: getPermalink('/services/research'),
          },  
          {
            text: 'Усиление команды разработки',
            href: getPermalink('/services/dev-team'),
          },
          {
            text: 'Работа в продуктовой команде',
            href: getPermalink('/services/product-team'),
          },
          {
            text: 'Консультации',
            href: getPermalink('/services/consultation'),
          },
          {
            text: 'Контент-дизайн',
            href: getPermalink('/services/content-design'),
          },
        ],
      },
    {
      title: 'Экспертиза',
      links: [
        {
          text: 'Статьи',
          href: getPermalink('/publications'),
        },
        {
          text: 'UX-исследования',
          href: getPermalink('/ux-research'),
        }, 
        {
          text: 'Передача макетов в разработку',
          href: getPermalink('/design2dev'),
        },
        {
          text: '100 шпаргалок по дизайну интерфейсов',
          href: 'https://sobakapav.ru/cheatsheets',
        },    
        {
          text: 'Книги',
          href: 'https://sobakapav.ru/books',
        },
     ],     
    },
    {
      title: 'О нас',
      links: [
        { text: 'О нас', href: 'https://sobakapav.ru/about' },
        { text: 'Вакансии', href: 'https://sobakapav.ru/vacancy' },
        { text: 'Выпускники', href: 'https://sobakapav.ru/graduates' },
        { text: 'Соцсети', href: 'https://sobakapav.ru/social-network' },
        { text: 'Контакты', href: 'https://sobakapav.ru/contacts' },
        { text: 'Дизайн-задачник', href: 'https://www.eduhund.ru' },         
      ],
    },
  ],
  
  socialLinks: [
    { ariaLabel: 'Telegram', icon: 'tabler:brand-telegram', href: 'https://t.me/sobakawow' },
    { ariaLabel: 'Youtube', icon: 'tabler:brand-youtube', href: 'https://www.youtube.com/playlist?list=PLimfCvKK4fIqcTuyyCsFMwQxOFXxAah1H&disable_polymer=true' },
    { ariaLabel: 'Behance', icon: 'tabler:brand-behance', href: 'https://www.behance.net/sobakapavlova' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/sobakapav' },
  ],
  
};

export const portfolioFilters = {
  'Отрасли': {
    'med': 'Медицина',
    'prom': 'Промышленность',
    'fin': 'Финансы',
    'it': 'IT для бизнеса',
    'ec': 'E-commerce',
    'ed': 'Образование',
    'gos': 'Госсектор',
    'log': 'Транспорт и туризм',
    'telecom': 'Телеком', 
  },
  
  'Платформа': {
    'mob': 'Мобильные интерфейсы',
    'gui': 'GUI устройств и приборов',
  },
  
  'Пользователь': {
    'prof': 'Профессиональные интерфейсы',
    'mass': 'Массовые интерфейсы',
  },
  
  'Услуги': {
    'ux-design': 'UX-дизайн под ключ',
    'prototype': 'Прототип под инвестиции',
    'new-features': 'Добавление новой функциональности',
    'ui-redesign': 'UI-редизайн',
    'redesign': 'Точечный редизайн',
    'ux-audit': 'UX-аудит',
    'research': 'UX-исследование',
    'ux-outsource': 'UX-отдел на аутсорсе',
    'product-team': 'Продуктовая команда',
    'content-design': 'Контент-дизайн',
  },
  'hidden': {
    'alfa': '',
    'alfastrah': '',
    'anggell': '',
    'compel': '',
    'control': '',
    'easydocs': '',
    'elma': '',
    'ecity': '',
    'gazprom': '',
    'jeffit': '',
    'otvinta': '',
    'smartdeal': '',
    'constructor': '',
    'letters': '',
    'cjm': '',
    'kids': '',
    '2026': '',
    '2025': '',
    '2024': '',
    '2023': '',
    '2022': '',
    '2021': '',
    '2020': '',
    '2019': '',
    '2018': '',
    '2017': '',
    '2016': '',
    '2015': '',
    '2014': '',
    '2013': '',
    '2012': '',
  },
  
};

const overrides = {
  'ux-design': 'UX-дизайн',
  'prototype': 'Прототип',
  'new-features': 'Добавление нового',
  'ui-redesign': 'UI',
  'redesign': 'Редизайн',
  'ux-audit': 'Аудит',
  'research': 'Исследование',
  'ux-outsource': 'Аутсорс',
  'product-team': 'Продуктовая команда',
  'consultation': 'Консультация',
  'content-design': 'Контент',
  'gos': 'Госсектор',
  'prom': 'Промышленность',
  'log': 'Транспорт',
  'mob': 'Мобильный',
  'telecom': 'Телеком',
  'gui': 'GUI устройств',
  'prof': 'Профессиональный',
  'mass': 'Массовый',
};

export const lessonByTag = {
'менеджмент': ['boss'],
'бизнес': ['boss'],
'финансы': ['boss'],
'тексты': ['txt'],
'интерфейсы': ['mio', 'uc', 'focus'],
'исследования': ['mio', 'uc'],
'теория': ['mio', 'uc'],
'практика': ['mio', 'uc'],
};

export const tagNames = merge(merge({}, ...Object.values(portfolioFilters)), overrides);

export const defaultTools = [
  {
    title: 'Figma',
    link: 'https://www.figma.com',
    image: '~/assets/images/services/figma.svg',
  },
  {
    title: 'Jira',
    link: 'https://www.atlassian.com/software/jira',
    image: '~/assets/images/services/jira.svg',
  },
  {
    title: 'Miro',
    link: 'https://miro.com',
    image: '~/assets/images/services/miro.svg',
  },
  {
    title: 'Google Docs',
    link: 'https://workspace.google.com/products/docs',
    image: '~/assets/images/services/google-doc.svg',
  },
];

export const people = {
  "NP": {
    "signature": "Наталья Прокофьева, генеральный директор «Собаки Павловой»",
    "img": "/images/cheatsheets/np.jpeg",
    "tg": "https://t.me/procosha",
    "linkedin": "",
    "phone": ""
  },
  "OP": {
    "signature": "Ольга Павлова, директор по развитию «Собаки Павловой»",
    "img": "/images/cheatsheets/op.jpeg",
    "tg": "",
    "linkedin": "",
    "phone": ""
  },
  "ER": {
    "signature": "Евгений Романовский, руководитель проектного офиса «Собаки Павловой»",
    "img": "/images/cheatsheets/er.jpeg",
    "tg": "",
    "linkedin": "",
    "phone": ""
  },
  "RN": {
    "signature": "Роман Небыль, директор по производству «Собаки Павловой»",
    "img": "/images/cheatsheets/rn.jpeg",
    "tg": "https://t.me/roman_nebel",
    "linkedin": "",
    "phone": ""
  }
};

export const cheatsheetSectionNames = {
  'close-up': {title: 'Крупный план', text: 'Общие принципы работы UX-дизайнера в инструменте. От принципов организации пространства, до подходов к решению высокоуровневых задач.'},
  'details': {title:  'Детализация', text: 'Частности, которые вызывают больше всего вопросов у тех, кто хочет принимать осознанные решения в процессе работы над дизайном.'},
  'analysis': {title: 'Аналитика', text: 'То, что нужно сделать прежде чем создать новый проект в Figma или другом инструменте для проектирования.'},
  'team': {title: 'Команда', text: 'Некоторые аспекты коллективной работы над макетами и дизайнерскими задачами.'},
  'techs': {title: 'Технологии и разработка', text: 'Повышение шансов, что спроектированный интерфейс будет внедрен в том виде, в котором его задумала и реализовала дизайн-команда.'},
  'management': {title: 'Менеджмент', text: 'Управление дизайн-проектом требует специфического опыта, помимо классического проектного менеджмента.'},
  'business': {title: 'Бизнес', text: 'Дизайн в целом — это инструмент бизнеса, независимо от того, работаете вы с внутренней или внешней командой.'},
  'customer': {title: 'Заказчик', text: 'Для заказчика нормально не разбираться в дизайне. Однако чем больше знаний и опыта, тем ниже риски проекта.'},
  'other': {title: 'Разное', text: 'Наглядный пример, что в любой структуре нет-нет, да и вылезет раздел «не знаем, куда это лучше приткнуть».'},
};

export const folders = [
  {key: 'ux-design', id: '019cb3fb-ea86-7e6d-b372-2ce1760aedf3', title: 'UX-дизайн', isPrivate: false},
  {key: 'ux-outstaff', id: '019cb3fb-ea86-7b21-88f2-3c4839f9f0d6', title: 'UX-аутстафф', isPrivate: false},
  {key: 'ux-researches', id: '019cb3fb-ea86-7d39-aabb-a8eebb378be3', title: 'UX-исследования', isPrivate: false}
]
