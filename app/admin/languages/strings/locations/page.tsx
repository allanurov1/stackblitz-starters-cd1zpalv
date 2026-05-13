'use client';

import React, { useState, useEffect } from 'react';
// defaultData используем только как запасной вариант до загрузки API
import { TURKMENISTAN_LOCATIONS as defaultData } from '@/lib/data/locations';

export default function LocationsTranslationPage() {
  const [locations, setLocations] = useState([]); // Список локаций из API
  const [translations, setTranslations] = useState<Record<string, string>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // 1. Загружаем структуру локаций (чтобы видеть новые добавленные в 2.5)
        const locRes = await fetch('/api/locations');
        const locData = await locRes.json();
        setLocations(locData.length > 0 ? locData : defaultData);

        // 2. Загружаем существующие переводы
        const transRes = await fetch('/api/translations/locations');
        if (transRes.ok) {
          const transData = await transRes.json();
          setTranslations(transData);
        }
      } catch (error) {
        console.error("Ошибка загрузки:", error);
        setLocations(defaultData);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  // Вспомогательная функция для получения текста названия (на случай если там объект)
  const getName = (name: any) => {
    if (!name) return '';
    return typeof name === 'string' ? name : (name.ru || name.tm || '');
  };

  const mainRegions = locations.filter(loc => loc.parentId === null);

  const handleChange = (id: string, value: string) => {
    setTranslations(prev => ({ ...prev, [id]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/translations/locations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(translations),
      });
      if (response.ok) alert('Успешно сохранено!');
    } catch (error) {
      alert('Ошибка сохранения');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="p-20 text-center font-black text-slate-300 animate-pulse">ЗАГРУЗКА ПЕРЕВОДОВ...</div>;

  return (
    <div className="p-6 space-y-6">
      {/* ШАПКА */}
      <div className="flex justify-between items-center bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl">
            🌐
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">6.2.2 Перевод локаций</h1>
            <p className="text-slate-500 text-sm">Названия городов и этрапов на туркменском</p>
          </div>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 bg-[#1e293b] text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg disabled:opacity-50"
        >
          <span>💾</span>
          {isSaving ? 'СОХРАНЕНИЕ...' : 'СОХРАНИТЬ'}
        </button>
      </div>

      {/* ПОИСК */}
      <div className="relative">
        <span className="absolute left-6 top-1/2 -translate-y-1/2 opacity-40">🔎</span>
        <input 
          type="text" 
          placeholder="Поиск по названию или ID..." 
          className="w-full p-5 pl-16 rounded-[24px] border border-slate-200 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all shadow-sm"
          onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
        />
      </div>

      {/* ТАБЛИЦА */}
      <div className="space-y-4">
        {mainRegions.map(region => {
          const children = locations.filter(loc => loc.parentId === region.id);
          const filteredChildren = children.filter(c => 
            getName(c.name).toLowerCase().includes(searchTerm) || c.id.toLowerCase().includes(searchTerm)
          );

          if (filteredChildren.length === 0 && !getName(region.name).toLowerCase().includes(searchTerm)) return null;

          return (
            <div key={region.id} className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm">
              <div className="bg-slate-50/50 p-4 px-8 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="text-blue-500">📍</span>
                  <span className="font-black text-slate-800 uppercase text-sm tracking-widest">{getName(region.name)}</span>
                  <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-md font-bold uppercase">{region.id}</span>
                </div>
                <div className="w-1/2">
                  <input 
                    type="text"
                    value={translations[region.id] || ''}
                    onChange={(e) => handleChange(region.id, e.target.value)}
                    placeholder="Название на туркменском..."
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm font-bold"
                  />
                </div>
              </div>

              <div className="p-4 px-8 divide-y divide-slate-50">
                {filteredChildren.map(sub => (
                  <div key={sub.id} className="py-4 flex items-center justify-between group">
                    <div className="w-1/3">
                      <p className="text-sm font-bold text-slate-700">{getName(sub.name)}</p>
                      <p className="text-[10px] text-slate-400 uppercase font-medium">{sub.id}</p>
                    </div>
                    <div className="w-1/2">
                      <input 
                        type="text"
                        value={translations[sub.id] || ''}
                        onChange={(e) => handleChange(sub.id, e.target.value)}
                        placeholder="Перевод..."
                        className="w-full p-3 rounded-xl border border-slate-100 group-hover:border-slate-200 focus:border-blue-400 outline-none text-sm transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}