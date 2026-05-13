'use client';
import { useState } from 'react';
import { TURKMENISTAN_LOCATIONS, Location } from '@/lib/data/locations';

export default function LocationViewer() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const renderLocationTree = (parentId: string | null = null, level = 0) => {
    const children = TURKMENISTAN_LOCATIONS.filter(loc => loc.parentId === parentId);
    if (children.length === 0) return null;

    return (
      <div className={`flex flex-col ${level > 0 ? 'ml-6 border-l-2 border-emerald-100 pl-4' : ''}`}>
        {children.map(loc => {
          const isExpanded = expanded[loc.id];
          const hasChildren = TURKMENISTAN_LOCATIONS.some(l => l.parentId === loc.id);

          return (
            <div key={loc.id} className="mb-1">
              <div 
                className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${
                  hasChildren ? 'cursor-pointer hover:bg-emerald-50' : 'opacity-80'
                }`}
                onClick={() => hasChildren && toggleExpand(loc.id)}
              >
                {/* Индикатор вложенности */}
                <div className="w-4 h-4 flex items-center justify-center text-[10px] text-emerald-500 font-bold">
                  {hasChildren ? (isExpanded ? '▼' : '▶') : '•'}
                </div>

                {/* Иконка типа объекта */}
                <span className="text-lg">
  {loc.type === 'state_city' ? '🏛️' : 
   loc.type === 'region' ? '🗺️' : 
   loc.type === 'district' ? '🏘️' : 
   '📍'}
</span>

                {/* Название на двух языках */}
                <div className="flex flex-col">
                  <span className={`text-sm ${level === 0 ? 'font-bold text-slate-800' : 'text-slate-600'}`}>
                    {loc.name.ru}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                    {loc.name.tm}
                  </span>
                </div>
              </div>

              {/* Рендер под-локаций */}
              <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                {renderLocationTree(loc.id, level + 1)}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm mt-8">
      <div className="mb-10">
        <h2 className="text-2xl font-light text-slate-800 tracking-[0.2em] uppercase italic">География</h2>
        <p className="text-[9px] text-emerald-600 font-bold uppercase tracking-widest mt-2">
          Статичный реестр велаятов и городов
        </p>
        <div className="h-0.5 w-12 bg-emerald-400 mt-4 rounded-full" />
      </div>

      <div className="bg-slate-50/30 rounded-[30px] p-4">
        {renderLocationTree(null)}
      </div>
    </div>
  );
}