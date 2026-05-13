import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Расширенный список игнорирования (только то, что реально не нужно)
const IGNORE_DIRS = ['node_modules', '.next', '.git', 'public', 'dist', '.cache'];
const ALLOWED_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.json', '.css', '.scss', '.md'];

function scanDirectory(dir: string, baseDir: string, fileList: { path: string, content: string }[] = [], tree: string[] = [], indent: string = "") {
    try {
        const items = fs.readdirSync(dir);

        items.forEach(item => {
            const fullPath = path.join(dir, item);
            const relativePath = path.relative(baseDir, fullPath);
            
            // Проверка на директорию
            let isDirectory = false;
            try {
                isDirectory = fs.statSync(fullPath).isDirectory();
            } catch (e) { return; }

            if (IGNORE_DIRS.includes(item)) return;

            if (isDirectory) {
                tree.push(`${indent}└── 📂 ${item}/`);
                scanDirectory(fullPath, baseDir, fileList, tree, indent + "    ");
            } else {
                const ext = path.extname(item).toLowerCase();
                if (ALLOWED_EXTENSIONS.includes(ext)) {
                    tree.push(`${indent}├── 📄 ${item}`);
                    try {
                        const content = fs.readFileSync(fullPath, 'utf8');
                        fileList.push({ path: relativePath, content });
                    } catch (readError) {
                        fileList.push({ path: relativePath, content: `// ОШИБКА ЧТЕНИЯ ФАЙЛА` });
                    }
                }
            }
        });
    } catch (dirError) {
        console.error(`Ошибка доступа к директории: ${dir}`);
    }

    return { tree, fileList };
}

export async function GET() {
    try {
        const rootPath = process.cwd();
        const { tree, fileList } = scanDirectory(rootPath, rootPath);

        const timestamp = new Date().toLocaleString('ru-RU');
        const reportParts: string[] = [];

        // Шапка архива в стиле Ковуса
        reportParts.push(`🛸 LEGLEK.TM — TOTAL RECOVERY ARCHIVE 🛸\n`);
        reportParts.push(`======================================================================\n`);
        reportParts.push(`ВЛАДЕЛЕЦ: МУХАММЕД (КОВУС)\n`);
        reportParts.push(`ДАТА СНИМКА: ${timestamp}\n`);
        reportParts.push(`ФАЙЛОВ ОБНАРУЖЕНО: ${fileList.length}\n`);
        reportParts.push(`======================================================================\n\n`);

        reportParts.push(`[ РАЗДЕЛ 1: СТРУКТУРА ПРОЕКТА ]\n`);
        reportParts.push(`----------------------------------------------------------------------\n`);
        reportParts.push(`.\n${tree.join('\n')}\n`);
        reportParts.push(`----------------------------------------------------------------------\n\n\n`);

        reportParts.push(`[ РАЗДЕЛ 2: ИСХОДНЫЙ КОД ]\n`);
        
        fileList.forEach(file => {
            reportParts.push(`\n\n######################################################################\n`);
            reportParts.push(`## FILE: /${file.path}\n`);
            reportParts.push(`######################################################################\n`);
            reportParts.push(`\n${file.content}\n`);
        });

        reportParts.push(`\n======================================================================\n`);
        reportParts.push(`КОНЕЦ ОБРАЗА. СИСТЕМА ГОТОВА К ВОССТАНОВЛЕНИЮ.\n`);
        reportParts.push(`======================================================================\n`);

        // Склеиваем всё один раз в конце — это экономит память
        const finalOutput = reportParts.join('');

        return new NextResponse(finalOutput, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Content-Disposition': `attachment; filename=LEGLEK_BACKUP_${new Date().toISOString().slice(0,10)}.txt`
            }
        });
    } catch (error) {
        return NextResponse.json({ error: "Критический сбой бэкапа" }, { status: 500 });
    }
}