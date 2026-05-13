/**
 * Конфигурация для раздела 4.1 (Управление главной страницей)
 */
 export interface HomeSettings {
  showBanner: boolean;       // Включен ли рекламный блок
  showNews: boolean;         // Виден ли блок новостей
  showLatestAds: boolean;    // Видны ли новые объявления
  newsLimit: number;         // Сколько новостей показывать (например, 4 или 8)
  bannerRotationSpeed: number; // Скорость смены слайдов в мс (для раздела 9.1)
  layoutOrder: string[];     // Порядок блоков, например: ['banner', 'header', 'search', 'news', 'ads']
}

/**
 * Типизация для рекламного баннера (связь с разделом 9.1)
 */
export interface BannerData {
  id: string;
  imageUrl: string;
  linkUrl: string;
  isActive: boolean;
}

/**
 * Типизация для новости
 */
export interface NewsItem {
  id: string;
  titleRu: string;
  titleTk: string;
  contentRu: string;
  contentTk: string;
  category: string;
  createdAt: string;
  image?: string;
}