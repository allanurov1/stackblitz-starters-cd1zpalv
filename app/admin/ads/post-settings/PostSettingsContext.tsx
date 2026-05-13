'use client';
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

// --- ТИПЫ ДАННЫХ ---
export type PostStep = {
  id: string;
  label: string;
  icon: string;
  enabled: boolean;
  description: string;
};

interface AppConfig {
  maxPhotos: number;
  allowVideo: boolean;
  videoMaxDuration: number;
  listingDuration: number;
  moderationMode: 'auto' | 'manual';
  requireDescription: boolean;
  themeColor: string;
  isAnonymous: boolean;
  hasVinCheck: boolean;
  isVipEnabled: boolean;
  vipDuration: number;
  isVerifiedBadge: boolean;
  verifiedBadgeDuration: string;
}

interface CategorySettings {
  [categoryId: string]: {
    steps: PostStep[];
    config: AppConfig;
  };
}

interface SettingsContextType {
  activeCategoryId: string;
  setActiveCategoryId: (id: string) => void;
  steps: PostStep[];
  config: AppConfig;
  setSteps: (steps: PostStep[]) => void;
  updateConfig: (key: keyof AppConfig, value: any) => void;
  saveSettings: () => void;
  resetToInitial: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const MASTER_CATEGORIES = [
  { id: 'global', label: 'Общие (По умолчанию)' },
  { id: 'electronics', label: 'Электроника' },
  { id: 'home', label: 'Для дома' },
  { id: 'realty', label: 'Недвижимость' },
  { id: 'job', label: 'Работа' },
  { id: 'auto', label: 'Автомобили' },
  { id: 'trucks', label: 'Спецтехника и Грузовики' },
  { id: 'parts', label: 'Запчасти и аксессуары' },
  { id: 'business', label: 'Бизнес' },
  { id: 'personal', label: 'Личные вещи' },
  { id: 'animals', label: 'Животные' },
  { id: 'services', label: 'Услуги' },
  { id: 'dating', label: 'Знакомства' },
  { id: 'travel', label: 'Туризм и путешествия' },
  { id: 'events', label: 'Развлечения и мероприятия' },
];

const DEFAULT_STEPS: PostStep[] = [
  { id: 'category', label: 'Категория', icon: '📁', enabled: true, description: 'Выбор раздела' },
  { id: 'media', label: 'Медиафайлы', icon: '📸', enabled: true, description: 'Фото и видео' },
  { id: 'params', label: 'Параметры', icon: '⚙️', enabled: true, description: 'Поля шаблонов' },
  { id: 'desc', label: 'Описание', icon: '📝', enabled: true, description: 'Заголовок и текст' },
  { id: 'map', label: 'Геолокация', icon: '📍', enabled: true, description: 'Город и карта' },
  { id: 'contact', label: 'Контакты', icon: '📞', enabled: true, description: 'Способы связи' },
];

const DEFAULT_CONFIG: AppConfig = {
  maxPhotos: 10,
  allowVideo: true,
  videoMaxDuration: 15,
  listingDuration: 30,
  moderationMode: 'manual',
  requireDescription: true,
  themeColor: '#10b981',
  isAnonymous: false,
  hasVinCheck: false,
  isVipEnabled: false,
  vipDuration: 3,
  isVerifiedBadge: false,
  verifiedBadgeDuration: '1 месяц',
};

export const PostSettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeCategoryId, setActiveCategoryId] = useState('global');
  const [allSettings, setAllSettings] = useState<CategorySettings>({});
  const [initialState, setInitialState] = useState<CategorySettings | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('leglek_post_settings_v3');
    if (saved) {
      const parsed = JSON.parse(saved);
      const migrated = { ...parsed };
      Object.keys(migrated).forEach(catId => {
        migrated[catId].config = {
          ...DEFAULT_CONFIG,
          ...migrated[catId].config
        };
      });
      setAllSettings(migrated);
      setInitialState(JSON.parse(JSON.stringify(migrated)));
    } else {
      const initial: CategorySettings = {
        global: { steps: DEFAULT_STEPS, config: DEFAULT_CONFIG }
      };
      setAllSettings(initial);
      setInitialState(initial);
    }
  }, []);

  const currentSettings = useMemo(() => {
    return allSettings[activeCategoryId] || allSettings['global'] || { steps: DEFAULT_STEPS, config: DEFAULT_CONFIG };
  }, [allSettings, activeCategoryId]);

  // --- ИЗМЕНЕННАЯ ФУНКЦИЯ: БЛОКИРУЕМ ПЕРЕМЕЩЕНИЕ КАТЕГОРИИ ---
  const setSteps = (newSteps: PostStep[]) => {
    const categoryIndex = newSteps.findIndex(s => s.id === 'category');
    
    let finalizedSteps = [...newSteps];

    // Если "Категория" есть в списке и она не на первом месте
    if (categoryIndex > 0) {
      const categoryStep = finalizedSteps.splice(categoryIndex, 1)[0]; // Вырезаем её
      finalizedSteps.unshift(categoryStep); // Вставляем в самое начало
    }

    setAllSettings(prev => ({
      ...prev,
      [activeCategoryId]: { ...currentSettings, steps: finalizedSteps }
    }));
  };

  const updateConfig = useCallback((key: keyof AppConfig, value: any) => {
    setAllSettings(prev => ({
      ...prev,
      [activeCategoryId]: { 
        ...currentSettings, 
        config: { ...currentSettings.config, [key]: value } 
      }
    }));
  }, [activeCategoryId, currentSettings]);

  const saveSettings = () => {
    localStorage.setItem('leglek_post_settings_v3', JSON.stringify(allSettings));
    setInitialState(JSON.parse(JSON.stringify(allSettings)));
    alert(`🚀 Настройки сохранены для: ${MASTER_CATEGORIES.find(c => c.id === activeCategoryId)?.label}`);
  };

  const resetToInitial = () => {
    if (!initialState) return;
    if (window.confirm(`Сбросить все изменения?`)) {
      setAllSettings(JSON.parse(JSON.stringify(initialState)));
    }
  };

  return (
    <SettingsContext.Provider value={{ 
      activeCategoryId, 
      setActiveCategoryId, 
      steps: currentSettings.steps, 
      config: currentSettings.config, 
      setSteps, 
      updateConfig, 
      saveSettings, 
      resetToInitial 
    }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const usePostSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('usePostSettings должен использоваться внутри PostSettingsProvider');
  return context;
};