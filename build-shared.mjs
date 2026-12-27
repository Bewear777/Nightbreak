import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
export const read = (file) => readFileSync(new URL('./' + file, import.meta.url), 'utf8');
export const header = read('src/head.html');
const modules = [
  'sprites',
  'core',
  'audio',
  'modes',
  'arsenal',
  'combat',
  'keyboard',
  'input',
  'art',
  'stage',
  'lobby',
  'effects',
  'vfx',
  'hud',
  'loop',
];
export function fighterAssets() {
  const sheets = ['long', 'zai', 'duo'].map(name =>
    'data:image/webp;base64,' + readFileSync(new URL('./src/sprites/' + name + '.webp', import.meta.url)).toString('base64')
  );
  return read('src/assets.js') + '\nconst firstNewSheet = files.length;\nfiles.push(...' + JSON.stringify(sheets) + ');';
}
export function bundle(assets = fighterAssets()) {
  const code = [
    '\n// assets\n' + assets,
    ...modules.map((m) => '\n// ' + m + '\n' + read('src/' + m + '.js')),
  ].join('\n');
  new Script('"use strict";' + code);
  return code;
}
