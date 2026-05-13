import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'news_db.json');

const getDb = () => {
  if (!fs.existsSync(filePath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch { return []; }
};

export async function GET() {
  return NextResponse.json(getDb());
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const db = getDb();
    const newEntry = { 
      id: Date.now().toString(), 
      ...data, 
      createdAt: new Date().toISOString() 
    };
    db.push(newEntry);
    fs.writeFileSync(filePath, JSON.stringify(db, null, 2));
    return NextResponse.json(newEntry, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Save failed' }, { status: 500 });
  }
}