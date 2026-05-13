import { useState, useEffect, useCallback } from 'react';

export const useTranslation = () => {
  const [uiDb, setUiDb] = useState<any>(null);
  const [catDb, setCatDb] = useState<any>(null);
  const [lang, setLang] = useState<string>('ru');

  const loadData = useCallback(async () => {
    const timestamp = Date.now();
    const fetchOne = async (url: string) => {
      try {
        const res = await fetch(`${url}?v=${timestamp}`, {
          cache: 'no-store',
          headers: { 'Pragma': 'no-cache' }
        });
        return res.ok ? await res.json() : {};
      } catch (e) {
        console.error(`Ошибка загрузки ${url}:`, e);
        return {};
      }
    };

    const uiData = await fetchOne('/api/translations/ui');
    const catData = await fetchOne('/api/translations/categories');
    setUiDb(uiData);
    setCatDb(catData);
  }, []);

  useEffect(() => {
    // 1. Берем язык. Если там 'tk' — принудительно меняем на 'tm'
    let savedLang = localStorage.getItem('lang') || 'ru';
    if (savedLang === 'tk') {
      savedLang = 'tm';
      localStorage.setItem('lang', 'tm');
    }
    
    setLang(savedLang);
    loadData();

    const handleLangChange = () => {
      setTimeout(() => {
        let newLang = localStorage.getItem('lang') || 'ru';
        if (newLang === 'tk') {
          newLang = 'tm';
          localStorage.setItem('lang', 'tm');
        }
        console.log('Текущий стандарт языка:', newLang);
        setLang(newLang);
        loadData();
      }, 100);
    };

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'lang') handleLangChange();
      // Добавляем реакцию на сохранение переводов в админке
      if (e.key === 'category_translations_tm') loadData(); 
    };

    window.addEventListener('languageChange', handleLangChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('languageChange', handleLangChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [loadData]);

  const t = (id: string, defaultValue: string, type: 'ui' | 'cat' = 'ui') => {
    // --- НОВАЯ ЛОГИКА ДЛЯ КАТЕГОРИЙ (6.2.1) ---
    if (type === 'cat' && lang === 'tm') {
      try {
        const localTrans = localStorage.getItem('category_translations_tm');
        if (localTrans) {
          const parsed = JSON.parse(localTrans);
          // Если в админке вбит перевод для этого ID — возвращаем его немедленно
          if (parsed[id] && parsed[id].trim() !== "") {
            return parsed[id];
          }
        }
      } catch (e) {
        console.error("Ошибка чтения локальных переводов:", e);
      }
    }
    // ------------------------------------------

    const currentDb = type === 'ui' ? uiDb : catDb;

    if (!currentDb || !currentDb[id]) {
      if (type === 'ui' && uiDb && !uiDb[id]) {
        fetch('/api/translations/ui', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'register', key: id, defaultValue })
        }).catch(() => {});
      }
      return defaultValue;
    }

    const entry = currentDb[id];
    
    // Ищем напрямую по ключу lang (который теперь всегда tm)
    if (entry[lang] && entry[lang].trim() !== "") {
      return entry[lang];
    }

    if (lang !== 'ru' && entry.ru && entry.ru.trim() !== "") {
      return entry.ru;
    }

    return defaultValue;
  };

  return { t, lang };
};