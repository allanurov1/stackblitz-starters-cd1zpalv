'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/hooks/useTranslation';

export default function HomeSearch() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      // В будущем здесь будет переход на страницу фильтров:
      // window.location.href = `/search?q=${encodeURIComponent(query)}`;
      console.log('Searching for:', query);
    }
  };

  return (
    <div className="bg-[#f0f2f5] py-[12px] border-b border-[#ccc]">
      <div className="max-w-[1170px] mx-auto px-4">
        <form onSubmit={handleSearch} className="relative flex items-center">
          {/* Иконка лупы */}
          <span className="absolute left-3 text-[#aaa] text-[16px] pointer-events-none">
            🔍
          </span>
          
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search_placeholder', 'Поиск')} 
            className="w-full h-[38px] pl-10 pr-4 border border-[#ccc] rounded-[2px] text-[14px] outline-none focus:border-[#3b5998] focus:shadow-[inset_0_1px_1px_rgba(0,0,0,0.075),0_0_8px_rgba(102,175,233,0.6)] transition-all bg-white"
          />

          {/* Кнопка Найти (опционально, в tmcars часто просто input, но мы добавим для удобства) */}
          <button 
            type="submit"
            className="absolute right-[1px] top-[1px] bottom-[1px] px-6 bg-white border-l border-[#ccc] text-[#3b5998] font-bold text-[13px] hover:bg-[#f9f9f9] rounded-r-[2px]"
          >
            {t('search_button', 'Найти')}
          </button>
        </form>
      </div>
    </div>
  );
}