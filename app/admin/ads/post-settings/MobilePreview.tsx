'use client';
import React, { useState } from 'react';
import { usePostSettings } from './PostSettingsContext';

const PreviewStep = ({ icon, label, isActive, isLast, color }: { icon: string, label: string, isActive: boolean, isLast: boolean, color: string }) => (
  <div className="flex items-center gap-4 relative">
    {!isLast && (
      <div className={`absolute left-5 top-10 w-0.5 h-8 transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-20'}`} style={{ backgroundColor: color }} />
    )}
    
    <div 
      className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg z-10 transition-all duration-500 ${isActive ? 'bg-white shadow-xl scale-110 border-2' : 'bg-slate-50 opacity-40'}`}
      style={{ borderColor: isActive ? color : 'transparent' }}
    >
      {icon}
    </div>

    <div className="flex flex-col">
      <span className={`text-[10px] font-black uppercase tracking-widest transition-colors duration-500 ${isActive ? 'text-slate-800' : 'text-slate-300'}`}>
        {label}
      </span>
      {isActive && (
        <span className="text-[7px] font-black uppercase italic animate-pulse" style={{ color }}>Оформление...</span>
      )}
    </div>
  </div>
);

export const MobilePreview = () => {
  const { steps, config } = usePostSettings();
  const activeSteps = steps.filter(s => s.enabled);
  
  // Состояние текущего шага внутри симулятора
  const [currentStepIdx, setCurrentStepIdx] = useState(0);

  const handleNextStep = () => {
    if (currentStepIdx < activeSteps.length - 1) {
      setCurrentStepIdx(prev => prev + 1);
    } else {
      // Имитация успешной публикации
      alert("✨ Объявление Leglek сформировано!");
      setCurrentStepIdx(0);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 flex items-center gap-2">
         <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: config.themeColor }} />
         <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Leglek Simulator</span>
      </div>

      <div className="w-[300px] h-[600px] bg-slate-900 rounded-[3.5rem] p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[8px] border-slate-800 relative scale-95 origin-top">
        
        <div className="w-full h-full bg-slate-50 rounded-[2.8rem] overflow-hidden flex flex-col relative border border-white/10">
          
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-3xl z-50 flex items-center justify-center gap-2">
             <div className="w-8 h-1 bg-slate-800 rounded-full" />
             <div className="w-2 h-2 bg-slate-800 rounded-full" />
          </div>

          {/* App Header */}
          <div className="pt-10 pb-4 px-6 bg-white shadow-sm z-10">
             <div className="flex justify-between items-center mb-4 opacity-30">
                <span className="text-[9px] font-black">9:41</span>
                <div className="flex gap-1.5 items-center">
                   <div className="w-3 h-2 bg-slate-900 rounded-[2px]" />
                   <div className="w-4 h-2 bg-slate-900 rounded-[2px]" />
                </div>
             </div>
             
             <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase italic tracking-tighter">
                  Leglek <span style={{ color: config.themeColor }}>Builder</span>
                </h3>
                {config.isVerifiedBadge && (
                  <div className="bg-blue-500 text-white text-[6px] px-2 py-1 rounded-full font-black uppercase flex items-center gap-1 shadow-sm animate-bounce">
                    ✓ {config.verifiedBadgeDuration}
                  </div>
                )}
             </div>
          </div>

          {/* Preview Content Area */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-5">
            
            {/* VIP / PROMOTED BADGE */}
            {config.isVipEnabled && (
              <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-3 rounded-2xl shadow-lg shadow-amber-200 flex items-center justify-between border-b-2 border-orange-600">
                <div className="flex items-center gap-2">
                  <span className="text-xl">👑</span>
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black text-white uppercase leading-none">VIP Статус</span>
                    <span className="text-[7px] font-bold text-amber-900/60 uppercase">на {config.vipDuration} дня(ей)</span>
                  </div>
                </div>
                <div className="flex gap-0.5">
                    {[1,2,3].map(i => <div key={i} className="w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDelay: `${i * 0.2}s` }} />)}
                </div>
              </div>
            )}

            {/* Steps List */}
            <div className="space-y-6 bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
               {activeSteps.length > 0 ? (
                 activeSteps.map((step, idx) => (
                   <PreviewStep 
                     key={step.id}
                     icon={step.icon}
                     label={step.label}
                     isActive={idx === currentStepIdx}
                     isLast={idx === activeSteps.length - 1}
                     color={config.themeColor}
                   />
                 ))
               ) : (
                 <div className="py-10 text-center opacity-20 text-slate-400">
                    <p className="text-[8px] font-black uppercase">Шаги отключены</p>
                 </div>
               )}
            </div>

            {/* Config Indicators Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-3 rounded-2xl border border-slate-100 flex flex-col gap-1">
                <span className="text-[7px] font-black uppercase text-slate-400">Активность</span>
                <span className="text-[9px] font-black text-slate-800">{config.listingDuration} дн.</span>
              </div>
              <div className="bg-white p-3 rounded-2xl border border-slate-100 flex flex-col gap-1">
                <span className="text-[7px] font-black uppercase text-slate-400">Модерация</span>
                <span className="text-[9px] font-black text-emerald-600 uppercase italic">{config.moderationMode}</span>
              </div>
            </div>

            {/* Privacy & Media Info */}
            <div className="space-y-2">
                {config.isAnonymous && (
                <div className="bg-slate-900 p-3 rounded-2xl flex items-center gap-3 border-l-4 border-emerald-500">
                    <div className="text-xs">🕶️</div>
                    <div className="flex flex-col">
                    <span className="text-[8px] font-black text-white uppercase tracking-tighter">Скрытый номер</span>
                    <span className="text-[6px] font-bold text-slate-500 uppercase">Только чат Leglek</span>
                    </div>
                </div>
                )}

                {config.allowVideo && (
                <div className="bg-white p-3 rounded-2xl flex items-center justify-between border border-slate-100">
                    <div className="flex items-center gap-2">
                        <span className="text-xs">🎬</span>
                        <span className="text-[8px] font-black uppercase text-slate-600">Видео-обзор</span>
                    </div>
                    <span className="text-[8px] font-black text-slate-400">{config.videoMaxDuration}s</span>
                </div>
                )}
            </div>
          </div>

          {/* Action Button */}
          <div className="p-5 bg-white border-t border-slate-100 mt-auto">
             <button 
                onClick={handleNextStep}
                className="w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                style={{ 
                  backgroundColor: config.themeColor, 
                  boxShadow: `0 10px 30px -5px ${config.themeColor}44` 
                }}
             >
               {currentStepIdx === activeSteps.length - 1 
                 ? (config.moderationMode === 'manual' ? 'На модерацию' : 'Опубликовать') 
                 : `Далее: ${activeSteps[currentStepIdx + 1]?.label || 'Обзор'}`}
               <span className="opacity-50">→</span>
             </button>
             <div className="mt-4 w-12 h-1 bg-slate-100 rounded-full mx-auto" />
          </div>
        </div>

        {/* Buttons decor */}
        <div className="absolute -left-[10px] top-24 w-[3px] h-12 bg-slate-700 rounded-l-lg" />
        <div className="absolute -right-[10px] top-32 w-[3px] h-20 bg-slate-700 rounded-r-lg" />
      </div>
    </div>
  );
};