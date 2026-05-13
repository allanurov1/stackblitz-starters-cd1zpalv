import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// МЕНЯЙ ЭТУ СТРОКУ В ЗАВИСИМОСТИ ОТ ПАПКИ:
const DB_PATH = path.join(process.cwd(), 'data/notifications_translations.json');

export async function GET() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify({}, null, 2));
      return NextResponse.json({});
    }
    const fileContent = fs.readFileSync(DB_PATH, 'utf-8').trim();
    if (!fileContent) return NextResponse.json({});
    return NextResponse.json(JSON.parse(fileContent));
  } catch (error) {
    console.error("Ошибка в API:", error);
    return NextResponse.json({});
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    fs.writeFileSync(DB_PATH, JSON.stringify(body, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Ошибка в API (POST):", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}