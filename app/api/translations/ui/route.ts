import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const DB_PATH = path.join(process.cwd(), 'data/ui_translations.json');

// Чистим путь, чтобы избежать ошибок окружения StackBlitz (сохранено)
const getSafePath = () => {
  try {
    return fs.realpathSync(DB_PATH);
  } catch {
    return DB_PATH;
  }
};

function readDb() {
  const safePath = getSafePath();
  if (!fs.existsSync(safePath)) return {};
  try {
    const content = fs.readFileSync(safePath, 'utf-8').trim();
    return content ? JSON.parse(content) : {};
  } catch (e) {
    console.error("Ошибка чтения файла:", e);
    return {};
  }
}

export async function GET() {
  const data = readDb();
  return new NextResponse(JSON.stringify(data), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const currentDb = readDb();
    const safePath = getSafePath();

    // Логика регистрации нового ключа (Автосканер)
    if (body.action === 'register') {
      if (!currentDb[body.key]) {
        // УСТАНОВЛЕН СТАНДАРТ TM (заменили tk)
        currentDb[body.key] = { ru: body.defaultValue || "", tm: "" };
        fs.writeFileSync(safePath, JSON.stringify(currentDb, null, 2), 'utf-8');
      }
      return NextResponse.json({ success: true });
    }

    // Сохранение из админки (полное обновление)
    const updatedData = JSON.stringify(body, null, 2);
    fs.writeFileSync(safePath, updatedData, 'utf-8');
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Ошибка API (POST):", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}