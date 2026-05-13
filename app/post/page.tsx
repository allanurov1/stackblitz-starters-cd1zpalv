'use client';

import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { ALL_TEMPLATES as FALLBACK_TEMPLATES } from '@/lib/data/app-templates';
import { TURKMENISTAN_LOCATIONS } from '@/lib/data/locations.ts'; 
import CategorySelector from '@/components/post/CategorySelector';
import PhotoUploader from '@/components/post/PhotoUploader';
// Импортируем хук перевода
import { useTranslation } from '@/hooks/useTranslation';

export default function PostPage() {
  const { t, lang } = useTranslation(); // Инициализируем перевод
  
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [dynamicFields, setDynamicFields] = useState<Record<string, any>>({});
  const [allTemplates, setAllTemplates] = useState<any[]>(FALLBACK_TEMPLATES);
  
  const [adData, setAdData] = useState({
    title: '', price: '', location: '', phone: '993 ', 
    description: '', allowComments: true, agreed: false
  });

  useEffect(() => {
    const saved = localStorage.getItem('leglek_templates');
    if (saved) try { setAllTemplates(JSON.parse(saved)); } catch (e) {}
    fetch('/api/admin/settings').then(res => res.json()).then(data => {
      if (data?.templates) {
        setAllTemplates(data.templates);
        localStorage.setItem('leglek_templates', JSON.stringify(data.templates));
      }
    });
  }, []);

  const activeTemplate = useMemo(() => {
    return allTemplates.find(tpl => selectedCat && tpl.categoryIds?.includes(selectedCat));
  }, [selectedCat, allTemplates]);

  const updateDynamic = (id: string, val: any) => setDynamicFields(p => ({ ...p, [id]: val }));

  return (
    <div className="max-w-[1200px] mx-auto p-4 md:p-10 min-h-screen bg-slate-50/50 text-left font-sans">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* SIDEBAR: ПРОФИЛЬ */}
        <aside className="lg:w-1/4 space-y-4">
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 text-center">
            <div className="w-20 h-20 bg-emerald-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-black">M</div>
            <h3 className="font-black text-slate-800 uppercase text-sm italic">Muhammed</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">ID: 459022</p>
          </div>
        </aside>

        {/* MAIN FORM */}
        <main className="lg:w-3/4 space-y-6">
          
          {/* 1. КАТЕГОРИИ */}
          <section className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100">
            <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">1</span>
              {t('post.category', 'Категория')}
            </h2>
            <CategorySelector selectedId={selectedCat} onSelect={(id) => { setSelectedCat(id); setDynamicFields({}); }} />
          </section>

          {/* 2. ОСНОВНЫЕ ПОЛЯ */}
          <section className={`bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 transition-all ${!selectedCat ? 'opacity-30 pointer-events-none' : ''}`}>
            <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">2</span>
              {t('post.info', 'Информация')}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              <input placeholder={t('post.placeholder.title', 'Наименование')} className="p-4 bg-slate-50 rounded-2xl outline-none font-bold text-slate-800" value={adData.title} onChange={e => setAdData({...adData, title: e.target.value})} />
              <input placeholder={t('post.placeholder.price', 'Цена (TMT)')} type="number" className="p-4 bg-slate-50 rounded-2xl outline-none font-bold text-slate-800" value={adData.price} onChange={e => setAdData({...adData, price: e.target.value})} />
              <div className="relative">
                <select 
                  className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-slate-800 appearance-none" 
                  value={adData.location} 
                  onChange={e => setAdData({...adData, location: e.target.value})}
                >
                  <option value="">{t('post.placeholder.location', 'Выберите место...')}</option>
                  {TURKMENISTAN_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id} className={loc.parentId === null ? "font-black" : "pl-4"}>
                      {loc.parentId === null ? `📍 ${loc.name[lang] || loc.name.ru}` : `— ${loc.name[lang] || loc.name.ru}`}
                    </option>
                  ))}
                </select>
              </div>
              <input placeholder={t('post.placeholder.phone', 'Телефон')} className="p-4 bg-slate-50 rounded-2xl outline-none font-bold text-slate-800" value={adData.phone} onChange={e => setAdData({...adData, phone: e.target.value})} />
            </div>

            <textarea rows={3} placeholder={t('post.placeholder.desc', 'Описание')} className="w-full p-5 bg-slate-50 rounded-[2rem] outline-none mb-8 resize-none text-slate-800" value={adData.description} onChange={e => setAdData({...adData, description: e.target.value})} />

            {/* ДИНАМИЧЕСКИЕ ШАБЛОНЫ */}
            {activeTemplate && (
              <div className="space-y-6 pt-6 border-t border-slate-50">
                <h3 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-4">
                  {t('post.specs', 'Характеристики')}: {activeTemplate.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeTemplate.fields?.map((field: any) => {
                    const options = field.rawOptions ? field.rawOptions.split(',').map((o: string) => o.trim()) : [];
                    
                    return (
                      <div key={field.id} className="space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase ml-2">
                          {field.label[lang] || field.label.ru}
                        </label>
                        
                        {field.type === 'select' ? (
                          <select 
                            value={dynamicFields[field.id] || ''} 
                            onChange={e => updateDynamic(field.id, e.target.value)}
                            className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-slate-800 appearance-none"
                          >
                            <option value="">{t('post.select', 'Выберите...')}</option>
                            {options.map((o: string) => <option key={o} value={o}>{o}</option>)}
                          </select>
                        ) 
                        : field.type === 'radio' ? (
                          <div className="flex flex-wrap gap-2">
                            {options.map((o: string) => (
                              <button 
                                key={o} type="button" 
                                onClick={() => updateDynamic(field.id, o)}
                                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${dynamicFields[field.id] === o ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                              >
                                {o}
                              </button>
                            ))}
                          </div>
                        )
                        : field.type === 'checkbox' ? (
                          <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl cursor-pointer hover:bg-slate-100 transition-colors">
                            <input 
                              type="checkbox" 
                              checked={!!dynamicFields[field.id]} 
                              onChange={e => updateDynamic(field.id, e.target.checked)}
                              className="w-5 h-5 rounded border-slate-200 text-emerald-500 focus:ring-emerald-500" 
                            />
                            <span className="text-[10px] font-black text-slate-600 uppercase">
                              {t('post.yes', 'Да')}
                            </span>
                          </label>
                        )
                        : (field.type === 'slider' || field.type === 'number') ? (
                          <div className="space-y-2">
                            <div className="relative">
                              <input 
                                type="number" className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-slate-800" 
                                placeholder={`${field.min || 0} - ${field.max || ''}`}
                                value={dynamicFields[field.id] || ''}
                                onChange={e => updateDynamic(field.id, e.target.value)}
                              />
                              {field.unit && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-300">{field.unit}</span>}
                            </div>
                            {field.type === 'slider' && field.max && (
                              <input type="range" min={field.min || 0} max={field.max} value={dynamicFields[field.id] || field.min || 0} onChange={e => updateDynamic(field.id, e.target.value)} className="w-full accent-emerald-500" />
                            )}
                          </div>
                        )
                        : field.type === 'toggle' ? (
                          <div className="flex gap-2">
                            {['Да', 'Нет'].map(v => (
                              <button key={v} type="button" onClick={() => updateDynamic(field.id, v)} className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase transition-all ${dynamicFields[field.id] === v ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}>{v === 'Да' ? t('post.yes', 'Да') : t('post.no', 'Нет')}</button>
                            ))}
                          </div>
                        )
                        : (
                          <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-slate-800" placeholder="..." value={dynamicFields[field.id] || ''} onChange={e => updateDynamic(field.id, e.target.value)} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* 3. ФОТО И ЧЕКБОКСЫ */}
          <section className={`bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 transition-all ${!selectedCat ? 'opacity-30 pointer-events-none' : ''}`}>
            <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">3</span>
              {t('post.media', 'Медиа')}
            </h2>
            <PhotoUploader limit={10} />
            
            <div className="mt-8 space-y-4 pt-8 border-t border-slate-50">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" checked={adData.allowComments} onChange={e => setAdData({...adData, allowComments: e.target.checked})} className="w-5 h-5 rounded border-slate-200 text-emerald-500 focus:ring-emerald-500" />
                <span className="text-[10px] font-black text-slate-500 uppercase group-hover:text-slate-800 transition-colors">
                  {t('post.allow_comments', 'Разрешить комментарии')}
                </span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" checked={adData.agreed} onChange={e => setAdData({...adData, agreed: e.target.checked})} className="w-5 h-5 rounded border-slate-200 text-emerald-500 focus:ring-emerald-500" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-tight group-hover:text-slate-800 transition-colors">
                  {t('post.agree', 'Я согласен с правилами Leglek.tm')}
                </span>
              </label>
            </div>

            <button 
              disabled={!selectedCat || !adData.agreed} 
              className="w-full mt-8 py-6 bg-slate-900 text-white rounded-[30px] font-black uppercase tracking-[0.2em] text-[11px] hover:bg-emerald-600 disabled:bg-slate-100 disabled:text-slate-300 transition-all shadow-xl active:scale-95"
            >
              {t('post.publish', 'Опубликовать объявление')}
            </button>
          </section>

        </main>
      </div>
    </div>
  );
}