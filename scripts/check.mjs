import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { loadAssets } from '../server.mjs';

const assets = await loadAssets();
for (const path of [...assets.keys()].filter(path => path.endsWith('.js'))) {
  const target = new URL('../public' + path, import.meta.url);
  const result = spawnSync(process.execPath, ['--check', target.pathname.replace(/^\/(?=[A-Z]:)/, '')], { stdio: 'inherit' });
  if (result.status) process.exit(result.status);
  if (result.error) throw result.error;
}
const manifest = JSON.parse(assets.get('/manifest.webmanifest'));
for (const icon of manifest.icons) {
  const image = assets.get(icon.src);
  if (!image || icon.sizes !== image.readUInt32BE(16) + 'x' + image.readUInt32BE(20)) throw new Error('Ícone PWA inválido: ' + icon.src);
}
const env = await readFile(new URL('../.gitignore', import.meta.url), 'utf8');
if (!env.split(/\r?\n/).includes('.env')) throw new Error('O arquivo de segredos precisa ser ignorado.');
const output = new URL('../dist/', import.meta.url);
await Promise.all([...assets].map(async ([path, content]) => {
  const target = new URL('.' + path, output);
  await mkdir(new URL('.', target), { recursive: true });
  await writeFile(target, content);
}));
console.log('PWA validado. ' + assets.size + ' arquivos públicos preparados em dist/.');
