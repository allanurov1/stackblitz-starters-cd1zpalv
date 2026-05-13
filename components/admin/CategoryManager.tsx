'use client';
import { useState, useEffect } from 'react';

export default function CategoryManager() {
  const [localCats, setLocalCats] = useState<any[]>([]);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  // Загружаем категории из нашего нового API
  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.categories) setLocalCats(data.categories);
        setLoading(false);
      });
  }, []);

  const saveToDb = async (updatedCats: any[]) => {
    await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ categories: updatedCats }),
    });
  };

  const handleAdd = (parentId: string | null = null) => {
    const name = prompt(parentId ? 'Имя подкатегории:' : 'Имя раздела:');
    if (!name) return;

    const newCat = {
      id: `cat_${Date.now()}`,
      name: name,
      parentId: parentId,
      icon: parentId ? '📄' : '📁'
    };

    const updated = [...localCats, newCat];
    setLocalCats(updated);
    saveToDb(updated);
    if (parentId) setExpanded(prev => ({ ...prev, [parentId]: true }));
  };

  const handleDelete = (id: string) => {
    if (!confirm('Удалить эту категорию и все вложения?')) return;
    const updated = localCats.filter(c => c.id !== id && c.parentId !== id);
    setLocalCats(updated);
    saveToDb(updated);
  };

  const renderTree = (parentId: string | null = null, level = 0) => {
    const children = localCats.filter(cat => cat.parentId === parentId);
    return (
      <div className={`flex flex-col ${level > 0 ? 'ml-6 border-l-2 border-emerald-100 pl-4' : ''}`}>
        {children.map(category => (
          <div key={category.id} className="py-2">
            <div className="group flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 hover:border-emerald-300 transition-all shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-xl">{category.parentId ? '📄' : '📁'}</span>
                <span className="font-bold text-slate-700">{category.name}</span>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {!category.parentId && (
                  <button onClick={() => handleAdd(category.id)} className="text-[10px] font-black uppercase bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg">+ Подраздел</button>
                )}
                <button onClick={() => handleDelete(category.id)} className="text-[10px] font-black uppercase bg-red-50 text-red-600 px-3 py-1 rounded-lg">Удалить</button>
              </div>
            </div>
            {renderTree(category.id, level + 1)}
          </div>
        ))}
      </div>
    );
  };

  if (loading) return <div className="p-10 text-center animate-pulse text-slate-400 font-bold uppercase tracking-widest">Загрузка структуры...</div>;

  return (
    <div className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-50">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-black uppercase italic tracking-tighter text-slate-800">Управление категориями</h2>
        <button onClick={() => handleAdd(null)} className="bg-emerald-500 text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-900 transition-all">
          + Создать корень
        </button>
      </div>
      {renderTree(null)}
    </div>
  );
}