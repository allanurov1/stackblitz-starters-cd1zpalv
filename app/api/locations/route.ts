import { NextResponse } from 'next/server';
import { TURKMENISTAN_LOCATIONS } from '@/lib/data/locations';

// Получение списка (отдаем напрямую из нашего TS файла)
export async function GET() {
  try {
    // Просто возвращаем массив, который прописан в коде
    return NextResponse.json(TURKMENISTAN_LOCATIONS);
  } catch (error) {
    return NextResponse.json([]);
  }
}

// Отключаем сохранение в файл, так как мы правим структуру в коде (locations.ts)
export async function POST() {
  return NextResponse.json({ 
    success: false, 
    message: "Структура меняется только через файл lib/data/locations.ts" 
  }, { status: 405 });
}