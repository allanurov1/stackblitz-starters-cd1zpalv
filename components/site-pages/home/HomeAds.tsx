'use client';

import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';

interface HomeAdsProps {
  isVisible: boolean;
}

export default function HomeAds({ isVisible }: HomeAdsProps) {
  const { t } = useTranslation();

  if (!isVisible) return null;

  // Временные данные для визуализации (позже заменим на fetch)
  const dummyAds = [
    { id: 1, title: 'Toyota Camry 2021 SE', price: '455,000', city: 'Aşgabat', date: 'Bugün' },
    { id: 2, title: 'Hyundai Santa Fe 2022', price: '520,000', city: 'Mary', date: 'Düýn' },
    { id: 3, title: 'BMW 530i 2020', price: '680,000', city: 'Balkan', date: 'Bugün' },
    { id: 4, title: 'Lexus RX350 2019', price: '710,000', city: 'Daşoguz', date: '1 sagat öň' },
  ];

  return (
    <section className="mb-10">
      {/* Заголовок с оранжевой полосой снизу (стиль Leglek/Tmcars) */}
      <div className="border-b-2 border-[#ff8c00] mb-5 inline-block pr-8">
        <h2 className="text-[20px] font-bold italic text-[#333] m-0 uppercase tracking-tight">
          {t('latest_ads_title', 'Täze bildirişler')}
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4">
        {dummyAds.map((ad) => (
          <div key={ad.id} className="bg-white border border-[#ddd] p-1 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            {/* Контейнер фото */}
            <div className="aspect-[4/3] bg-[#f5f5f5] mb-1 overflow-hidden relative">
              <div className="w-full h-full flex items-center justify-center text-[#ccc] text-3xl">
                🚗
              </div>
              {/* Бейдж VIP или Срочно (будущий функционал) */}
              <div className="absolute top-2 left-2 bg-[#ff8c00] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm">
                NEW
              </div>
            </div>

            <div className="p-2 pt-1">
              {/* ЦЕНА - Самый заметный элемент */}
              <p className="text-[17px] font-black text-[#333] mb-0 italic tracking-tighter">
                {ad.price} <span className="text-[12px] font-bold not-italic">TMT</span>
              </p>
              
              {/* НАЗВАНИЕ */}
              <h3 className="text-[13px] text-[#3b5998] font-bold truncate mb-2 group-hover:underline">
                {ad.title}
              </h3>

              {/* ЛОКАЦИЯ И ДАТА */}
              <div className="flex justify-between items-center text-[10px] text-[#999] font-bold border-t pt-2 border-[#f0f0f0]">
                <span className="flex items-center gap-1">
                  <span className="opacity-70">📍</span> {ad.city}
                </span>
                <span>{ad.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Кнопка "Показать еще" */}
      <div className="w-full flex justify-center mt-8">
        <button className="bg-white border-2 border-[#3b5998] text-[#3b5998] px-10 py-2 rounded-full font-bold text-[14px] hover:bg-[#3b5998] hover:text-white transition-all">
          {t('show_more_ads', 'Hemmesini görkez')}
        </button>
      </div>
    </section>
  );
}