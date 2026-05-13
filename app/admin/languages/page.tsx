'use client';
import { useState, useEffect } from 'react';

export default function LanguagesManager() {
  const [config, setConfig] = useState<any>(null);
  const [newLang, setNewLang] = useState({ code: '', name: '' });

  useEffect(() => {
    // Тут будет fetch к API настроек
    fetch('/api/settings').then(res => res.json()).then(data => setConfig(data));
  }, []);

  const addLanguage = () => {
    if (!newLang.code || !newLang.name) return;
    const updated = { ...config, languages: [...config.languages, { ...newLang, isDefault: false, isActive: true }] };
    setConfig(updated);
    // Сохранение через POST...
  };

  if (!config) return <div className="p-10 font-black uppercase text-[10px] animate-pulse">Загрузка настроек...</div>;

  return (
    <div className="p-8 bg-white rounded-[35px] shadow-sm border border-slate-100">
      <h1 className="text-sm font-black uppercase tracking-tighter mb-6 text-slate-900">6.1 Управление языками</h1>
      
      <div className="grid gap-4 mb-8">
        {config.languages.map((lang: any) => (
          <div key={lang.code} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[10px] font-black uppercase shadow-sm">
                {lang.code}
              </div>
              <div>
                <p className="text-[12px] font-bold text-slate-900">{lang.name}</p>
                {lang.isDefault && <span className="text-[8px] font-black text-emerald-500 uppercase">Основной</span>}
              </div>
            </div>
            <input type="checkbox" checked={lang.isActive} className="w-5 h-5 accent-slate-900" />
          </div>
        ))}
      </div>

      <div className="p-6 border-2 border-dashed border-slate-100 rounded-3xl">
        <p className="text-[10px] font-black uppercase text-slate-400 mb-4 text-center">Добавить новый язык</p>
        <div className="flex gap-2">
          <input 
            placeholder="Код (en)" 
            className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-2 text-[12px] font-bold outline-none"
            onChange={e => setNewLang({...newLang, code: e.target.value})}
          />
          <input 
            placeholder="Название (English)" 
            className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-2 text-[12px] font-bold outline-none"
            onChange={e => setNewLang({...newLang, name: e.target.value})}
          />
          <button onClick={addLanguage} className="bg-slate-900 text-white px-6 rounded-xl text-[10px] font-black uppercase hover:bg-emerald-500 transition-all">
            +
          </button>
        </div>
      </div>
    </div>
  );
}