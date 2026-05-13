'use client';
import React, { memo } from 'react';
import { usePostSettings } from './PostSettingsContext';

// --- ВСПОМОГАТЕЛЬНЫЙ КОМПОНЕНТ ПЕРЕКЛЮЧАТЕЛЯ (TOGGLE) ---
const CustomToggle = ({ active, onToggle }: { active: boolean, onToggle: () => void }) => (
  <button 
    onClick={onToggle}
    className={`w-14 h-7 rounded-full transition-all duration-300 relative ${active ? 'bg-emerald-500 shadow-lg shadow-emerald-100' : 'bg-slate-200'}`}
  >
    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all duration-300 shadow-sm ${active ? 'left-8' : 'left-1'}`} />
  </button>
);

// --- КОМПОНЕНТ КАРТОЧКИ НАСТРОЙКИ (ДЛЯ ТЕХ. ЛИМИТОВ) ---
const RuleCard = ({ title, desc, children }: { title: string, desc: string, children: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col justify-between">
    <div className="flex justify-between items-start mb-4 gap-4">
      <div className="flex flex-col gap-1">
        <h4 className="text-[11px] font-black uppercase text-slate-800 tracking-wider">{title}</h4>
        <p className="text-[9px] font-medium text-slate-400 uppercase tracking-tight leading-[1.2]">{desc}</p>
      </div>
      <div className="flex-shrink-0">
        {children}
      </div>
    </div>
  </div>
);

// --- КОМПОНЕНТ ШАГА ВОРОНКИ (PIPELINE) ---
const PipelineStep = ({ 
  icon, 
  title, 
  desc, 
  isActive, 
  canDisable = true, 
  onToggle,
  children
}: { 
  icon: string, 
  title: string, 
  desc: string, 
  isActive: boolean, 
  canDisable?: boolean,
  onToggle?: () => void,
  children?: React.ReactNode
}) => (
  <div className={`p-4 rounded-3xl border-2 transition-all ${isActive ? 'bg-white border-emerald-500 shadow-md' : 'bg-slate-50 border-transparent opacity-60'}`}>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-lg">{icon}</div>
        <div className="flex flex-col">
          <h4 className="text-[10px] font-black uppercase text-slate-800 tracking-wider">{title}</h4>
          <div className="flex items-center gap-2">
            <p className="text-[9px] text-slate-400 font-bold uppercase">{desc}</p>
            {isActive && children}
          </div>
        </div>
      </div>
      {canDisable && onToggle && (
        <CustomToggle active={isActive} onToggle={onToggle} />
      )}
      {!canDisable && (
        <span className="text-[8px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg uppercase tracking-tighter">Обязательно</span>
      )}
    </div>
  </div>
);

// --- ОСНОВНОЙ КОМПОНЕНТ ---
export const GlobalRules = memo(() => {
  const { config, updateConfig } = usePostSettings();

  // Опции времени для VIP и Знака качества
  const timeOptions = [
    "1 день", "2 дня", "3 дня", "4 дня", "5 дней", "1 неделя", "10 дней", "1 месяц"
  ];

  return (
    <div className="space-y-8">
      
      {/* СЕКЦИЯ 1: ЦЕПОЧКА ДЕЙСТВИЙ (ГЛАВНЫЙ КОНТРОЛЛЕР) */}
      <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-xs font-black uppercase text-slate-900 tracking-widest text-emerald-500 italic">Цепочка действий</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Управление воронкой подачи объявления</p>
          </div>
          <div className="px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Конструктор Leglek</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {/* 1. КАТЕГОРИЯ */}
          <PipelineStep 
            icon="📁" 
            title="Выбор Категории" 
            desc="Стартовая точка" 
            isActive={true} 
            canDisable={false} 
          />
          
          {/* 2. МЕДИАФАЙЛЫ */}
          <PipelineStep 
            icon="🖼️" 
            title="Медиафайлы" 
            desc="Загрузка фотографий и видеороликов" 
            isActive={config.allowMediaStep ?? true} 
            onToggle={() => updateConfig('allowMediaStep', !config.allowMediaStep)} 
          />

          {/* 3. ПАРАМЕТРЫ */}
          <PipelineStep 
            icon="⚙️" 
            title="Параметры (Шаблоны)" 
            desc="Технические характеристики из конструктора" 
            isActive={config.allowParamsStep ?? true} 
            onToggle={() => updateConfig('allowParamsStep', !config.allowParamsStep)} 
          />

          {/* ГРУППА ИНФОРМАЦИИ */}
          <div className="p-5 rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 space-y-3">
            <p className="text-[9px] font-black text-slate-400 uppercase ml-2 tracking-widest text-center">Основная информация</p>
            
            {/* 4. ЗАГОЛОВОК И ОПИСАНИЕ */}
            <PipelineStep 
              icon="📝" 
              title="Заголовок и Описание" 
              desc="Текстовое наполнение объявления" 
              isActive={true} 
              canDisable={false} 
            />

            {/* 5. ЦЕНА */}
            <PipelineStep 
              icon="💰" 
              title="Цена (TMT)" 
              desc="Поле стоимости" 
              isActive={config.showPriceField ?? true} 
              onToggle={() => updateConfig('showPriceField', !config.showPriceField)} 
            />

            {/* 6. КОНТАКТЫ (ТЕПЕРЬ ОТКЛЮЧАЕМО) */}
            <PipelineStep 
              icon="📞" 
              title="Контакты" 
              desc="Связь с автором объявления" 
              isActive={config.showContactsStep ?? true} 
              onToggle={() => updateConfig('showContactsStep', !config.showContactsStep)} 
            />
          </div>

          {/* 7. ГЕОЛОКАЦИЯ */}
          <PipelineStep 
            icon="📍" 
            title="Геолокация" 
            desc="Местоположение на карте" 
            isActive={config.allowGeoStep ?? true} 
            onToggle={() => updateConfig('allowGeoStep', !config.allowGeoStep)} 
          />

          {/* 8. ПРИВАТНОСТЬ (АНОНИМНОСТЬ) */}
          <PipelineStep 
            icon="🔒" 
            title="Приватность" 
            desc="Скрытие номера / Только чат" 
            isActive={config.isAnonymous ?? false} 
            onToggle={() => updateConfig('isAnonymous', !config.isAnonymous)} 
          />

          {/* 9. VIP ОБЪЯВЛЕНИЕ (С ВЫБОРОМ ВРЕМЕНИ) */}
          <PipelineStep 
            icon="👑" 
            title="VIP Статус" 
            desc="Приоритетное размещение" 
            isActive={config.isVipEnabled ?? false} 
            onToggle={() => updateConfig('isVipEnabled', !config.isVipEnabled)}
          >
            <select 
              value={config.vipDuration} 
              onChange={(e) => updateConfig('vipDuration', e.target.value)}
              className="bg-amber-100 border-none rounded-lg px-2 py-0.5 font-black text-[9px] text-amber-700 outline-none ml-2"
            >
              {timeOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </PipelineStep>

          {/* 10. ЗНАК КАЧЕСТВА (С ВЫБОРОМ ВРЕМЕНИ) */}
          <PipelineStep 
            icon="💎" 
            title="Знак качества" 
            desc="Проверено Leglek" 
            isActive={config.isVerifiedBadge ?? false} 
            onToggle={() => updateConfig('isVerifiedBadge', !config.isVerifiedBadge)}
          >
            <select 
              value={config.verifiedBadgeDuration} 
              onChange={(e) => updateConfig('verifiedBadgeDuration', e.target.value)}
              className="bg-blue-100 border-none rounded-lg px-2 py-0.5 font-black text-[9px] text-blue-700 outline-none ml-2"
            >
              {timeOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </PipelineStep>
        </div>
      </div>

      {/* СЕКЦИЯ 2: ТЕХНИЧЕСКИЕ ЛИМИТЫ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RuleCard title="Лимит фотографий" desc="Максимальное количество снимков">
          <input 
            type="number" 
            value={config.maxPhotos}
            onChange={(e) => updateConfig('maxPhotos', parseInt(e.target.value) || 0)}
            className="w-14 h-8 bg-slate-50 border-none rounded-xl text-center font-black text-xs text-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none"
          />
        </RuleCard>

        <RuleCard title="Видео-обзоры" desc={`Длительность видео: ${config.videoMaxDuration} сек.`}>
          <div className="flex items-center gap-3">
            {config.allowVideo && (
              <input 
                type="number"
                value={config.videoMaxDuration}
                onChange={(e) => updateConfig('videoMaxDuration', parseInt(e.target.value) || 0)}
                className="w-12 h-8 bg-emerald-50 border-none rounded-xl text-center font-black text-[10px] text-emerald-700 outline-none"
              />
            )}
            <CustomToggle 
              active={config.allowVideo} 
              onToggle={() => updateConfig('allowVideo', !config.allowVideo)} 
            />
          </div>
        </RuleCard>
      </div>

      {/* СЕКЦИЯ 3: ГЛОБАЛЬНЫЕ ПРАВИЛА */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RuleCard title="Срок жизни" desc="Дней до переноса в архив">
           <select 
            value={config.listingDuration}
            onChange={(e) => updateConfig('listingDuration', parseInt(e.target.value))}
            className="bg-slate-50 border-none rounded-xl px-2 py-1 font-black text-[10px] text-slate-700 outline-none"
          >
            {[7, 14, 30, 60, 90].map(days => (
              <option key={days} value={days}>{days} дней</option>
            ))}
          </select>
        </RuleCard>

        <RuleCard title="Пре-модерация" desc="Проверка админом перед публикацией">
          <CustomToggle 
            active={config.moderationMode === 'manual'} 
            onToggle={() => updateConfig('moderationMode', config.moderationMode === 'manual' ? 'auto' : 'manual')} 
          />
        </RuleCard>
      </div>

      {/* СЕКЦИЯ 4: БРЕНДИНГ */}
      <div className="bg-slate-900 p-8 rounded-[3rem] flex items-center justify-between shadow-xl shadow-slate-200">
         <div className="flex flex-col text-white">
            <span className="text-[10px] font-black uppercase text-emerald-400 italic tracking-widest">Акцент категории</span>
            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-2">Фирменный цвет интерфейса подачи</span>
         </div>
         <div className="flex gap-3 bg-white/5 p-2 rounded-2xl">
            {['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'].map(color => (
              <button 
                key={color}
                onClick={() => updateConfig('themeColor', color)}
                className={`w-8 h-8 rounded-xl border-2 transition-all hover:scale-110 ${config.themeColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-50'}`}
                style={{ backgroundColor: color }}
              />
            ))}
         </div>
      </div>

    </div>
  );
});

GlobalRules.displayName = 'GlobalRules';