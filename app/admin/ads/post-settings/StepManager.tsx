'use client';
import React from 'react';
import { usePostSettings, PostStep } from './PostSettingsContext';

// --- ВСПОМОГАТЕЛЬНЫЙ КОМПОНЕНТ КАРТОЧКИ ШАГА ---
const StepCard = ({ 
  step, 
  index, 
  isFirst, 
  isLast, 
  onMove, 
  onToggle 
}: { 
  step: PostStep, 
  index: number, 
  isFirst: boolean, 
  isLast: boolean, 
  onMove: (dir: 'up' | 'down') => void,
  onToggle: () => void
}) => (
  <div className={`
    relative group flex items-center justify-between p-5 rounded-[2rem] border transition-all duration-300
    ${step.enabled 
      ? 'bg-slate-800 border-slate-700 hover:border-emerald-500/50 shadow-lg' 
      : 'bg-slate-900/50 border-slate-800 opacity-40'}
  `}>
    <div className="flex items-center gap-5">
      {/* Иконка и Индекс */}
      <div className="relative">
        <div className="w-12 h-12 bg-slate-700 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
          {step.icon}
        </div>
        <div className="absolute -top-2 -left-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center text-[10px] font-black text-white italic border-2 border-slate-900">
          {index + 1}
        </div>
      </div>

      {/* Текст */}
      <div className="flex flex-col">
        <span className="text-white text-xs font-black uppercase tracking-widest">{step.label}</span>
        <span className="text-slate-500 text-[9px] uppercase font-bold mt-1 tracking-tight">{step.description}</span>
      </div>
    </div>

    {/* Управление */}
    <div className="flex items-center gap-3">
      {/* Переключатель видимости */}
      <button 
        onClick={onToggle}
        className={`px-3 py-1.5 rounded-xl text-[8px] font-black uppercase transition-all ${step.enabled ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-slate-700 text-slate-400 border border-slate-600'}`}
      >
        {step.enabled ? 'Active' : 'Hidden'}
      </button>

      {/* Кнопки навигации */}
      <div className="flex flex-col gap-1">
        <button 
          onClick={() => onMove('up')}
          disabled={isFirst}
          className="p-1.5 bg-slate-700 text-white rounded-lg hover:bg-emerald-500 disabled:opacity-10 transition-colors"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
        </button>
        <button 
          onClick={() => onMove('down')}
          disabled={isLast}
          className="p-1.5 bg-slate-700 text-white rounded-lg hover:bg-emerald-500 disabled:opacity-10 transition-colors"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </button>
      </div>
    </div>
  </div>
);

// --- ОСНОВНОЙ КОМПОНЕНТ ---
export const StepManager = () => {
  const { steps, setSteps } = usePostSettings();

  // Логика перемещения (глубокое копирование для чистоты кода)
  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newSteps = [...steps];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newSteps[index], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[index]];
    setSteps(newSteps);
  };

  // Логика включения/выключения
  const handleToggle = (index: number) => {
    const newSteps = [...steps];
    newSteps[index].enabled = !newSteps[index].enabled;
    setSteps(newSteps);
  };

  return (
    <div className="flex flex-col gap-4">
      {steps.map((step, idx) => (
        <StepCard 
          key={step.id}
          step={step}
          index={idx}
          isFirst={idx === 0}
          isLast={idx === steps.length - 1}
          onMove={(dir) => handleMove(idx, dir)}
          onToggle={() => handleToggle(idx)}
        />
      ))}
      
      {/* Подсказка для админа */}
      <div className="mt-4 p-4 border border-dashed border-slate-200 rounded-3xl flex items-center justify-center">
        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em]">
          ⚠️ Порядок шагов напрямую влияет на конверсию в Ашхабаде
        </p>
      </div>
    </div>
  );
};