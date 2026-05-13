'use client';
import React from 'react';

/**
 * COMPONENT: TemplateCard
 * Описание: Карточка шаблона на главном дашборде.
 * Особенности: Динамический размер заголовка, индикаторы кол-ва полей,
 * эффект при наведении для leglek.tm.
 */

interface Props {
  tpl: any;
  onSelect: (tpl: any) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  isSelected: boolean;
}

export const TemplateCard = ({ tpl, onSelect, onDelete, isSelected }: Props) => {
  // Определяем размер шрифта в зависимости от длины названия
  const getFontSize = (text: string) => {
    if (text.length > 25) return 'text-[15px]';
    if (text.length > 18) return 'text-lg';
    return 'text-2xl';
  };

  return (
    <div 
      onClick={() => onSelect(tpl)}
      className={`
        bg-white border-2 rounded-[3.5rem] p-9 transition-all cursor-pointer relative group overflow-hidden flex flex-col min-h-[320px]
        ${isSelected 
          ? 'border-emerald-500 shadow-2xl shadow-emerald-100 ring-8 ring-emerald-50 scale-[1.02]' 
          : 'border-white hover:border-slate-200 shadow-xl hover:shadow-2xl hover:-translate-y-1'}
      `}
    >
      {/* Кнопка удаления (видна при наведении) */}
      <button 
        onClick={(e) => onDelete(tpl.id, e)}
        className="absolute top-8 right-8 z-20 w-10 h-10 flex items-center justify-center bg-rose-50 text-rose-500 rounded-2xl opacity-0 group-hover:opacity-100 hover:bg-rose-500 hover:text-white transition-all transform hover:rotate-90 shadow-sm border border-rose-100"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
          <path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"></path>
        </svg>
      </button>

      {/* Контент карточки */}
      <div className="relative z-10 flex flex-col h-full text-left">
        <div className="flex justify-between items-start mb-8">
          <div className="w-14 h-14 bg-slate-50 rounded-[1.5rem] flex items-center justify-center border border-slate-100 group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-inner">
            <span className="text-[10px] font-black italic uppercase tracking-tighter">Tpl</span>
          </div>
          
          <div className="text-right space-y-1">
            <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full border border-emerald-100 inline-block">
               <span className="text-[10px] font-black uppercase tracking-widest">{tpl.fields.length} полей</span>
            </div>
            <div className="block">
               <span className="text-[9px] font-bold text-slate-300 uppercase tracking-tighter">{tpl.categoryIds.length} кат. привязано</span>
            </div>
          </div>
        </div>
        
        {/* Заголовок с авто-размером */}
        <h3 className={`font-black italic uppercase tracking-tighter text-slate-800 leading-[1.1] mb-6 group-hover:text-emerald-600 transition-colors ${getFontSize(tpl.name)}`}>
          {tpl.name}
        </h3>
    
        {/* Превью привязанных категорий */}
        <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-50">
          {tpl.categoryIds.length > 0 ? (
            <>
              {tpl.categoryIds.slice(0, 2).map((id: string) => (
                <span key={id} className="text-[8px] bg-slate-50 text-slate-400 px-3 py-1.5 rounded-xl font-black uppercase border border-slate-100 tracking-tight">
                  {id.split('_').pop()}
                </span>
              ))}
              {tpl.categoryIds.length > 2 && (
                <span className="text-[8px] text-emerald-500 font-black uppercase self-center ml-1">
                  + {tpl.categoryIds.length - 2} ещё
                </span>
              )}
            </>
          ) : (
            <span className="text-[8px] text-slate-300 italic uppercase font-bold tracking-[0.2em]">Без привязки к категориям</span>
          )}
        </div>
      </div>

      {/* Декоративный фон при наведении */}
      <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-slate-50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 blur-3xl"></div>
    </div>
  );
};