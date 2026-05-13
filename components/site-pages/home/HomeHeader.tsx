'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/useTranslation';

export default function HomeHeader() {
  const { t, lang } = useTranslation();

  const switchLanguage = (newLang: 'ru' | 'tm') => {
    localStorage.setItem('lang', newLang);
    window.dispatchEvent(new Event('languageChange'));
  };

  return (
    <header className="w-full shadow-sm">
      {/* 1. ВЕРХНЯЯ ТОНКАЯ СТРОКА (Инфо-панель) */}
      <div className="bg-[#f8fafc] border-b border-[#e2e8f0] py-1.5">
        <div className="max-w-[1170px] mx-auto px-4 flex justify-between items-center text-[11px] font-medium text-[#64748b]">
          
          {/* Локация и Дата */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-[#10b981] transition-colors">
              <span className="text-[13px]">📍</span>
              <span>Ashgabat</span>
            </div>
            <span className="hidden sm:block border-l border-slate-300 h-3"></span>
            <span className="uppercase tracking-wider">
              {new Intl.DateTimeFormat(lang === 'tm' ? 'tk-TM' : 'ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              }).format(new Date())}
            </span>
          </div>

          {/* Языки и Почта (если залогинен) */}
          <div className="flex items-center gap-6">
            <div className="flex gap-3 border-r border-slate-300 pr-6">
              <button 
                onClick={() => switchLanguage('tm')}
                className={`transition-colors ${lang === 'tm' ? 'text-[#10b981] font-bold' : 'hover:text-slate-900'}`}
              >
                TM
              </button>
              <span className="text-slate-300">/</span>
              <button 
                onClick={() => switchLanguage('ru')}
                className={`transition-colors ${lang === 'ru' ? 'text-[#10b981] font-bold' : 'hover:text-slate-900'}`}
              >
                RU
              </button>
            </div>
            
            {/* Секция пользователя */}
            <div className="flex items-center gap-2 cursor-pointer hover:text-slate-900 transition-colors">
              <div className="w-5 h-5 bg-slate-200 rounded-full flex items-center justify-center text-[10px]">👤</div>
              <span className="lowercase">allanurov1@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ОСНОВНАЯ ПАНЕЛЬ (В стиле твоего скриншота) */}
      <div className="bg-white py-4">
        <div className="max-w-[1170px] mx-auto px-4 flex items-center justify-between gap-8">
          
          {/* ЛОГОТИП ИЗ СКРИНШОТА */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-[#10b981] to-[#059669] rounded-xl flex items-center justify-center shadow-sm shadow-emerald-200">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[22px] font-black tracking-tighter text-[#0f172a]">
                LEGLEK<span className="text-[#10b981]">.TM</span>
              </span>
            </div>
          </Link>

          {/* ПОИСК ВНУТРИ ХЕДЕРА */}
          <div className="flex-grow max-w-[500px] relative">
            <input 
              type="text"
              placeholder={t('search_placeholder', 'Поиск объявлений...')}
              className="w-full h-[44px] bg-[#f1f5f9] border-none rounded-full px-5 pl-12 text-[14px] focus:ring-2 focus:ring-[#10b981]/20 transition-all outline-none"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40 text-[18px]">🔍</span>
          </div>

          {/* КНОПКА ПОДАТЬ ОБЪЯВЛЕНИЕ (Градиент со скриншота) */}
          <div className="flex items-center gap-4">
             <button className="text-[13px] font-bold text-[#64748b] hover:text-[#0f172a] uppercase tracking-wide">
                Вход
             </button>
             <Link 
              href="/post" 
              className="bg-gradient-to-r from-[#10b981] to-[#059669] text-white h-[44px] px-8 rounded-full font-bold text-[13px] uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-100 hover:brightness-105 active:scale-95 transition-all"
            >
              {t('nav_add_post', 'Подать объявление')}
              <span className="text-[18px] mb-0.5">+</span>
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}