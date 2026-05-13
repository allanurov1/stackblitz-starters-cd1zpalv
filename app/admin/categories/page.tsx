'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { allCategories as initialData } from '@/lib/data/categories';
import { ALL_TEMPLATES } from '@/lib/data/app-templates';

export default function CategoriesAdminPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // 1. Инициализация данных (Сначала API, потом LocalStorage, потом статика)
  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await fetch('/api/categories'); // Предполагаем наличие этого API
        if (res.ok) {
          const data = await res.json();
          setCategories(data.length > 0 ? data : initialData);
        } else {
          const saved = localStorage.getItem('leglek_categories');
          setCategories(saved ? JSON.parse(saved) : initialData);
        }
      } catch (error) {
        setCategories(initialData);
      }
    }
    loadCategories();
  }, []);

  // 2. Сохранение изменений (Локально + API)
  const saveCategories = async (newData: any[]) => {
    setCategories(newData);
    localStorage.setItem('leglek_categories', JSON.stringify(newData));
    
    setIsSaving(true);
    try {
      await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newData),
      });
    } catch (e) {
      console.error("Ошибка сохранения на сервер");
    } finally {
      setIsSaving(false);
    }
  };

  // 3. Добавление
  const addCategory = (parentId: string | null = null) => {
    const name = prompt('Введите название категории (на русском):');
    if (!name) return;

    const newCat = {
      id: `cat_${Date.now()}`,
      name: name,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      icon: '📁',
      children: []
    };

    if (!parentId) {
      saveCategories([...categories, newCat]);
    } else {
      const updateChildren = (list: any[]): any[] => {
        return list.map(cat => {
          if (cat.id === parentId) {
            return { ...cat, children: [...(cat.children || []), newCat] };
          }
          if (cat.children) return { ...cat, children: updateChildren(cat.children) };
          return cat;
        });
      };
      saveCategories(updateChildren(categories));
    }
  };

  // 4. Удаление
  const deleteCategory = (id: string) => {
    if (!confirm('Вы уверены? Это удалит категорию и все её подкатегории.')) return;
    const filterNodes = (list: any[]): any[] => {
      return list
        .filter(cat => cat.id !== id)
        .map(cat => ({
          ...cat,
          children: cat.children ? filterNodes(cat.children) : []
        }));
    };
    saveCategories(filterNodes(categories));
  };

  // 5. Изменение
  const editCategory = (id: string, currentName: string) => {
    const newName = prompt('Измените название:', currentName);
    if (!newName) return;
    const updateName = (list: any[]): any[] => {
      return list.map(cat => {
        if (cat.id === id) return { ...cat, name: newName };
        if (cat.children) return { ...cat, children: updateName(cat.children) };
        return cat;
      });
    };
    saveCategories(updateName(categories));
  };

  // Рекурсивный компонент строки
  const CategoryRow = ({ node, level = 0 }: { node: any, level?: number }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasChildren = node.children && node.children.length > 0;
    const linkedTemplate = ALL_TEMPLATES.find(tpl => tpl.categoryIds.includes(node.id));

    return (
      <div className="w-full">
        <div className={`group flex items-center justify-between px-6 py-3 transition-all duration-200
          ${level === 0 ? 'bg-white border-b border-slate-100 hover:bg-slate-50' : 'bg-transparent border-l border-slate-100 ml-10'}`}>
          
          <div className="flex items-center gap-3">
            {hasChildren ? (
              <button onClick={() => setIsOpen(!isOpen)} className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-slate-200 text-slate-400">
                {isOpen ? '▼' : '▶'}
              </button>
            ) : <div className="w-6" />}
            <span className="text-xl opacity-80">{node.icon}</span>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className={`font-medium ${level === 0 ? 'text-slate-800 text-lg' : 'text-slate-500 text-base'}`}>
                  {node.name}
                </span>
                {linkedTemplate && (
                  <span className="bg-emerald-100 text-emerald-600 text-[8px] px-2 py-0.5 rounded-full font-black">
                    {linkedTemplate.name}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-slate-300 font-mono tracking-widest">ID: {node.id}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => addCategory(node.id)} className="text-emerald-500 hover:text-emerald-700 text-sm font-bold">+</button>
            <button onClick={() => editCategory(node.id, node.name)} className="text-blue-500 hover:text-blue-700 text-[10px] font-black uppercase">edit</button>
            <button onClick={() => deleteCategory(node.id)} className="text-rose-400 hover:text-rose-600 text-[10px] font-black uppercase">del</button>
          </div>
        </div>
        {isOpen && hasChildren && (
          <div className="animate-in slide-in-from-top-1 duration-300">
            {node.children.map((child: any) => <CategoryRow key={child.id} node={child} level={level + 1} />)}
          </div>
        )}
      </div>
    );
  };

  const filteredCategories = useMemo(() => {
    const filterNodes = (nodes: any[]): any[] => {
      return nodes.map(node => ({ ...node })).filter(node => {
        const match = node.name.toLowerCase().includes(searchTerm.toLowerCase()) || node.id.toLowerCase().includes(searchTerm.toLowerCase());
        if (node.children) {
          node.children = filterNodes(node.children);
          return match || node.children.length > 0;
        }
        return match;
      });
    };
    return filterNodes(categories);
  }, [searchTerm, categories]);

  return (
    <div className="min-h-screen bg-[#fafafa] p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-12">
           <div>
             <h1 className="text-2xl font-black italic">Leglek<span className="text-emerald-500">.tm</span></h1>
             <p className="text-[9px] tracking-widest font-bold text-slate-400 uppercase">2.3 Конструктор категорий</p>
           </div>
           <button onClick={() => addCategory()} className="px-6 py-2 bg-slate-900 text-white text-[10px] font-black uppercase rounded-full shadow-lg hover:bg-emerald-600 transition-all">
             {isSaving ? 'СОХРАНЕНИЕ...' : 'Добавить мастер-корень +'}
           </button>
        </header>
        
        <input 
          type="text" placeholder="Поиск по названию или ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 mb-10 outline-none shadow-sm text-lg font-light focus:border-emerald-500"
        />

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
          {filteredCategories.map(cat => <CategoryRow key={cat.id} node={cat} />)}
        </div>
      </div>
    </div>
  );
}