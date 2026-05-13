'use client';
import React from 'react';

interface StepModalProps {
  stepId: string;
  onClose: () => void;
}

export default function StepModal({ stepId, onClose }: StepModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 duration-500">
        
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-black uppercase italic text-xl text-slate-900">
            {stepId === 'category' ? 'Выбор категории' : stepId}
          </h3>
          <button 
            onClick={onClose} 
            className="w-10  h-10 rounded-full bg-slate-50 flex items-center justify-center font-bold hover:bg-slate-100 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-10 min-h-[300px] flex flex-col items-center justify-center text-center">
          <div className="text-4xl mb-4">⚙️</div>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] leading-relaxed">
            Этот раздел сейчас <br /> находится в разработке...
          </p>
          <span className="mt-4 text-[9px] text-slate-300 font-bold uppercase italic">
            Leglek.tm — Скоро открытие
          </span>
        </div>

        <div className="p-6 bg-slate-50">
          <button 
            onClick={onClose}
            className="w-full py-5 bg-slate-900 text-white rounded-[25px] font-black uppercase tracking-widest text-xs hover:bg-emerald-500 transition-colors"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}