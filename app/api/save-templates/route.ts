import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data || !Array.isArray(data)) {
      return NextResponse.json({ success: false, error: 'Неверный формат данных' }, { status: 400 });
    }

    const filePath = path.join(process.cwd(), 'lib/data/app-templates.ts');
    
    // Формируем содержимое файла. 
    // Мы сохраняем структуру экспорта, чтобы другие компоненты могли импортировать ALL_TEMPLATES
    const fileContent = `
export const ALL_TEMPLATES = ${JSON.stringify(data, null, 2)};
    `.trim();

    fs.writeFileSync(filePath, fileContent, 'utf8');

    return NextResponse.json({ 
      success: true, 
      message: 'База шаблонов Leglek успешно обновлена!' 
    });
  } catch (error) {
    console.error('Критическая ошибка API:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Ошибка при записи в файл' 
    }, { status: 500 });
  }
}