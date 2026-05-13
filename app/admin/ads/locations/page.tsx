'use client';
import React, { useState, useEffect } from 'react';
import { TURKMENISTAN_LOCATIONS as defaultData } from '@/lib/data/locations';

export default function LocationsPage() {
  const [locations, setLocations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedParent, setSelectedParent] = useState<string | null>(null);
  const [editItem, setEditItem] = useState<{id: string, name: string} | null>(null);
  const [newName, setNewName] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // 1. ЗАГРУЗКА И СИНХРОНИЗАЦИЯ
  useEffect(() => {
    async function initData() {
      try {
        const response = await fetch('/api/locations');
        const data = await response.json();
        
        // Если API вернул данные (массив), используем их
        if (data && Array.isArray(data) && data.length > 0) {
          setLocations(data);
        } else {
          // Если в API пусто, загружаем дефолтные и сохраняем их в файл через API
          setLocations(defaultData);
          await fetch('/api/locations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(defaultData),
          });
        }
      } catch (error) {
        console.error("Ошибка при загрузке локаций:", error);
        setLocations(defaultData);
      } finally {
        setIsLoading(false);
      }
    }
    initData();
  }, []);

  const getName = (name: any) => {
    if (!name) return '';
    return typeof name === 'string' ? name : (name.ru || name.tm || '');
  };

  // 2. СОХРАНЕНИЕ (Добавление и Редактирование)
  const handleSave = async () => {
    if (!newName.trim()) return;

    let updated;
    if (editItem) {
      updated = locations.map(loc => 
        loc.id === editItem.id ? { ...loc, name: newName } : loc
      );
    } else {
      // Генерируем читаемый ID для системы переводов (напр. loc_mary_123)
      const slug = newName.toLowerCase()
        .replace(/[^a-z0-9]/g, '_')
        .slice(0, 10);
      const newId = `loc_${slug}_${Date.now().toString().slice(-4)}`;
      
      const newLoc = {
        id: newId,
        name: newName,
        parentId: selectedParent,
        type: selectedParent ? 'district' : 'state'
      };
      updated = [...locations, newLoc];
    }

    const res = await fetch('/api/locations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });

    if (res.ok) {
      setLocations(updated);
      setIsModalOpen(false);
    }
  };

  // 3. УДАЛЕНИЕ
  const handleDelete = async (id: string) => {
    if (!confirm('Вы уверены, что хотите удалить эту локацию и все её подкатегории?')) return;

    const updated = locations.filter(loc => loc.id !== id && loc.parentId !== id);

    const res = await fetch('/api/locations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });

    if (res.ok) setLocations(updated);
  };

  if (isLoading) return <div className="p-20 text-center font-black text-slate-300 animate-pulse">СИНХРОНИЗАЦИЯ...</div>;

  const mainRegions = locations.filter(loc => loc.parentId === null);

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      {/* МОДАЛКА */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4">
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 shadow-2xl border border-white/20">
            <h2 className="text-2xl font-black mb-6 text-slate-800">
              {editItem ? 'Редактировать название' : 'Добавить локацию'}
            </h2>
            <input 
              type="text" 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-all" 
              placeholder="Введите название на русском..." 
              autoFocus
            />
            <div className="flex gap-3 mt-8">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 font-bold text-slate-400 hover:bg-slate-50 rounded-2xl transition-colors">Отмена</button>
              <button onClick={handleSave} className="flex-1 py-4 rounded-2xl font-black bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-600 transition-all">СОХРАНИТЬ</button>
            </div>
          </div>
        </div>
      )}

      {/* ШАПКА */}
      <div className="flex justify-between items-center bg-white p-8 rounded-[35px] border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Локации Туркменистана</h1>
          <p className="text-slate-400 font-medium">Раздел 2.5 — Управление структурой</p>
        </div>
        <button 
          onClick={() => { setEditItem(null); setSelectedParent(null); setNewName(''); setIsModalOpen(true); }}
          className="bg-[#00df82] text-white px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-500 active:scale-95"
        >
          + Добавить велаят
        </button>
      </div>

      {/* ПОИСК */}
      <div className="relative group">
        <input 
          type="text" 
          placeholder="Быстрый поиск по всем локациям..." 
          className="w-full p-6 pl-16 rounded-[28px] border-none bg-white shadow-sm outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium transition-all"
          onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
        />
        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xl grayscale group-focus-within:grayscale-0 transition-all">🔎</span>
      </div>

      {/* СПИСОК ВЕЛАЯТОВ */}
      <div className="space-y-8">
        {mainRegions.map((region) => {
          const subs = locations.filter(loc => loc.parentId === region.id);
          const filteredSubs = subs.filter(s => 
            getName(s.name).toLowerCase().includes(searchTerm) || s.id.toLowerCase().includes(searchTerm)
          );

          if (searchTerm && !getName(region.name).toLowerCase().includes(searchTerm) && filteredSubs.length === 0) return null;

          return (
            <div key={region.id} className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 px-8 flex justify-between items-center bg-slate-50/50 border-b border-slate-100">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-xl border border-slate-100">🏛️</div>
                  <div>
                    <div className="flex items-center gap-3">
                       <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">{getName(region.name)}</h3>
                       <button onClick={() => handleDelete(region.id)} className="text-slate-300 hover:text-red-500 transition-colors p-1" title="Удалить велаят">🗑️</button>
                    </div>
                    <button 
                       onClick={() => { setEditItem({id: region.id, name: getName(region.name)}); setNewName(getName(region.name)); setIsModalOpen(true); }}
                       className="text-[10px] font-black text-blue-500 uppercase tracking-widest hover:underline opacity-60 hover:opacity-100"
                    >
                      Изменить название
                    </button>
                  </div>
                </div>
                <button 
                  onClick={() => { setSelectedParent(region.id); setEditItem(null); setNewName(''); setIsModalOpen(true); }}
                  className="bg-white hover:bg-emerald-500 hover:text-white text-emerald-600 px-6 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all border border-emerald-100 shadow-sm"
                >
                  + Добавить этрап
                </button>
              </div>

              <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredSubs.map(sub => (
                  <div key={sub.id} className="group p-6 rounded-[28px] bg-slate-50/30 border border-slate-100 flex justify-between items-center hover:bg-white hover:border-emerald-200 hover:shadow-md transition-all">
                    <div>
                      <p className="font-bold text-slate-700">{getName(sub.name)}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{sub.id}</p>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                      <button onClick={() => { setEditItem({id: sub.id, name: getName(sub.name)}); setNewName(getName(sub.name)); setIsModalOpen(true); }} className="p-2 hover:bg-blue-50 text-blue-500 rounded-lg" title="Редактировать">✏️</button>
                      <button onClick={() => handleDelete(sub.id)} className="p-2 hover:bg-red-50 text-red-400 rounded-lg" title="Удалить">🗑️</button>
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