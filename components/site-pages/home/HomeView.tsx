'use client';

import React, { useEffect, useState } from 'react';
import HomeHeader from './HomeHeader';
import HomeBanner from './HomeBanner';
import HomeNews from './HomeNews';
import HomeAds from './HomeAds';
import HomeFooter from './HomeFooter';
import { HomeSettings, BannerData, NewsItem } from './types';

export default function HomeView() {
  const [settings] = useState<HomeSettings>({
    showBanner: true,
    showNews: true,
    showLatestAds: true,
    newsLimit: 4,
    bannerRotationSpeed: 3000,
  });

  const [banners] = useState<BannerData[]>([
    { 
      id: '1', 
      imageUrl: '/ads/galkan-banner.jpg', 
      linkUrl: '#', 
      isActive: true 
    }
  ]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const newsRes = await fetch('/api/news');
        if (newsRes.ok) {
          const newsData = await newsRes.json();
          setNews(newsData);
        }
      } catch (error) {
        console.error("Ошибка загрузки:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      
      {/* 1. РЕКЛАМНЫЙ БАННЕР — САМЫЙ ВЕРХНИЙ БЛОК */}
      {settings.showBanner && (
        <HomeBanner 
          banners={banners} 
          rotationSpeed={settings.bannerRotationSpeed} 
          isVisible={settings.showBanner} 
        />
      )}

      {/* 2. ШАПКА — ТОЛЬКО ОДНА (Зеленый лого + поиск) */}
      <HomeHeader />

      {/* 3. КОНТЕНТ */}
      <main className="flex-grow">
        <div className="max-w-[1170px] mx-auto px-4 mt-8 w-full">
          <HomeNews 
            news={news} 
            isVisible={settings.showNews} 
            limit={settings.newsLimit} 
          />
        </div>

        <div className="max-w-[1170px] mx-auto px-4 mt-4 w-full">
          <HomeAds isVisible={settings.showLatestAds} />
        </div>
      </main>

      {/* 4. ФУТЕР */}
      <HomeFooter />
      
      {loading && (
        <div className="fixed inset-0 bg-white/60 flex items-center justify-center z-[100] backdrop-blur-sm">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#10b981]"></div>
        </div>
      )}
    </div>
  );
}