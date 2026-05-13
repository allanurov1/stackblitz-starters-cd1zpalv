'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BannerData } from './types';

interface HomeBannerProps {
  banners: BannerData[];
  rotationSpeed: number;
  isVisible: boolean;
}

export default function HomeBanner({ banners, rotationSpeed, isVisible }: HomeBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (isVisible && banners.length > 1 && rotationSpeed > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % banners.length);
      }, rotationSpeed);
      return () => clearInterval(interval);
    }
  }, [banners, rotationSpeed, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="w-full bg-[#EBEEF2] pt-0 pb-3"> 
      {/* Контейнер теперь адаптивный:
         - На десктопе max-w-[1170px]
         - Высота подстраивается под содержимое, но имеет мин/макс пределы
      */}
      <div className="max-w-[1170px] mx-auto w-full px-0 sm:px-4">
        <div className="w-full min-h-[90px] md:min-h-[120px] bg-white border-b md:border border-[#ccc] relative overflow-hidden shadow-sm">
          
          {banners.length > 0 ? (
            <Link href={banners[currentIndex].linkUrl} className="block w-full h-full">
              <img 
                src={banners[currentIndex].imageUrl} 
                alt="Рекламный баннер"
                className="w-full h-auto min-h-[90px] object-cover transition-opacity duration-500"
              />
            </Link>
          ) : (
            <div className="w-full h-[120px] flex items-center justify-center text-[#999] text-[12px] font-bold uppercase bg-white">
              РЕКЛАМНЫЙ БАННЕР
            </div>
          )}

          {/* Индикаторы теперь более заметные */}
          {banners.length > 1 && (
            <div className="absolute bottom-2 right-4 flex gap-2">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-[#ff8c00] scale-125' : 'bg-black/20 hover:bg-black/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}