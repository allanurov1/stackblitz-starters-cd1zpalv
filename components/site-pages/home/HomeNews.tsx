'use client';

import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { NewsItem } from './types';

interface HomeNewsProps {
  news: NewsItem[];
  isVisible: boolean;
  limit: number;
}

export default function HomeNews({ news, isVisible, limit }: HomeNewsProps) {
  const { t, lang } = useTranslation();

  // Если блок скрыт в админке (4.1) или новостей нет — не рендерим
  if (!isVisible || news.length === 0) return null;

  // Ограничиваем количество новостей согласно настройкам
  const displayedNews = news.slice(0, limit);

  return (
    <section className="bg-white border border-[#ddd] rounded-[2px] shadow-sm mb-8 overflow-hidden">
      {/* ШАПКА БЛОКА НОВОСТЕЙ */}
      <div className="flex justify-between items-center border-b border-[#eee] px-[15px] py-[10px]">
        <div className="flex items-center gap-4">
          <h2 className="text-[18px] font-bold italic text-[#333] tracking-tight">
            {t('block_news_title', 'Новости')}
          </h2>
          <div className="flex gap-4 text-[12px] font-bold">
            <span className="text-[#3b5998] border-b-[3px] border-[#3b5998] pb-[11px] -mb-[11px] cursor-pointer">
              {t('news_filter_all', 'Последние новости')}
            </span>
            <span className="text-[#999] hover:text-[#333] cursor-pointer transition-colors font-normal">
              {t('news_filter_politics', 'Политика и экономика')}
            </span>
          </div>
        </div>
        <a href="/news" className="text-[11px] text-[#3b5998] font-bold hover:underline">
          {t('all_news_link', 'Все новости »')}
        </a>
      </div>

      {/* СЕТКА НОВОСТЕЙ */}
      <div className="p-[15px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
        {displayedNews.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            {/* Картинка новости */}
            <div className="aspect-[16/9] bg-[#f9f9f9] border border-[#eee] mb-2.5 overflow-hidden relative">
              {item.image ? (
                <img 
                  src={item.image} 
                  alt={item.titleRu} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl opacity-20 grayscale">
                  🗞️
                </div>
              )}
            </div>

            {/* Дата и время */}
            <p className="text-[10px] text-[#aaa] font-bold mb-1 uppercase tracking-tight">
              {new Date(item.createdAt).toLocaleDateString(lang === 'tm' ? 'tk-TM' : 'ru-RU')}
            </p>

            {/* Заголовок новости */}
            <h3 className="text-[13px] font-bold leading-[1.4] text-[#333] group-hover:text-[#3b5998] transition-colors line-clamp-2">
              {lang === 'tm' ? (item.titleTk || item.titleRu) : item.titleRu}
            </h3>
            
            {/* Краткое описание (опционально, мелким шрифтом как в tmcars) */}
            <p className="text-[11px] text-[#777] mt-1.5 line-clamp-2 leading-relaxed font-normal">
              {lang === 'tm' ? (item.contentTk || item.contentRu) : item.contentRu}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}