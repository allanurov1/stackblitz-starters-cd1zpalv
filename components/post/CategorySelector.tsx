'use client';

import React, { useState, useMemo } from 'react';
import { allCategories, Category } from '@/lib/data/categories';
// Импортируем хук перевода
import { useTranslation } from '@/hooks/useTranslation';

interface Props {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export default function CategorySelector({ selectedId, onSelect }: Props) {
  const { t } = useTranslation(); // Инициализируем функцию t
  const [selectionPath, setSelectionPath] = useState<Category[]>([]);

  const currentLevels = useMemo(() => {
    if (selectionPath.length === 0) return allCategories || [];
    const lastSelected = selectionPath[selectionPath.length - 1];
    return lastSelected.children || [];
  }, [selectionPath]);

  const handleSelect = (cat: Category) => {
    if (cat.children && cat.children.length > 0) {
      setSelectionPath(prev => [...prev, cat]);
    } else {
      if (selectedId !== cat.id) {
        onSelect(cat.id);
      }
    }
  };

  const goBack = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectionPath(prev => prev.slice(0, -1));
    onSelect(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
          {selectionPath.length === 0 
            ? t('ui.select_category', 'Выберите категорию') 
            : selectionPath.map(c => t(c.id, c.name, 'cat')).join(' / ')}
        </h2>
        {selectionPath.length > 0 && (
          <button 
            type="button"
            onClick={goBack} 
            className="text-[10px] font-bold text-emerald-500 uppercase border-b border-emerald-500"
          >
            ← {t('ui.back', 'Назад')}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 animate-in fade-in duration-300">
        {currentLevels.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleSelect(cat)}
            className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${
              selectedId === cat.id 
                ? 'border-emerald-500 bg-emerald-50 shadow-inner' 
                : 'border-slate-50 bg-white hover:border-slate-200'
            }`}
          >
            <div className="flex items-center gap-4">
              {cat.icon && <span className="text-2xl">{cat.icon}</span>}
              <span className={`text-[12px] font-bold uppercase ${
                selectedId === cat.id ? 'text-emerald-700' : 'text-slate-700'
              }`}>
                {/* ВАЖНО: используем тип 'cat' для поиска в локальных переводах */}
                {t(cat.id, cat.name, 'cat')}
              </span>
            </div>
            {cat.children && cat.children.length > 0 && (
              <span className="text-slate-300">›</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}