// Собирает папку www для iOS-приложения из файлов сайта (../index.html и иконки).
// Сканер QR (jsQR) и шрифт Rubik кладутся внутрь, чтобы всё работало без интернета.
// Запуск: npm run web (или npm run sync — ещё и копирует в Xcode-проект).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const app = join(here, '..');
const site = join(app, '..');
const www = join(app, 'www');
const vendor = join(app, 'vendor');

rmSync(www, { recursive: true, force: true });
mkdirSync(join(www, 'fonts'), { recursive: true });

for (const f of ['apple-touch-icon.png', 'favicon.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest']) {
  copyFileSync(join(site, f), join(www, f));
}
copyFileSync(join(vendor, 'jsQR.js'), join(www, 'jsQR.js'));
for (const f of readdirSync(join(vendor, 'fonts'))) copyFileSync(join(vendor, 'fonts', f), join(www, 'fonts', f));

let html = readFileSync(join(site, 'index.html'), 'utf8');
const swap = (from, to, what) => {
  if (!html.includes(from)) throw new Error(`Не найдено в index.html: ${what}`);
  html = html.split(from).join(to);
};
swap('<link rel="preconnect" href="https://fonts.googleapis.com">\n', '', 'preconnect');
swap('https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700&display=swap', 'fonts/rubik.css', 'шрифт Rubik');
swap('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js', 'jsQR.js', 'jsQR');
writeFileSync(join(www, 'index.html'), html);

const ver = /APP_VERSION\s*=\s*['"]([^'"]+)['"]/.exec(html)?.[1];
console.log(`www готова${ver ? `, версия ${ver}` : ''}`);
