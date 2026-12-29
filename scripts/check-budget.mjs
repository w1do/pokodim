import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const distDir = resolve(process.cwd(), 'dist');

if (!existsSync(distDir)) {
  console.error('dist не найден; сначала npm run build');
  process.exit(1);
}

console.log('Проверка бюджета пока не реализована');
