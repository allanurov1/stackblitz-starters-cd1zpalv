export const ADMIN_NAV = [
  {
    id: 'main',
    title: '1. Главная',
    icon: '🏠',
    subItems: [
      { id: 'concept', title: '1.1 Концепт Leglek', path: '/admin/concept' },
      { id: 'errors', title: '1.2 Найденные ошибки', path: '/admin/errors' },
      { id: 'security', title: '1.3 Безопасность', path: '/admin/security' },
      { id: 'roadmap', title: '1.4 Планы развития', path: '/admin/roadmap' },
      { id: 'team', title: '1.5 Обсуждение команд', path: '/admin/team' },
    ]
  },
  {
    id: 'ads',
    title: '2. Объявления',
    icon: '📢',
    subItems: [
      { id: 'ads-list', title: '2.1 Список объявлений', path: '/admin/ads/list' },
      { id: 'ads-vip', title: '2.2 Платные (ВИП)', path: '/admin/ads/vip' },
      { id: 'ads-cat', title: '2.3 Категории', path: '/admin/categories' }, // Путь исправлен согласно твоей папке
      { id: 'ads-tmpl', title: '2.4 Шаблоны полей', path: '/admin/ads/templates' },
      { id: 'ads-loc', title: '2.5 Локации', path: '/admin/ads/locations' },
      { id: 'ads-tags', title: '2.6 Теги', path: '/admin/ads/tags' },
      { id: 'ads-comm', title: '2.7 Комментарии', path: '/admin/ads/comments' },
    ]
  },
  {
    id: 'news',
    title: '3. Новости',
    icon: '📰',
    subItems: [
      { id: 'news-add', title: '3.1 Добавление новости', path: '/admin/news/add' },
      { id: 'news-comm', title: '3.2 Управление комментариями', path: '/admin/news/comments' },
      { id: 'news-list', title: '3.3 Список новостей', path: '/admin/news/list' },
      { id: 'news-sect', title: '3.4 Разделы новостей', path: '/admin/news/sections' },
      { id: 'news-promo', title: '3.5 Рекламные новости', path: '/admin/news/promo' },
      { id: 'news-tags', title: '3.6 Теги новостей', path: '/admin/news/tags' },
    ]
  },
  {
    id: 'pages',
    title: '4. Страницы',
    icon: '📄',
    subItems: [
      { id: 'p-home', title: '4.1 Главная страница', path: '/admin/pages/home' },
      { id: 'p-news', title: '4.2 Страница новостей', path: '/admin/pages/news' },
      { id: 'p-list', title: '4.3 Список объявлений', path: '/admin/pages/ads-list' },
      { id: 'p-detail', title: '4.4 Детальная объявления', path: '/admin/pages/ads-detail' },
      { id: 'p-auth', title: '4.5 Вход / Регистрация', path: '/admin/pages/auth' },
      { id: 'p-faq', title: '4.8 Вопрос-ответ', path: '/admin/pages/faq' },
      { id: 'p-about', title: '4.9 О нас', path: '/admin/pages/about' },
      { id: 'p-legal', title: '4.11 Соглашение', path: '/admin/pages/legal' },
      { id: 'p-contact', title: '4.12 Контакты', path: '/admin/pages/contacts' },
    ]
  },
  {
    id: 'roles',
    title: '5. Роли Leglek',
    icon: '🔑',
    subItems: [
      { id: 'role-types', title: '5.1 Виды ролей', path: '/admin/roles/types' },
      { id: 'staff-auth', title: '5.2 Данные сотрудников', path: '/admin/roles/access' },
      { id: 'staff-activity', title: '5.3 Активность', path: '/admin/roles/activity' },
      { id: 'staff-notes', title: '5.4 Заметки руководителя', path: '/admin/roles/notes' },
    ]
  },
  {
    id: 'langs',
    title: '6. Языки',
    icon: '🌐',
    subItems: [
      { id: 'lang-list', title: '6.1 Языки', path: '/admin/languages' }, // Исправлено: папка app/admin/languages/page.tsx
      { id: 'lang-cat', title: '6.2.1 Перевод категорий', path: '/admin/languages/strings/categories' }, // Добавлено /strings/
      { id: 'lang-loc', title: '6.2.2 Перевод локаций', path: '/admin/languages/strings/locations' },    // Добавлено /strings/
      { id: 'lang-tmpl', title: '6.2.3 Перевод шаблонов', path: '/admin/languages/strings/templates' },  // Добавлено /strings/
      { id: 'lang-ui', title: '6.2.4 Перевод интерфейса', path: '/admin/languages/strings/ui' },          // Добавлено /strings/
      { id: 'lang-sys', title: '6.2.5 Системные уведомления', path: '/admin/languages/strings/notifications' }, // Исправлено на notifications
      { id: 'lang-seo', title: '6.2.6 SEO и Мета-данные', path: '/admin/languages/strings/seo' },        // Добавлено /strings/
      { id: 'lang-media', title: '6.3 Перевод медиа', path: '/admin/languages/strings/media' },          // Добавлено /strings/
      { id: 'lang-settings', title: '6.4 Настройки перевода', path: '/admin/languages/settings' },
    ]
  },
  {
    id: 'stats',
    title: '7. Статистика',
    icon: '📊',
    subItems: [
      { id: 'stat-site', title: '7.1 Посещаемость', path: '/admin/stats/visits' },
      { id: 'stat-users', title: '7.2 Активность юзеров', path: '/admin/stats/users' },
      { id: 'stat-cat', title: '7.3 По категориям', path: '/admin/stats/categories' },
      { id: 'stat-comm', title: '7.4 По комментариям', path: '/admin/stats/comments' },
      { id: 'stat-news', title: '7.6 По новостям', path: '/admin/stats/news' },
    ]
  },
  {
    id: 'users',
    title: '8. Пользователи',
    icon: '👥',
    subItems: [
      { id: 'u-list', title: '8.1 Список пользователей', path: '/admin/users/list' },
      { id: 'u-ban', title: '8.2 Удаление / Бан', path: '/admin/users/ban' },
      { id: 'u-settings', title: '8.3 Настройки входа', path: '/admin/users/settings' },
      { id: 'u-sellers', title: '8.4 Статус Продавца', path: '/admin/users/sellers' },
    ]
  },
  {
    id: 'ads-promo',
    title: '9. Реклама',
    icon: '💰',
    subItems: [
      { id: 'promo-banners', title: '9.1 Баннеры', path: '/admin/promo/banners' },
      { id: 'promo-settings', title: '9.2 Настройки показов', path: '/admin/promo/settings' },
    ]
  },
  {
    id: 'settings',
    title: '10. Настройки',
    icon: '⚙️',
    subItems: [
      { id: 's-admin', title: '10.1 Функции админки', path: '/admin/settings/functions' },
      { id: 's-common', title: '10.2 Общие настройки', path: '/admin/settings/common' },
    ]
  }
];