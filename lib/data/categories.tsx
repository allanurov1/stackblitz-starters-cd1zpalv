// lib/data/categories.ts

export interface Category {
  id: string;
  name: string;
  slug?: string;
  icon?: string;
  children?: Category[];
}

// --- 1. КАТЕГОРИЯ: ЭЛЕКТРОНИКА (Префикс: el) ---
const CAT_ELECTRONICS: Category = {
  id: 'el_root', 
  name: 'Электроника', 
  icon: '📱',
  children: [
    { 
      id: 'el_1', name: 'Телефоны и аксессуары', children: [
        { id: 'el_11', name: 'Смартфоны и мобильные телефоны' },
        { id: 'el_12', name: 'Планшеты' },
        { id: 'el_13', name: 'Умные часы и браслеты' },
        { id: 'el_14', name: 'Запчасти для телефонов' },
        { id: 'el_15', name: 'Аксессуары и чехлы' },
        { id: 'el_16', name: 'Стационарные телефоны' }
      ]
    },
    { 
      id: 'el_2', name: 'Компьютерная техника', children: [
        { id: 'el_21', name: 'Ноутбуки' },
        { id: 'el_22', name: 'Настольные компьютеры' },
        { id: 'el_23', name: 'Мониторы' },
        { id: 'el_24', name: 'Комплектующие (Видеокарты, Процессоры)' },
        { id: 'el_25', name: 'Периферия (Мыши, Клавиатуры)' },
        { id: 'el_26', name: 'Сетевое оборудование (Роутеры, Wi-Fi)' },
        { id: 'el_27', name: 'Принтеры и сканеры' },
        { id: 'el_28', name: 'Серверное оборудование' }
      ]
    },
    { 
      id: 'el_3', name: 'ТВ, Аудио и Видео', children: [
        { id: 'el_31', name: 'Телевизоры' },
        { id: 'el_32', name: 'Проекторы' },
        { id: 'el_33', name: 'Акустика и колонки' },
        { id: 'el_34', name: 'Наушники' },
        { id: 'el_35', name: 'Фотоаппараты и видеокамеры' },
        { id: 'el_36', name: 'Игровые приставки (PS, Xbox, Nintendo)' }
      ]
    },
    { 
      id: 'el_4', name: 'Майнинг и блокчейн', children: [
        { id: 'el_41', name: 'ASIC майнеры' },
        { id: 'el_42', name: 'Майнинг фермы (GPU)' },
        { id: 'el_43', name: 'Блоки питания и комплектующие' }
      ]
    },
    { id: 'el_5', name: 'Прочая электроника' }
  ]
};

// --- 2. КАТЕГОРИЯ: РАЗВЛЕЧЕНИЯ (Префикс: en) ---
const CAT_ENTERTAINMENT: Category = {
  id: 'en_root',
  name: 'Развлечения и мероприятия',
  icon: '🍿',
  children: [
    { 
      id: 'en_1', name: 'Афиша и события', children: [
        { id: 'en_11', name: 'Кинотеатры (Расписание сеансов)' },
        { id: 'en_12', name: 'Концерты и музыкальные шоу' },
        { id: 'en_13', name: 'Театры и оперы' },
        { id: 'en_14', name: 'Выставки и галереи' },
        { id: 'en_15', name: 'Фестивали и городские праздники' }
      ]
    },
    { 
      id: 'en_2', name: 'Активный отдых и спорт', children: [
        { id: 'en_21', name: 'Квесты в реальности' },
        { id: 'en_22', name: 'Боулинг и бильярд' },
        { id: 'en_23', name: 'Картинг и экстремальный спорт' },
        { id: 'en_24', name: 'Парки развлечений и аттракционы' },
        { id: 'en_25', name: 'Бассейны и аквапарки' }
      ]
    },
    { 
      id: 'en_3', name: 'Для детей и всей семьи', children: [
        { id: 'en_31', name: 'Детские игровые центры' },
        { id: 'en_32', name: 'Аниматоры и праздники под ключ' },
        { id: 'en_33', name: 'Мастер-классы для детей' },
        { id: 'en_34', name: 'Зоопарки и цирки' }
      ]
    },
    { 
      id: 'en_4', name: 'Ночная жизнь и гастрономия', children: [
        { id: 'en_41', name: 'Ночные клубы и бары' },
        { id: 'en_42', name: 'Караоке' },
        { id: 'en_43', name: 'Рестораны с живой музыкой' },
        { id: 'en_44', name: 'Кальянные и лаунж-зоны' }
      ]
    },
    { 
      id: 'en_5', name: 'Обучение и мастер-классы (Хобби)', children: [
        { id: 'en_51', name: 'Кулинарные курсы' },
        { id: 'en_52', name: 'Танцы и йога' },
        { id: 'en_53', name: 'Рисование и лепка' },
        { id: 'en_54', name: 'IT-клубы и робототехника' }
      ]
    }
  ]
};
// --- 3. КАТЕГОРИЯ: БИЗНЕС (Префикс: bz) ---
const CAT_BIZ: Category = {
  id: 'bz_root', 
  name: 'Бизнес', 
  icon: '💼',
  children: [
    { 
      id: 'bz_1', name: 'Готовый бизнес', children: [
        { id: 'bz_11', name: 'Автобизнес' },
        { id: 'bz_12', name: 'Интернет-магазины и IT' },
        { id: 'bz_13', name: 'Общественное питание' },
        { id: 'bz_14', name: 'Производство' },
        { id: 'bz_15', name: 'Развлечения' },
        { id: 'bz_16', name: 'Сельское хозяйство' },
        { id: 'bz_17', name: 'Сфера услуг' },
        { id: 'bz_18', name: 'Торговля' }
      ]
    },
    { 
      id: 'bz_2', name: 'Оборудование для бизнеса', children: [
        { id: 'bz_21', name: 'Для магазинов' },
        { id: 'bz_22', name: 'Для офиса' },
        { id: 'bz_23', name: 'Для ресторанов и кафе' },
        { id: 'bz_24', name: 'Для салонов красоты' },
        { id: 'bz_25', name: 'Производственное оборудование' },
        { id: 'bz_26', name: 'Промышленное оборудование' },
        { id: 'bz_27', name: 'Складское оборудование' }
      ]
    },
    { id: 'bz_3', name: 'Партнерство и инвестиции' },
    { id: 'bz_4', name: 'Расходные материалы' }
  ]
};
// --- 4. КАТЕГОРИЯ: ДЛЯ ДОМА (Префикс: hm) ---
const CAT_HOME: Category = {
  id: 'hm_root',
  name: 'Для дома',
  icon: '🏠',
  children: [
    { 
      id: 'hm_1', name: 'Бытовая техника', children: [
        { id: 'hm_11', name: 'Для индивидуального ухода', children: [
            { id: 'hm_111', name: 'Бритвы и триммеры' },
            { id: 'hm_112', name: 'Машинки для стрижки' },
            { id: 'hm_113', name: 'Фены и приборы для укладки' },
            { id: 'hm_114', name: 'Эпиляторы' }
        ]},
        { id: 'hm_12', name: 'Для кухни', children: [
            { id: 'hm_121', name: 'Вытяжки' },
            { id: 'hm_122', name: 'Мелкая кухонная техника' },
            { id: 'hm_123', name: 'Микроволновые печи' },
            { id: 'hm_124', name: 'Плиты' },
            { id: 'hm_125', name: 'Посудомоечные машины' },
            { id: 'hm_126', name: 'Холодильники и морозильные камеры' },
            { id: 'hm_127', name: 'Кофемашины' },
            { id: 'hm_128', name: 'Духовые шкафы' }
        ]},
        { id: 'hm_13', name: 'Другое' },
        { id: 'hm_14', name: 'Климатическое оборудование', children: [
            { id: 'hm_141', name: 'Вентиляторы и Кондиционеры' },
            { id: 'hm_142', name: 'Обогреватели' },
            { id: 'hm_143', name: 'Очистители воздуха' },
            { id: 'hm_144', name: 'Термометры и метеостанции' }
        ]},
        { id: 'hm_15', name: 'Техника для дома', children: [
            { id: 'hm_151', name: 'Пылесосы' },
            { id: 'hm_152', name: 'Стиральные машины' },
            { id: 'hm_153', name: 'Утюги' },
            { id: 'hm_154', name: 'Швейные машины' }
        ]}
      ]
    },
    { 
      id: 'hm_2', name: 'Мебель и интерьер', children: [
        { id: 'hm_21', name: 'Другое' },
        { id: 'hm_22', name: 'Компьютерные столы и кресла' },
        { id: 'hm_23', name: 'Кровати, диваны и кресла' },
        { id: 'hm_24', name: 'Кухонные гарнитуры' },
        { id: 'hm_25', name: 'Освещение' },
        { id: 'hm_26', name: 'Подставки и тумбы' },
        { id: 'hm_27', name: 'Предметы интерьера, искусство' },
        { id: 'hm_28', name: 'Столы и стулья' },
        { id: 'hm_29', name: 'Текстиль и ковры' },
        { id: 'hm_210', name: 'Шкафы, комоды и стеллажи' },
        { id: 'hm_211', name: 'Садовая мебель' },
        { id: 'hm_212', name: 'Зеркала' }
      ]
    },
    { 
      id: 'hm_3', name: 'Посуда и товары для кухни', children: [
        { id: 'hm_31', name: 'Посуда' }, 
        { id: 'hm_32', name: 'Товары для кухни' }
      ] 
    },
    { id: 'hm_4', name: 'Продукты питания' },
    { id: 'hm_5', name: 'Растения' },
    { id: 'hm_6', name: 'Хозяйственные товары' }
  ]
};
// --- 5. КАТЕГОРИЯ: ЖИВОТНЫЕ (Префикс: an) ---
const CAT_ANIMALS: Category = {
  id: 'an_root',
  name: 'Животные',
  icon: '🐾',
  children: [
    { 
      id: 'an_1', name: 'Домашние животные', children: [
        { id: 'an_11', name: 'Аквариум' },
        { id: 'an_12', name: 'Кошки' },
        { id: 'an_13', name: 'Птицы' },
        { id: 'an_14', name: 'Собаки' },
        { id: 'an_15', name: 'Грызуны' },
        { id: 'an_16', name: 'Рептилии и экзотические животные' }
      ]
    },
    { 
      id: 'an_2', name: 'Сельскохозяйственные животные', children: [
        { id: 'an_21', name: 'Лошади' },
        { id: 'an_22', name: 'Коровы и КРС' },
        { id: 'an_23', name: 'Овцы и козы' },
        { id: 'an_24', name: 'Птицеводство (куры, гуси)' },
        { id: 'an_25', name: 'Кролики' }
      ]
    },
    { 
      id: 'an_3', name: 'Товары для животных', children: [
        { id: 'an_31', name: 'Корма' },
        { id: 'an_32', name: 'Аксессуары и игрушки' },
        { id: 'an_33', name: 'Клетки и переноски' }
      ]
    },
    { id: 'an_4', name: 'Вязка' }
  ]
};
// --- 6. КАТЕГОРИЯ: ЛИЧНЫЕ ВЕЩИ (Префикс: ps) ---
const CAT_PERSONAL_ITEMS: Category = {
  id: 'ps_root',
  name: 'Личные вещи',
  icon: '👕',
  children: [
    { 
      id: 'ps_1', name: 'Одежда, обувь, аксессуары', children: [
        { 
          id: 'ps_11', name: 'Женская одежда', children: [
            { id: 'ps_111', name: 'Верхняя одежда', children: [
                { id: 'ps_1111', name: 'Пальто и плащи' },
                { id: 'ps_1112', name: 'Куртки и ветровки' },
                { id: 'ps_1113', name: 'Дублёнки и шубы' },
                { id: 'ps_1114', name: 'Жилеты' }
            ]},
            { id: 'ps_112', name: 'Платья, юбки и сарафаны' },
            { id: 'ps_113', name: 'Брюки, джинсы и шорты' },
            { id: 'ps_114', name: 'Трикотаж и топы', children: [
                { id: 'ps_1141', name: 'Свитера и кардиганы' },
                { id: 'ps_1142', name: 'Футболки и майки' },
                { id: 'ps_1143', name: 'Блузки и рубашки' }
            ]},
            { id: 'ps_115', name: 'Нижнее бельё и купальники' },
            { id: 'ps_116', name: 'Обувь', children: [
                { id: 'ps_1161', name: 'Кроссовки и кеды' },
                { id: 'ps_1162', name: 'Туфли и босоножки' },
                { id: 'ps_1163', name: 'Сапоги и ботинки' }
            ]}
          ]
        },
        { 
          id: 'ps_12', name: 'Мужская одежда', children: [
            { id: 'ps_121', name: 'Верхняя одежда', children: [
                { id: 'ps_1211', name: 'Зимние куртки и пуховики' },
                { id: 'ps_1212', name: 'Демисезонные куртки' },
                { id: 'ps_1213', name: 'Пальто и плащи' },
                { id: 'ps_1214', name: 'Бомберы и косухи' }
            ]},
            { id: 'ps_122', name: 'Пиджаки и костюмы' },
            { id: 'ps_123', name: 'Рубашки, футболки и поло' },
            { id: 'ps_124', name: 'Брюки, джинсы и шорты' },
            { id: 'ps_125', name: 'Обувь', children: [
                { id: 'ps_1251', name: 'Кроссовки и кеды' },
                { id: 'ps_1252', name: 'Классические туфли' },
                { id: 'ps_1253', name: 'Ботинки и сапоги' },
                { id: 'ps_1254', name: 'Сандалии и шлепанцы' }
            ]}
          ]
        },
        { id: 'ps_13', name: 'Аксессуары и сумки', children: [
            { id: 'ps_131', name: 'Женские сумки и кошельки' },
            { id: 'ps_132', name: 'Мужские сумки и портфели' },
            { id: 'ps_133', name: 'Ремни, шарфы и головные уборы' },
            { id: 'ps_134', name: 'Очки' }
        ]}
      ]
    },
    { 
      id: 'ps_2', name: 'Детские товары', children: [
        { id: 'ps_21', name: 'Детская одежда и обувь', children: [
            { id: 'ps_211', name: 'Для девочек' },
            { id: 'ps_212', name: 'Для мальчиков' },
            { id: 'ps_213', name: 'Для новорожденных' }
        ]},
        { id: 'ps_22', name: 'Игрушки и игры', children: [
            { id: 'ps_221', name: 'Конструкторы' },
            { id: 'ps_222', name: 'Куклы и мягкие игрушки' },
            { id: 'ps_223', name: 'Радиоуправляемые модели' },
            { id: 'ps_224', name: 'Настольные игры' }
        ]},
        { id: 'ps_23', name: 'Детский транспорт', children: [
            { id: 'ps_231', name: 'Коляски' },
            { id: 'ps_232', name: 'Велосипеды и самокаты' },
            { id: 'ps_233', name: 'Автокресла' }
        ]}
      ]
    },
    { 
      id: 'ps_3', name: 'Красота и здоровье', children: [
        { id: 'ps_31', name: 'Косметика и парфюмерия', children: [
            { id: 'ps_311', name: 'Декоративная косметика' },
            { id: 'ps_312', name: 'Уход за кожей' },
            { id: 'ps_313', name: 'Парфюмерия женская' },
            { id: 'ps_314', name: 'Парфюмерия мужская' }
        ]},
        { id: 'ps_32', name: 'Приборы для ухода', children: [
            { id: 'ps_321', name: 'Фены и стайлеры' },
            { id: 'ps_322', name: 'Эпиляторы и бритвы' }
        ]},
        { id: 'ps_33', name: 'Медицинские изделия' }
      ]
    },
    { 
      id: 'ps_4', name: 'Часы и украшения', children: [
        { id: 'ps_41', name: 'Часы', children: [
            { id: 'ps_411', name: 'Наручные часы' },
            { id: 'ps_412', name: 'Смарт-часы' }
        ]},
        { id: 'ps_42', name: 'Ювелирные изделия', children: [
            { id: 'ps_421', name: 'Золото' },
            { id: 'ps_422', name: 'Серебро' }
        ]},
        { id: 'ps_43', name: 'Бижутерия' }
      ]
    }
  ]
};
// --- 7. КАТЕГОРИЯ: НЕДВИЖИМОСТЬ (Префикс: re) ---
const CAT_REAL_ESTATE: Category = {
  id: 're_root',
  name: 'Недвижимость',
  icon: '🏠',
  children: [
    { 
      id: 're_1', name: 'Продажа квартир и домов', children: [
        { id: 're_11', name: 'Квартиры', children: [
            { id: 're_111', name: 'В готовых домах' },
            { id: 're_112', name: 'В строящихся домах' },
            { id: 're_113', name: 'Студии' },
            { id: 're_114', name: 'Многокомнатные квартиры' }
        ]},
        { id: 're_12', name: 'Дома и коттеджи', children: [
            { id: 're_121', name: 'Дома для постоянного проживания' },
            { id: 're_122', name: 'Таунхаусы' },
            { id: 're_123', name: 'Дачи и садовые дома' }
        ]}
      ]
    },
    { 
      id: 're_2', name: 'Продажа коммерческой и частной недвижимости', children: [
        { id: 're_21', name: 'Коммерческие объекты', children: [
            { id: 're_211', name: 'Офисные и бизнес-центры' },
            { id: 're_212', name: 'Торговые залы и магазины' },
            { id: 're_213', name: 'Склады и промзоны' },
            { id: 're_214', name: 'Помещения свободного назначения' }
        ]},
        { id: 're_22', name: 'Земельные активы', children: [
            { id: 're_221', name: 'Для индивидуального строительства' },
            { id: 're_222', name: 'Земли сельхозназначения' },
            { id: 're_223', name: 'Инвестиционные площадки' }
        ]},
        { id: 're_23', name: 'Гаражи и боксы' }
      ]
    },
    { 
      id: 're_3', name: 'Аренда комнаты, квартиры и дома', children: [
        { id: 're_31', name: 'Жильё (длительно)', children: [
            { id: 're_311', name: 'Квартиры целиком' },
            { id: 're_312', name: 'Комнаты в квартирах' },
            { id: 're_313', name: 'Индивидуальные дома' }
        ]},
        { id: 're_32', name: 'Жильё (краткосрочно)', children: [
            { id: 're_321', name: 'Квартиры посуточно' },
            { id: 're_322', name: 'Гостевые дома и виллы' },
            { id: 're_323', name: 'Апартаменты в отелях' }
        ]}
      ]
    },
    { 
      id: 're_4', name: 'Аренда офиса', children: [
        { id: 're_41', name: 'Кабинеты и малые офисы' },
        { id: 're_42', name: 'Офисные блоки (целые этажи)' },
        { id: 're_43', name: 'Рабочие места (Коворкинг)' },
        { id: 're_44', name: 'Юридические адреса' }
      ]
    },
    { 
      id: 're_5', name: 'Аренда коммерческой и частной недвижимости', children: [
        { id: 're_51', name: 'Торговые площади', children: [
            { id: 're_511', name: 'Места в ТРЦ' },
            { id: 're_512', name: 'Стрит-ритейл (отдельный вход)' }
        ]},
        { id: 're_52', name: 'Производство и логистика', children: [
            { id: 're_521', name: 'Теплые склады' },
            { id: 're_522', name: 'Ангары и открытые площадки' },
            { id: 're_523', name: 'Цеховые помещения' }
        ]},
        { id: 're_53', name: 'Объекты сферы услуг', children: [
            { id: 're_531', name: 'Для медицинских центров' },
            { id: 're_532', name: 'Для кафе и ресторанов' },
            { id: 're_533', name: 'Для салонов красоты' }
        ]}
      ]
    },
    { 
      id: 're_6', name: 'Другая недвижимость', children: [
        { id: 're_61', name: 'Зарубежная недвижимость' },
        { id: 're_62', name: 'Специфические объекты (фермы, элеваторы)' },
        { id: 're_63', name: 'Прочее' }
      ]
    },
    { 
      id: 're_7', name: 'Спрос на аренду жилья/коммерции', children: [
        { id: 're_71', name: 'Ищу жилье для себя' },
        { id: 're_72', name: 'Ищу коммерческое помещение' },
        { id: 're_73', name: 'Сниму гараж/склад' }
      ]
    }
  ]
};
// --- 8. КАТЕГОРИЯ: РАБОТА (Префикс: jb) ---
const CAT_JOBS: Category = {
  id: 'jb_root',
  name: 'Работа',
  icon: '💼',
  children: [
    { 
      id: 'jb_1', name: 'Вакансии (Поиск сотрудников)', children: [
        { 
          id: 'jb_11', name: 'IT, интернет, телеком', children: [
            { id: 'jb_111', name: 'Разработка ПО' },
            { id: 'jb_112', name: 'Дизайн и UX' },
            { id: 'jb_113', name: 'Администрирование сетей' },
            { id: 'jb_114', name: 'Маркетинг и SEO' }
          ]
        },
        { 
          id: 'jb_12', name: 'Медицина и фармацевтика', children: [
            { id: 'jb_121', name: 'Лечащие врачи' },
            { id: 'jb_122', name: 'Младший медперсонал' },
            { id: 'jb_123', name: 'Фармацевтика' },
            { id: 'jb_124', name: 'Лабораторная диагностика' }
          ]
        },
        { 
          id: 'jb_13', name: 'Продажи и торговля', children: [
            { id: 'jb_131', name: 'Розничная торговля' },
            { id: 'jb_132', name: 'Оптовые продажи' },
            { id: 'jb_133', name: 'Работа с клиентами' }
          ]
        },
        { 
          id: 'jb_14', name: 'Строительство и архитектура', children: [
            { id: 'jb_141', name: 'Инженерные специальности' },
            { id: 'jb_142', name: 'Рабочие специальности' },
            { id: 'jb_143', name: 'Проектирование' }
          ]
        },
        { 
          id: 'jb_15', name: 'Транспорт и логистика', children: [
            { id: 'jb_151', name: 'Водители и курьеры' },
            { id: 'jb_152', name: 'Складская логистика' },
            { id: 'jb_153', name: 'ВЭД и перевозки' }
          ]
        },
        { id: 'jb_16', name: 'Без опыта / Студенты' },
        { id: 'jb_17', name: 'Удаленная работа' }
      ]
    },
    { 
      id: 'jb_2', name: 'Резюме (Поиск работы)', children: [
        { id: 'jb_21', name: 'Специалисты среднего звена' },
        { id: 'jb_22', name: 'Руководители и топ-менеджмент' },
        { id: 'jb_23', name: 'Домашний персонал' },
        { id: 'jb_24', name: 'Фриланс и разовые услуги' }
      ]
    },
    { 
      id: 'jb_3', name: 'Тип занятости', children: [
        { id: 'jb_31', name: 'Полный день' },
        { id: 'jb_32', name: 'Сменный график' },
        { id: 'jb_33', name: 'Вахтовый метод' },
        { id: 'jb_34', name: 'Временная работа' }
      ]
    }
  ]
};
// --- 9. КАТЕГОРИЯ: АВТОМОБИЛИ (Префикс: cp) ---
const CAT_CARS_PROFESSIONAL: Category = {
  id: 'cp_root',
  name: 'Автомобили',
  icon: '🚗',
  children: [
    { 
      id: 'cp_1', name: 'Легковые автомобили (по типу использования)', children: [
        { id: 'cp_11', name: 'С пробегом' },
        { id: 'cp_12', name: 'Новые из салонов' },
        { id: 'cp_13', name: 'Внедорожники и кроссоверы' },
        { id: 'cp_14', name: 'Электромобили и гибриды' }, 
        { id: 'cp_15', name: 'Мотоциклы и мототехника' }
      ]
    },
    { 
      id: 'cp_2', name: 'Выбор по типу кузова', children: [
        { id: 'cp_21', name: 'Седаны' },
        { id: 'cp_22', name: 'Хэтчбеки' },
        { id: 'cp_23', name: 'Универсалы' },
        { id: 'cp_24', name: 'Минивэны' },
        { id: 'cp_25', name: 'Пикапы' },
        { id: 'cp_26', name: 'Кабриолеты и купе' }
      ]
    },
    { 
      id: 'cp_3', name: 'Аренда, Услуги и Финансы', children: [
        { id: 'cp_31', name: 'Аренда автомобилей (посуточно/длительно)' },
        { id: 'cp_32', name: 'Услуги водителя' },
        { id: 'cp_33', name: 'Срочный выкуп авто' },
        { id: 'cp_34', name: 'Растаможка и оформление' },
        { id: 'cp_35', name: 'Автокредитование' },
        { id: 'cp_36', name: 'Страхование' }
      ]
    }
  ]
};
// --- 10. КАТЕГОРИЯ: СПЕЦТЕХНИКА (Префикс: hv) ---
const CAT_HEAVY_VEHICLES: Category = {
  id: 'hv_root',
  name: 'Спецтехника и Грузовики',
  icon: '🚜',
  children: [
    { 
      id: 'hv_1', name: 'Грузовой транспорт', children: [
        { id: 'hv_11', name: 'Тягачи' },
        { id: 'hv_12', name: 'Самосвалы' },
        { id: 'hv_13', name: 'Фургоны и рефрижераторы' },
        { id: 'hv_14', name: 'Бортовые грузовики' },
        { id: 'hv_15', name: 'Прицепы и полуприцепы' }
      ]
    },
    { 
      id: 'hv_2', name: 'Строительная техника', children: [
        { id: 'hv_21', name: 'Экскаваторы' },
        { id: 'hv_22', name: 'Погрузчики (фронтальные, вилочные)' },
        { id: 'hv_23', name: 'Бульдозеры и автогрейдеры' },
        { id: 'hv_24', name: 'Бетоносмесители и насосы' },
        { id: 'hv_25', name: 'Краны и автовышки' }
      ]
    },
    { 
      id: 'hv_3', name: 'Сельхозтехника', children: [
        { id: 'hv_31', name: 'Тракторы' },
        { id: 'hv_32', name: 'Комбайны' },
        { id: 'hv_33', name: 'Посевная и почвообрабатывающая техника' },
        { id: 'hv_34', name: 'Опрыскиватели и разбрасыватели' }
      ]
    },
    { 
      id: 'hv_4', name: 'Коммунальная и дорожная техника', children: [
        { id: 'hv_41', name: 'Дорожные катки' },
        { id: 'hv_42', name: 'Мусоровозы' },
        { id: 'hv_43', name: 'Ассенизаторы и поливомоечные машины' }
      ]
    },
    { id: 'hv_5', name: 'Аренда спецтехники (с оператором/без)' }
  ]
};
// --- 11. КАТЕГОРИЯ: ЗАПЧАСТИ (Префикс: ap) ---
const CAT_AUTO_PARTS: Category = {
  id: 'ap_root',
  name: 'Запчасти и аксессуары',
  icon: '⚙️',
  children: [
    { 
      id: 'ap_1', name: 'Запчасти для легковых авто', children: [
        { id: 'ap_11', name: 'Двигатель и компоненты', children: [
            { id: 'ap_111', name: 'Блок цилиндров и ГБЦ' },
            { id: 'ap_112', name: 'Поршневая группа' },
            { id: 'ap_113', name: 'ГРМ и ремни' },
            { id: 'ap_114', name: 'Турбины и нагнетатели' }
        ]},
        { id: 'ap_12', name: 'Ходовая часть и подвеска', children: [
            { id: 'ap_121', name: 'Амортизаторы и стойки' },
            { id: 'ap_122', name: 'Рычаги и сайлентблоки' },
            { id: 'ap_123', name: 'Ступицы и подшипники' }
        ]},
        { id: 'ap_13', name: 'Тормозная система', children: [
            { id: 'ap_131', name: 'Колодки и диски' },
            { id: 'ap_132', name: 'Суппорты и шланги' }
        ]},
        { id: 'ap_14', name: 'Кузовные детали', children: [
            { id: 'ap_141', name: 'Капоты, крылья, двери' },
            { id: 'ap_142', name: 'Бамперы и решетки' },
            { id: 'ap_143', name: 'Зеркала и стекла' }
        ]},
        { id: 'ap_15', name: 'Электроника и освещение', children: [
            { id: 'ap_151', name: 'Фары и фонари' },
            { id: 'ap_152', name: 'Датчики и блоки управления' },
            { id: 'ap_153', name: 'Аккумуляторы' }
        ]}
      ]
    },
    { 
      id: 'ap_2', name: 'Шины и диски', children: [
        { id: 'ap_21', name: 'Шины (Летние / Зимние / Всесезонные)' },
        { id: 'ap_22', name: 'Диски (Литые / Штампованные)' },
        { id: 'ap_23', name: 'Колеса в сборе' }
      ]
    },
    { 
      id: 'ap_3', name: 'Масла и автохимия', children: [
        { id: 'ap_31', name: 'Моторные и трансмиссионные масла' },
        { id: 'ap_32', name: 'Антифризы и спецжидкости' },
        { id: 'ap_33', name: 'Автокосметика и детейлинг' }
      ]
    },
    { 
      id: 'ap_4', name: 'Аксессуары и доп. оборудование', children: [
        { id: 'ap_41', name: 'Автозвук и мультимедиа' },
        { id: 'ap_42', name: 'Видеорегистраторы и радар-детекторы' },
        { id: 'ap_43', name: 'Тюнинг и обвесы' },
        { id: 'ap_44', name: 'Чехлы и коврики' }
      ]
    },
    { id: 'ap_5', name: 'Запчасти для спецтехники и грузовиков' },
    { id: 'ap_6', name: 'Авто на разбор / Машинокомплекты' }
  ]
};
// --- 12. КАТЕГОРИЯ: УСЛУГИ (Префикс: sr) ---
const CAT_SERVICES: Category = {
  id: 'sr_root',
  name: 'Услуги',
  icon: '🛠️',
  children: [
    { 
      id: 'sr_1', name: 'Предложение услуг', children: [
        { 
          id: 'sr_11', name: 'Ремонт и строительство', children: [
            { id: 'sr_111', name: 'Строительство домов под ключ' },
            { id: 'sr_112', name: 'Отделочные работы (малярка, плитка)' },
            { id: 'sr_113', name: 'Сантехника и отопление' },
            { id: 'sr_114', name: 'Электрика и освещение' },
            { id: 'sr_115', name: 'Дизайн интерьера и архитектура' }
          ]
        },
        { 
          id: 'sr_12', name: 'Медицина и здоровье', children: [
            { id: 'sr_121', name: 'Консультации врачей' },
            { id: 'sr_122', name: 'Диагностика (УЗИ, ЭЭГ, МРТ)' },
            { id: 'sr_123', name: 'Стоматология' },
            { id: 'sr_124', name: 'Психология и терапия' },
            { id: 'sr_125', name: 'Массаж и реабилитация' }
          ]
        },
        { 
          id: 'sr_13', name: 'IT, разработка и дизайн', children: [
            { id: 'sr_131', name: 'Создание и продвижение сайтов' },
            { id: 'sr_132', name: 'Разработка мобильных приложений' },
            { id: 'sr_133', name: 'Настройка ПО и серверов (Plesk/Linux)' },
            { id: 'sr_134', name: 'Графический дизайн и логотипы' }
          ]
        },
        { 
          id: 'sr_14', name: 'Транспортные услуги', children: [
            { id: 'sr_141', name: 'Грузоперевозки и переезды' },
            { id: 'sr_142', name: 'Пассажирские перевозки' },
            { id: 'sr_143', name: 'Эвакуаторы и техпомощь' },
            { id: 'sr_144', name: 'Спецтехника в аренду' }
          ]
        },
        { 
          id: 'sr_15', name: 'Красота и уход', children: [
            { id: 'sr_151', name: 'Парикмахерские услуги' },
            { id: 'sr_152', name: 'Маникюр и педикюр' },
            { id: 'sr_153', name: 'Косметология' }
          ]
        },
        { 
          id: 'sr_16', name: 'Обучение и курсы', children: [
            { id: 'sr_161', name: 'Репетиторы и языки' },
            { id: 'sr_162', name: 'Профессиональное обучение' },
            { id: 'sr_163', name: 'Спорт и фитнес' }
          ]
        },
        { id: 'sr_17', name: 'Юридические и финансовые услуги' },
        { id: 'sr_18', name: 'Уборка (Клининг) и бытовые услуги' }
      ]
    },
    { 
      id: 'sr_2', name: 'Запросы на услуги (Спрос)', children: [
        { id: 'sr_21', name: 'Ищу мастера' },
        { id: 'sr_22', name: 'Ищу клинику/врача' },
        { id: 'sr_23', name: 'Тендеры на строительство' }
      ]
    }
  ]
};
// --- 13. КАТЕГОРИЯ: ЗНАКОМСТВА (Префикс: dt) ---
const CAT_DATING: Category = {
  id: 'dt_root',
  name: 'Знакомства',
  icon: '❤️',
  children: [
    { 
      id: 'dt_1', name: 'Личные отношения', children: [
        { id: 'dt_11', name: 'Создание семьи (Серьезные отношения)' },
        { id: 'dt_12', name: 'Романтические свидания' },
        { id: 'dt_13', name: 'Общение и переписка' },
        { id: 'dt_14', name: 'Поиск спутника для никаха' } 
      ]
    },
    { 
      id: 'dt_2', name: 'Поиск компании по интересам', children: [
        { id: 'dt_21', name: 'Попутчики для путешествий' },
        { id: 'dt_22', name: 'Партнеры по спорту (Gym/Футбол)' },
        { id: 'dt_23', name: 'Поход в кино, театр или кафе' },
        { id: 'dt_24', name: 'Единомышленники в IT и кодинге' },
        { id: 'dt_25', name: 'Игры и киберспорт' }
      ]
    },
    { 
      id: 'dt_3', name: 'Деловые связи (Networking)', children: [
        { id: 'dt_31', name: 'Поиск бизнес-партнеров' },
        { id: 'dt_32', name: 'Поиск ментора или наставника' },
        { id: 'dt_33', name: 'Инвестиционные сообщества' },
        { id: 'dt_34', name: 'Обмен опытом в медицине' } 
      ]
    },
    { 
      id: 'dt_4', name: 'Мероприятия для знакомств', children: [
        { id: 'dt_41', name: 'Speed Dating (Быстрые свидания)' },
        { id: 'dt_42', name: 'Тематические вечеринки' },
        { id: 'dt_43', name: 'Встречи экспатов и туристов' }
      ]
    }
  ]
};
// --- 14. КАТЕГОРИЯ: ТУРИЗМ (Префикс: tv) ---
const CAT_TRAVEL: Category = {
  id: 'tv_root',
  name: 'Туризм и путешествия',
  icon: '✈️',
  children: [
    { 
      id: 'tv_1', name: 'Зарубежные туры', children: [
        { id: 'tv_11', name: 'Турция (Анталья, Стамбул)' },
        { id: 'tv_12', name: 'ОАЭ (Дубай, Абу-Даби)' },
        { id: 'tv_13', name: 'Европа (Шенгенская зона)' },
        { id: 'tv_14', name: 'Юго-Восточная Азия (Таиланд, Вьетнам)' },
        { id: 'tv_15', name: 'СНГ и ближнее зарубежье' },
        { id: 'tv_16', name: 'Паломнические туры (Хадж и Умра)' }
      ]
    },
    { 
      id: 'tv_2', name: 'Виды отдыха и тематические туры', children: [
        { id: 'tv_21', name: 'Пляжный отдых' },
        { id: 'tv_22', name: 'Лечебно-оздоровительный туризм (Санатории)' },
        { id: 'tv_23', name: 'Горнолыжные курорты' },
        { id: 'tv_24', name: 'Шоппинг-туры' },
        { id: 'tv_25', name: 'Круизы' }
      ]
    },
    { 
      id: 'tv_3', name: 'Внутренний туризм (Туркменистан)', children: [
        { id: 'tv_31', name: 'Национальная туристическая зона «Аваза»' },
        { id: 'tv_32', name: 'Экскурсии в Нохур и Койтендаг' },
        { id: 'tv_33', name: 'Поездки к «Сиянию Каракумов» (Дарваза)' },
        { id: 'tv_34', name: 'Исторические туры (Мерв, Ниса, Куня-Ургенч)' }
      ]
    },
    { 
      id: 'tv_4', name: 'Визы и документы', children: [
        { id: 'tv_41', name: 'Оформление туристических виз' },
        { id: 'tv_42', name: 'Помощь в записи в посольства' },
        { id: 'tv_43', name: 'Перевод документов и апостиль' },
        { id: 'tv_44', name: 'Страхование путешественников' }
      ]
    },
    { 
      id: 'tv_5', name: 'Транспорт и проживание', children: [
        { id: 'tv_51', name: 'Авиабилеты (Бронирование и выкуп)' },
        { id: 'tv_52', name: 'Бронирование отелей и апартаментов' },
        { id: 'tv_53', name: 'Трансферы из аэропортов' }
      ]
    }
  ]
};
// --- ШАГ 3: ПОДВАЛ (СБОРКА МАССИВА И ГЛАВНЫЙ КОМПОНЕНТ) ---

// 1. Собираем все наши константы в единый реестр
export const allCategories = [
  CAT_REAL_ESTATE,
  CAT_JOBS,
  CAT_CARS_PROFESSIONAL,
  CAT_HEAVY_VEHICLES,
  CAT_AUTO_PARTS,
  CAT_SERVICES,
  CAT_ELECTRONICS,
  CAT_HOME,
  CAT_PERSONAL_ITEMS,
  CAT_BIZ,
  CAT_ANIMALS,
  CAT_DATING,
  CAT_TRAVEL,
  CAT_ENTERTAINMENT
];

/**
 * Вспомогательный компонент для рекурсивного рендеринга строк категорий.
 * Позволяет раскрывать вложенные подкатегории любой глубины.
 */
function CategoryRow({ node, depth = 0 }: { node: any; depth?: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="w-full">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`
          group flex items-center px-4 py-3 cursor-pointer transition-colors
          hover:bg-slate-50 border-l-2 
          ${depth === 0 ? 'border-slate-900 bg-white' : 'border-transparent'}
        `}
        style={{ paddingLeft: `${(depth * 20) + 16}px` }}
      >
        {/* Иконка или стрелочка */}
        <span className="w-6 h-6 flex items-center justify-center mr-3 text-lg opacity-80 group-hover:opacity-100">
          {node.icon ? node.icon : (hasChildren ? (isOpen ? '−' : '+') : '•')}
        </span>

        {/* Название и ID */}
        <div className="flex flex-col">
          <span className={`text-[14px] ${depth === 0 ? 'font-semibold tracking-tight' : 'font-light'} text-slate-800 uppercase`}>
            {node.name}
          </span>
          <span className="text-[10px] font-mono text-slate-300 group-hover:text-slate-400 transition-colors uppercase tracking-widest">
            ID: {node.id}
          </span>
        </div>

        {/* Индикатор количества детей */}
        {hasChildren && (
          <span className="ml-auto bg-slate-100 text-slate-400 text-[10px] px-1.5 py-0.5 rounded-full font-medium">
            {node.children.length}
          </span>
        )}
      </div>

      {/* Рекурсивный вызов для вложенных элементов */}
      {isOpen && hasChildren && (
        <div className="bg-[#fcfcfc]/50">
          {node.children.map((child: any) => (
            <CategoryRow key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

// 2. Главная страница управления категориями
export default function CategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Логика фильтрации: ищет совпадения по имени, сохраняя структуру дерева
  const filteredCategories = useMemo(() => {
    if (!searchTerm) return allCategories;
    
    const filterNodes = (nodes: any[]): any[] => {
      return nodes
        .map(node => ({ ...node }))
        .filter(node => {
          const match = node.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        node.id.toLowerCase().includes(searchTerm.toLowerCase());
          if (node.children) {
            node.children = filterNodes(node.children);
            return match || node.children.length > 0;
          }
          return match;
        });
    };
    return filterNodes(allCategories);
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 md:p-12 font-sans text-slate-900 selection:bg-slate-900 selection:text-white">
      <div className="max-w-3xl mx-auto">
        
        {/* Шапка Leglek.tm Management */}
        <header className="flex items-end justify-between mb-16">
          <div>
            <h1 className="text-3xl font-light tracking-tighter text-slate-300">
              Leglek<span className="text-slate-900 font-bold">.tm</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.4em] text-slate-400 mt-2 font-black">
              System Architecture & Categories
            </p>
          </div>

          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-slate-300 uppercase font-bold tracking-widest">Database Version</p>
            <p className="text-xs font-mono text-slate-800">2026.04.01-STABLE</p>
          </div>
        </header>

        {/* Поиск с минималистичным дизайном */}
        <div className="mb-12 relative">
          <input
            type="text"
            placeholder="Поиск по названию или ID..."
            className="w-full bg-transparent border-b-2 border-slate-100 py-4 outline-none focus:border-slate-900 transition-all text-xl font-light placeholder:text-slate-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-widest text-slate-400 hover:text-slate-900"
            >
              Очистить
            </button>
          )}
        </div>

        {/* Основной список */}
        <main className="bg-white rounded-2xl border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] overflow-hidden">
          {filteredCategories.length > 0 ? (
            <div className="divide-y divide-slate-50">
              {filteredCategories.map((cat) => (
                <CategoryRow key={cat.id} node={cat} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <span className="text-4xl mb-4 block">🔍</span>
              <p className="text-slate-300 font-light italic">Ничего не найдено по вашему запросу</p>
            </div>
          )}
        </main>

        <footer className="mt-12 text-center">
          <p className="text-[9px] uppercase tracking-widest text-slate-300">
            Total Root Categories: {allCategories.length} | Leglek Admin Panel
          </p>
        </footer>
      </div>
    </div>
  );
}