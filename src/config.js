/**
 * ЕДИНЫЙ КОНФИГ КЛИНИКИ
 * Все тексты, контакты, пункты меню, услуги, шаги, стандарты качества и FAQ
 * редактируются строго здесь.
 *
 * Поддержка персональных ссылок без пересборки (например, из парсера 2ГИС):
 *   ?name=Название+клиники&wa=77001234567&address=г.+Астана,+пр.+Мангилик+Ел,+10
 * Дополнительно (если есть реальные данные в 2ГИС):
 *   &rating=4.9&reviews=185&years=8
 */

export const defaultConfig = {
  clinic: {
    name: 'AURA DIGITAL DENTAL',
    shortTag: 'ЦИФРОВАЯ СТОМАТОЛОГИЯ • АСТАНА',
    city: 'Астана',
    address: 'г. Астана, район Есиль (адрес уточняется в конфиге)',
    schedule: 'Ежедневно • 09:00 – 21:00',
    statusBadge: 'Открыто • Онлайн-запись',
    whatsappNumber: '77000000000',
    whatsappDisplay: '+7 (700) 000-00-00',
    whatsappDefaultMessage:
      'Здравствуйте! Хочу записаться на консультацию и 3D-диагностику.',
    instagram: '',
    twoGisUrl: '',
  },

  /**
   * Реальные числовые показатели клиники.
   * СТРОГО: оставляйте null, если нет подтверждённых данных.
   * Когда значение null или пусто — счётчик скрывается и автоматически
   * заменяется на универсальный факт о сервисе.
   */
  verifiedStats: {
    rating2gis: null, // например: 4.9
    reviewsCount: null, // например: 320
    yearsExperience: null, // например: 7
    installmentMonths: 12, // реальное условие Kaspi 0-0-12 (можно поставить null, чтобы скрыть)
  },

  /**
   * Карточки метрик / преимуществ под бегущей строкой.
   * Привязаны к verifiedStats: если statKey имеет число — запускается
   * анимированный счётчик от 0 до целевого значения при скролле.
   * Если null — отображается универсальный факт (fallbackTitle + fallbackSubtitle).
   */
  metrics: [
    {
      id: 'rating',
      statKey: 'rating2gis',
      decimals: 1,
      prefix: '',
      suffix: ' ★',
      label: 'Рейтинг в 2ГИС',
      sublabel: 'Подтверждённая оценка клиники',
      fallbackTitle: 'Бесплатная диагностика',
      fallbackSubtitle: 'Первичный осмотр и понятный план лечения',
      icon: 'Sparkles',
    },
    {
      id: 'reviews',
      statKey: 'reviewsCount',
      decimals: 0,
      prefix: '',
      suffix: '+',
      label: 'Отзывов в 2ГИС',
      sublabel: 'Реальные оценки пациентов',
      fallbackTitle: 'Оплата через Kaspi',
      fallbackSubtitle: 'Удобная оплата и рассрочка Kaspi 0-0-12',
      icon: 'CreditCard',
    },
    {
      id: 'years',
      statKey: 'yearsExperience',
      decimals: 0,
      prefix: '',
      suffix: ' лет',
      label: 'Практики в Астане',
      sublabel: 'Современные клинические протоколы',
      fallbackTitle: 'Гарантия по договору',
      fallbackSubtitle: 'Фиксированная смета и официальный договор',
      icon: 'ShieldCheck',
    },
    {
      id: 'installment',
      statKey: 'installmentMonths',
      decimals: 0,
      prefix: '0-0-',
      suffix: '',
      label: 'Рассрочка Kaspi',
      sublabel: 'Без переплат на комплексное лечение',
      fallbackTitle: 'Цифровой протокол',
      fallbackSubtitle: '3D-сканирование, микроскоп и КТ-контроль',
      icon: 'Cpu',
    },
  ],

  navLinks: [
    { label: 'Направления', href: '#services' },
    { label: 'Этапы', href: '#steps' },
    { label: 'Стандарты', href: '#standards' },
    { label: 'FAQ', href: '#faq' },
  ],

  hero: {
    headlineStart: 'Цифровая стоматология',
    headlineAccent: 'нового поколения',
    headlineEnd: 'в Астане',
    description:
      'Имплантация по 3D-шаблонам, ультратонкие керамические виниры, прозрачные элайнеры и лечение под дентальным микроскопом — с точностью до микрона и без боли.',
    primaryCta: 'Записаться на консультацию',
    secondaryCta: 'Смотреть направления',
    cardTitle: 'Быстрый подбор направления',
    cardSubtitle: 'Выберите задачу — рассчитаем план и время визита в WhatsApp',
    quickDirections: [
      {
        id: 'implant',
        label: 'Имплантация',
        tag: '3D-навигация',
        summary:
          'Цифровое планирование позиции имплантата по КТ-снимку для предсказуемого приживления и точной эстетики.',
        benefit: 'Без разрезов и лишней травмы',
      },
      {
        id: 'veneers',
        label: 'Виниры',
        tag: 'Digital Smile',
        summary:
          'Цифровой дизайн улыбки до начала работы: вы видите будущую форму зубов ещё на этапе примерки.',
        benefit: 'Естественная прозрачность эмали',
      },
      {
        id: 'aligners',
        label: 'Элайнеры',
        tag: '3D-ортодонтия',
        summary:
          'Незаметное исправление прикуса прозрачными каппами с пошаговым прогнозом перемещения зубов.',
        benefit: 'Комфорт без брекетов',
      },
      {
        id: 'microscope',
        label: 'Микроскоп',
        tag: 'Микроэндодонтия',
        summary:
          'Лечение каналов и сложного кариеса под многократным оптическим увеличением с сохранением живых тканей.',
        benefit: 'Максимальная точность лечения',
      },
    ],
  },

  marqueeItems: [
    '3D-ДИАГНОСТИКА',
    'ИМПЛАНТАЦИЯ',
    'БЕЗ БОЛИ',
    'KASPI 0-0-12',
    'ВИНИРЫ',
    'МИКРОСКОП',
    'ЭЛАЙНЕРЫ',
    'АСТАНА',
  ],

  /**
   * 6 направлений для Bento-сетки с Spotlight-свечением
   */
  services: [
    {
      id: 'implantation',
      category: 'Хирургия',
      title: 'Цифровая имплантация',
      tag: '3D-шаблон',
      icon: 'Crosshair',
      featured: true,
      description:
        'Восстановление одного зуба или полного зубного ряда с помощью 3D-навигационного шаблона. Точное позиционирование по данным КТ минимизирует отёк и ускоряет восстановление.',
      highlights: ['Компьютерное 3D-моделирование', 'Атравматичный протокол', 'Гарантия по договору'],
    },
    {
      id: 'veneers',
      category: 'Эстетика',
      title: 'Керамические виниры',
      tag: 'Digital Smile',
      icon: 'Gem',
      featured: true,
      description:
        'Эстетическая реставрация зоны улыбки с предварительным цифровым моделированием. Подбираем естественный оттенок и микрорельеф, гармоничный к чертам лица.',
      highlights: ['Примерка будущей улыбки', 'Бережная подготовка эмали', 'Индивидуальная керамика'],
    },
    {
      id: 'aligners',
      category: 'Ортодонтия',
      title: 'Прозрачные элайнеры',
      tag: '3D-сетап',
      icon: 'ScanFace',
      featured: false,
      description:
        'Эстетичное выравнивание зубов без металлических дуг. Каппы легко снимаются во время еды и гигиены, не нарушая привычный ритм жизни.',
      highlights: ['Незаметны на зубах', '3D-прогноз результата'],
    },
    {
      id: 'microscope',
      category: 'Терапия',
      title: 'Лечение под микроскопом',
      tag: 'Оптика HD',
      icon: 'Microscope',
      featured: false,
      description:
        'Многократное увеличение позволяет находить скрытые каналы, аккуратно перелечивать сложные зубы и удалять только поражённые ткани.',
      highlights: ['Спасение сложных зубов', 'Фотопротокол этапов'],
    },
    {
      id: 'ct-3d',
      category: 'Диагностика',
      title: '3D-КТ и интраоральное сканирование',
      tag: 'Точность',
      icon: 'ScanLine',
      featured: false,
      description:
        'Цифровые слепки без неприятных оттискных масс и объёмная диагностика костной ткани для безошибочного планирования лечения.',
      highlights: ['Без слепочной массы', 'Понятная визуализация'],
    },
    {
      id: 'hygiene',
      category: 'Профилактика',
      title: 'Профессиональная гигиена',
      tag: 'Деликатный уход',
      icon: 'Sparkles',
      featured: false,
      description:
        'Бережное удаление налёта и зубного камня с полировкой эмали и реминерализацией. Профилактика воспаления дёсен и сохранение эстетики реставраций.',
      highlights: ['Комфортная процедура', 'Подбор домашнего ухода'],
    },
  ],

  /**
   * 3 шага до новой улыбки (интерактивный блок + useScroll прогресс-линия)
   */
  steps: [
    {
      number: '01',
      title: '3D-диагностика и цифровой план',
      duration: 'Первый визит',
      description:
        'Проводим осмотр, цифровое сканирование и анализ КТ. Вы видите состояние каждого зуба на экране и получаете подробный план с фиксированной стоимостью до начала лечения.',
      deliverables: [
        'Фото- и 3D-диагностика',
        'Прозрачная смета без скрытых доплат',
        'Подбор вариантов оплаты (включая Kaspi)',
      ],
    },
    {
      number: '02',
      title: 'Бережное лечение по цифровому протоколу',
      duration: 'Точно и без боли',
      description:
        'Работаем с современной анестезией, оптическим увеличением и 3D-шаблонами. Каждый этап контролируется визуально, чтобы лечение проходило спокойно и предсказуемо.',
      deliverables: [
        'Комфортная современная анестезия',
        'Контроль под дентальным микроскопом',
        'Сопровождение координатора на каждом шаге',
      ],
    },
    {
      number: '03',
      title: 'Новая улыбка и гарантийное наблюдение',
      duration: 'Долгосрочный результат',
      description:
        'Фиксируем итоговый результат, оформляем гарантию по договору и составляем персональный график профилактических осмотров для сохранения эффекта на годы.',
      deliverables: [
        'Официальная гарантия по договору',
        'Рекомендации по уходу за реставрациями',
        'Плановые профилактические чекапы',
      ],
    },
  ],

  /**
   * Вместо фейковых отзывов — Стандарты качества клиники и роли команды
   * (строго без выдуманных ФИО и фейковых цифр)
   */
  standards: [
    {
      icon: 'ShieldCheck',
      title: 'Многоступенчатая стерилизация',
      description:
        'Каждый инструмент проходит полный цикл дезинфекции, предстерилизационной очистки и автоклавирования в индивидуальной крафт-упаковке.',
    },
    {
      icon: 'FileCheck2',
      title: 'Прозрачный план и договор',
      description:
        'Стоимость и этапы лечения согласовываются заранее и фиксируются в договоре — без неожиданных доплат в процессе.',
    },
    {
      icon: 'Scan',
      title: 'Цифровой контроль качества',
      description:
        'Использование 3D-сканера, КТ-диагностики и дентального микроскопа исключает работу «вслепую» на каждом клиническом этапе.',
    },
    {
      icon: 'HeartHandshake',
      title: 'Комфорт без стресса и боли',
      description:
        'Аппликационная и компьютерная анестезия, спокойная атмосфера и бережное отношение даже для пациентов с тревогой перед приёмом.',
    },
  ],

  teamRoles: [
    {
      role: 'Хирург-имплантолог',
      focus: 'Цифровая имплантация, костная пластика, 3D-навигация',
      placeholderNote: 'Имя врача (добавим фото и стаж)',
    },
    {
      role: 'Врач-ортопед',
      focus: 'Керамические виниры, безметалловые коронки, Digital Smile',
      placeholderNote: 'Имя врача (добавим фото и стаж)',
    },
    {
      role: 'Ведущий стоматолог-терапевт',
      focus: 'Лечение под микроскопом, эндодонтия, эстетические реставрации',
      placeholderNote: 'Имя врача (добавим фото и стаж)',
    },
    {
      role: 'Врач-ортодонт',
      focus: 'Прозрачные элайнеры, 3D-планирование прикуса',
      placeholderNote: 'Имя врача (добавим фото и стаж)',
    },
  ],

  faq: [
    {
      question: 'Больно ли проходить имплантацию или лечение каналов?',
      answer:
        'Нет. Мы применяем современные протоколы обезболивания и атравматичные методики. Перед основным уколом используется аппликационный гель, а 3D-шаблоны позволяют провести имплантацию максимально бережно.',
    },
    {
      question: 'Можно ли оплатить лечение в рассрочку через Kaspi?',
      answer:
        'Да, доступна удобная оплата и рассрочка через Kaspi (в том числе программы 0-0-12). Точные условия и разбивку по этапам администратор рассчитает для вас на консультации.',
    },
    {
      question: 'Сколько длится первичная консультация и что в неё входит?',
      answer:
        'Обычно приём занимает 30–45 минут. Врач проводит осмотр, при необходимости анализирует 3D-снимок, отвечает на все вопросы и составляет понятный пошаговый план лечения со сметой.',
    },
    {
      question: 'Обязательно ли обтачивать зубы под виниры?',
      answer:
        'Подготовка эмали всегда минимальна и рассчитывается индивидуально на этапе цифрового моделирования. В ряде клинических случаев возможна ультратонкая реставрация с предельно щадящей обработкой.',
    },
    {
      question: 'Предоставляется ли гарантия на выполненные работы?',
      answer:
        'Да, на все ключевые виды лечения и протезирования оформляется официальная гарантия по договору при соблюдении рекомендаций врача и плановых профилактических осмотров.',
    },
  ],

  ctaBlock: {
    badge: 'Онлайн-запись в Астане',
    title: 'Готовы увидеть цифровой план вашей будущей улыбки?',
    description:
      'Напишите нам в WhatsApp или оставьте заявку — администратор подберёт удобное время визита и сориентирует по стоимости.',
    whatsappButton: 'Написать в WhatsApp',
    modalButton: 'Заказать обратный звонок',
  },
};

/**
 * Очистка номера WhatsApp до формата цифр (например, 77001234567)
 */
export function sanitizeWhatsApp(raw) {
  if (!raw) return '';
  const digits = String(raw).replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('8')) {
    return '7' + digits.slice(1);
  }
  if (digits.length === 10) {
    return '7' + digits;
  }
  return digits;
}

/**
 * Красивое форматирование номера РК/РФ для отображения
 */
export function formatPhoneDisplay(raw) {
  const digits = sanitizeWhatsApp(raw);
  if (digits.length === 11 && digits.startsWith('7')) {
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  }
  return raw || '';
}

/**
 * Сборка ссылки на WhatsApp с предзаполненным сообщением
 */
export function buildWhatsAppUrl(whatsappNumber, message) {
  const clean = sanitizeWhatsApp(whatsappNumber);
  const text = encodeURIComponent(message || defaultConfig.clinic.whatsappDefaultMessage);
  return `https://wa.me/${clean}?text=${text}`;
}

/**
 * Чтение параметров из URL (?name=...&wa=...&address=...&rating=...&reviews=...&years=...)
 * Позволяет показывать сайт под любую клинику из парсера 2ГИС без пересборки.
 */
export function getRuntimeConfig() {
  if (typeof window === 'undefined') {
    return defaultConfig;
  }

  const params = new URLSearchParams(window.location.search);
  const urlName = params.get('name')?.trim();
  const urlWa = params.get('wa')?.trim();
  const urlAddress = params.get('address')?.trim();
  const urlRating = params.get('rating')?.trim();
  const urlReviews = params.get('reviews')?.trim();
  const urlYears = params.get('years')?.trim();

  const parsedNumber = (val) => {
    if (val === null || val === undefined || val === '') return undefined;
    const num = Number(val.replace(',', '.'));
    return Number.isFinite(num) && num > 0 ? num : undefined;
  };

  const nextWa = urlWa ? sanitizeWhatsApp(urlWa) : defaultConfig.clinic.whatsappNumber;
  const nextWaDisplay = urlWa ? formatPhoneDisplay(urlWa) : defaultConfig.clinic.whatsappDisplay;

  return {
    ...defaultConfig,
    clinic: {
      ...defaultConfig.clinic,
      name: urlName || defaultConfig.clinic.name,
      address: urlAddress || defaultConfig.clinic.address,
      whatsappNumber: nextWa,
      whatsappDisplay: nextWaDisplay,
    },
    verifiedStats: {
      ...defaultConfig.verifiedStats,
      ...(parsedNumber(urlRating) !== undefined ? { rating2gis: parsedNumber(urlRating) } : {}),
      ...(parsedNumber(urlReviews) !== undefined ? { reviewsCount: parsedNumber(urlReviews) } : {}),
      ...(parsedNumber(urlYears) !== undefined ? { yearsExperience: parsedNumber(urlYears) } : {}),
    },
  };
}
