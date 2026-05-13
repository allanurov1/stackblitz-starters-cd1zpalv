'use client';
import React, { useState } from 'react';
import { PostSettingsProvider, usePostSettings, MASTER_CATEGORIES } from './PostSettingsContext';
import { GlobalRules } from './GlobalRules';
import { StepManager } from './StepManager';
import { MobilePreview } from './MobilePreview';

function SettingsContent() {
  const { 
    saveSettings, 
    resetToInitial, 
    activeCategoryId, 
    setActiveCategoryId 
  } = usePostSettings();

  // Состояние для открытия/закрытия списка
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Получаем название текущей категории
  const currentCategory = MASTER_CATEGORIES.find(c => c.id === activeCategoryId);

  return (
    <main className="min-h-screen bg-[#f8fafc] p-6 lg:p-12">
      
      {/* ВЕРХНЯЯ ПАНЕЛЬ: ЗАГОЛОВОК И ДЕЙСТВИЯ */}
      <div className="max-w-[1400px] mx-auto mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative">
          <div className="absolute -left-6 top-0 bottom-0 w-1.5 bg-emerald-500 rounded-full opacity-20" />
          <h1 className="text-4xl font-black uppercase italic tracking-tighter text-slate-900 leading-none">
            Control <span className="text-emerald-500">Center</span>
          </h1>
          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-[0.4em] mt-2 ml-1">
            Настройка архитектуры • Leglek.tm
          </p>
        </div>

        {/* Кнопки Сохранить / Сброс */}
        <div className="flex gap-3">
          <button 
            onClick={resetToInitial}
            className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-slate-400 transition-all flex items-center gap-2"
          >
            🔄 Сброс
          </button>
          <button 
            onClick={saveSettings}
            className="px-8 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100"
          >
            Сохранить архитектуру
          </button>
        </div>
      </div>

      {/* ВЫПАДАЮЩИЙ СПИСОК КАТЕГОРИЙ (DROPDOWN) */}
      <div className="max-w-[1400px] mx-auto mb-12 relative z-50">
        <div className="bg-white p-2 rounded-[2rem] border border-slate-100 shadow-sm flex items-center">
          <span className="ml-6 text-[9px] font-black uppercase text-slate-400 tracking-widest mr-4">Редактируем:</span>
          
          <div className="relative flex-1">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full md:w-[400px] flex items-center justify-between px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold text-slate-700 hover:border-emerald-300 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-emerald-500">●</span>
                {currentCategory?.label}
              </div>
              <span className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}>▼</span>
            </button>

            {/* Тело списка */}
            {isDropdownOpen && (
              <div className="absolute top-full left-0 right-0 md:right-auto md:w-[400px] mt-2 bg-white border border-slate-100 shadow-2xl rounded-3xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                <div className="max-h-[400px] overflow-y-auto no-scrollbar py-2">
                  {MASTER_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveCategoryId(cat.id);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-6 py-4 text-[11px] font-bold uppercase tracking-widest transition-colors ${
                        activeCategoryId === cat.id 
                        ? 'bg-emerald-50 text-emerald-600' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ОСНОВНОЙ КОНТЕНТ (GRID) */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* РЕДАКТОР (7 колонок) */}
        <div className="lg:col-span-7 space-y-16">
          <section className="relative">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-white rounded-3xl flex items-center justify-center shadow-sm border border-slate-100 text-2xl">⚖️</div>
              <div>
                <h2 className="text-xl font-black uppercase italic text-slate-800 tracking-tight">Политика контента</h2>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Лимиты для раздела: {currentCategory?.label}</p>
              </div>
            </div>
            <GlobalRules />
          </section>

          <section className="relative">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-slate-900 rounded-3xl flex items-center justify-center shadow-lg text-2xl text-white">🔗</div>
              <div>
                <h2 className="text-xl font-black uppercase italic text-slate-800 tracking-tight">Цепочка действий</h2>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Управление воронкой подачи</p>
              </div>
            </div>
            <StepManager />
          </section>
        </div>

        {/* ПРЕВЬЮ (5 колонок) */}
        <div className="lg:col-span-5 flex justify-center sticky top-12">
          <div className="relative w-full flex justify-center">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-100 rounded-full blur-[120px] opacity-30 -z-10" />
             <MobilePreview />
          </div>
        </div>
      </div>

      <footer className="max-w-[1400px] mx-auto mt-24 pt-8 border-t border-slate-100 flex justify-between items-center text-[9px] font-bold text-slate-300 uppercase tracking-[0.3em]">
         <span>Leglek Engine © 2026</span>
         <span>Ashgabat, Turkmenistan</span>
      </footer>
    </main>
  );
}

// ГЛАВНЫЙ ЭКСПОРТ (Исправляет ошибку Unhandled Runtime Error)
export default function PostSettingsPage() {
  return (
    <PostSettingsProvider>
      <SettingsContent />
    </PostSettingsProvider>
  );
}