'use client';

import React, { useState, useEffect } from 'react';

export default function CategoryTranslationsPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [translations, setTranslations] = useState<any>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // 1. По-прежнему берем категории из localStorage
    const savedCats = localStorage.getItem('leglek_categories');
    if (savedCats) setCategories(JSON.parse(savedCats));

    // 2. ЗАГРУЗКА ИЗ ФАЙЛА: Берем переводы из API
    fetch('/api/translations/categories')
      .then(res => res.json())
      .then(data => {
        setTranslations(data);
        // Синхронизируем с localStorage для работы фронтенда
        localStorage.setItem('category_translations_tm', JSON.stringify(data));
      })
      .catch(err => console.error("Ошибка загрузки переводов:", err));
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      // СОХРАНЕНИЕ В ФАЙЛ: Отправляем данные на сервер
      const response = await fetch('/api/translations/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(translations),
      });

      if (response.ok) {
        // Дублируем в localStorage для мгновенного обновления фронтенда
        localStorage.setItem('category_translations_tm', JSON.stringify(translations));
        alert('Переводы успешно сохранены в файл и систему!');
      } else {
        alert('Ошибка при сохранении в файл.');
      }
    } catch (error) {
      console.error("Ошибка сохранения:", error);
      alert('Произошла ошибка соединения с сервером.');
    } finally {
      setIsSaving(false);
    }
  };

  const flatten = (nodes: any[], acc: any[] = []) => {
    nodes.forEach(n => {
      acc.push(n);
      if (n.children) flatten(n.children, acc);
    });
    return acc;
  };

  const list = flatten(categories);

  return (
    <div className="p-10 bg-[#fafafa] min-h-screen font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-slate-800">6.2.1 Локализация</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Синхронизировано с разделом 2.3</p>
          </div>
          <button onClick={handleSave} className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-emerald-600 transition-all">
            {isSaving ? 'Сохранение...' : 'Сохранить изменения'}
          </button>
        </header>

        {list.length === 0 ? (
          <div className="bg-white p-20 text-center rounded-3xl border border-dashed border-slate-200 text-slate-400">
            Категории не найдены. Добавьте их в разделе 2.3
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Категория (RU)</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase text-emerald-500">Перевод (TM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {list.map(cat => (
                  <tr key={cat.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-4 flex items-center gap-3">
                      <span className="text-xl">{cat.icon}</span>
                      <span className="font-bold text-slate-700">{cat.name}</span>
                    </td>
                    <td className="px-8 py-4">
                      <input 
                        type="text" 
                        value={translations[cat.id] || ''}
                        onChange={(e) => setTranslations({...translations, [cat.id]: e.target.value})}
                        placeholder="Введите перевод..."
                        className="w-full bg-slate-50 border border-slate-100 focus:border-emerald-500 rounded-xl px-4 py-2 text-sm outline-none transition-all"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}