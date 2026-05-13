import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

/** * ИСПРАВЛЕНИЕ: Мы импортируем 'allCategories' из нового файла 
 * и переименовываем его в 'initialCategories' прямо здесь, 
 * чтобы не менять код функций ниже.
 */
import { allCategories as initialCategories } from '@/lib/data/categories';

// Проверяем импорт локаций (убедись, что файл locations существует в lib/data)
import { locations as defaultLocations } from '@/lib/data/locations';

const filePath = path.join(process.cwd(), 'settings_db.json');

const getSettings = () => {
  let currentSettings = { categories: [], locations: [] };

  // 1. Читаем файл, если он есть
  if (fs.existsSync(filePath)) {
    try {
      const fileData = fs.readFileSync(filePath, 'utf8');
      currentSettings = JSON.parse(fileData);
    } catch (e) {
      console.error("Ошибка парсинга settings_db.json");
    }
  }

  // 2. ПРОВЕРКА: Если категорий в базе нет — заливаем твои 500+ нод из categories.tsx
  if (!currentSettings.categories || currentSettings.categories.length === 0) {
    console.log("Leglek.tm: Инъекция категорий из lib/data/categories.tsx...");
    
    // Используем наш импортированный массив
    currentSettings.categories = initialCategories || [];
    currentSettings.locations = defaultLocations || [];
    
    // Сохраняем сразу, чтобы файл базы наполнился
    try {
      fs.writeFileSync(filePath, JSON.stringify(currentSettings, null, 2));
    } catch (err) {
      console.error("Не удалось создать settings_db.json", err);
    }
  }

  return currentSettings;
};

export async function GET() {
  try {
    const data = getSettings();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const newData = await req.json();
    const currentSettings = getSettings();
    
    // Объединяем старые настройки с новыми данными из запроса
    const updatedSettings = { ...currentSettings, ...newData };
    
    fs.writeFileSync(filePath, JSON.stringify(updatedSettings, null, 2));
    return NextResponse.json(updatedSettings);
  } catch (error) {
    console.error("Ошибка при сохранении настроек:", error);
    return NextResponse.json({ error: 'Failed to save settings' }, { status: 500 });
  }
}