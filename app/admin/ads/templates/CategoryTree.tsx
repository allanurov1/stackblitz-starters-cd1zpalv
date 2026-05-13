'use client';
import React, { useMemo } from 'react';

interface Props {
  allCategories: any[];
  selectedIds: string[];
  expandedCats: string[];
  onToggleExpand: (id: string) => void;
  onSelect: (id: string, includeChildren?: boolean) => void;
  templates: any[];
  currentTplId: string;
}

export const CategoryTree = ({ 
  allCategories, 
  selectedIds, 
  expandedCats, 
  onToggleExpand, 
  onSelect, 
  templates, 
  currentTplId 
}: Props) => {

  // ОПТИМИЗАЦИЯ: Используем useMemo, чтобы список не дергался при каждом рендере
  const selectedNames = useMemo(() => {
    const names: string[] = [];
    // Используем Set для ID, чтобы не обрабатывать дубликаты, если они есть в массиве selectedIds
    const uniqueSelectedIds = new Set(selectedIds);

    const traverse = (nodes: any[]) => {
      nodes.forEach(node => {
        if (uniqueSelectedIds.has(node.id)) {
          const nameStr = typeof node.name === 'object' ? node.name.ru : node.name;
          // Добавляем проверку, чтобы не дублировать одинаковые имена в визуальном списке
          if (!names.includes(nameStr)) {
            names.push(nameStr);
          }
        }
        if (node.children && node.children.length > 0) {
          traverse(node.children);
        }
      });
    };

    traverse(allCategories);
    return names;
  }, [allCategories, selectedIds]);

  const getCategoryOwner = (catId: string) => {
    return templates.find(t => t.id !== currentTplId && t.categoryIds.includes(catId));
  };

  const renderNode = (node: any, depth = 0) => {
    const isExpanded = expandedCats.includes(node.id);
    const isSelected = selectedIds.includes(node.id);
    const hasChildren = node.children && node.children.length > 0;
    const owner = getCategoryOwner(node.id);

    return (
      <div key={`${node.id}-${depth}`} className="w-full flex flex-col text-left">
        <div 
          className={`
            flex items-center justify-between px-3 py-2 rounded-xl mb-1 transition-all group cursor-pointer
            ${depth > 0 ? 'border-l border-slate-200 ml-3' : ''}
            ${isSelected ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'hover:bg-slate-50 text-slate-700'}
            ${owner ? 'opacity-30 grayscale cursor-not-allowed bg-slate-100' : ''}
          `}
          onClick={() => !owner && onSelect(node.id)}
        >
          <div className="flex items-center gap-2 overflow-hidden w-full">
            {hasChildren ? (
              <button 
                onClick={(e) => { e.stopPropagation(); onToggleExpand(node.id); }} 
                className={`w-5 h-5 flex items-center justify-center rounded text-[10px] font-black transition-colors shrink-0
                  ${isSelected ? 'bg-emerald-400 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}
              >
                {isExpanded ? '−' : '+'}
              </button>
            ) : <div className="w-5 shrink-0" />}

            {!owner && hasChildren && (
              <button 
                onClick={(e) => { e.stopPropagation(); onSelect(node.id, true); }}
                className={`px-1.5 py-0.5 rounded text-[7px] font-black uppercase tracking-tighter shadow-sm shrink-0
                  ${isSelected ? 'bg-white text-emerald-600' : 'bg-slate-800 text-white hover:bg-emerald-500'}`}
              >
                ALL
              </button>
            )}

            <span className={`text-[11px] font-bold uppercase truncate tracking-tight flex-1 py-1
                ${isSelected ? 'text-white' : 'text-slate-600'}`}>
              {typeof node.name === 'object' ? node.name.ru : node.name}
            </span>
          </div>

          {owner && (
            <span className="text-[6px] font-black bg-rose-500 text-white px-1.5 py-0.5 rounded uppercase shrink-0 ml-2">
              {owner.name}
            </span>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="flex flex-col border-l border-slate-100 ml-2.5">
            {node.children.map((child: any) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white z-10 shrink-0">
        <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">
          Структура Категорий
        </h4>
        <div className="text-[9px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
          {selectedIds.length} выбрано
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 bg-white">
        <div className="pb-10">
          {allCategories.map(cat => renderNode(cat))}
        </div>
      </div>

      {selectedNames.length > 0 && (
        <div className="bg-slate-900 p-5 shadow-[0_-15px_30px_rgba(0,0,0,0.15)] border-t border-slate-800 shrink-0 z-20 relative">
          <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-3 flex justify-between items-center">
            <span>Привязано к шаблону:</span>
            <span className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">{selectedNames.length} поз.</span>
          </p>
          <div className="flex flex-wrap gap-1.5 max-h-[110px] overflow-y-auto custom-scrollbar-mini pr-2">
            {selectedNames.map((name, idx) => (
              <span key={`tag-${idx}`} className="bg-emerald-500/10 text-emerald-400 text-[9px] px-2.5 py-1.5 rounded-lg border border-emerald-500/20 font-bold leading-none shrink-0">
                {name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};