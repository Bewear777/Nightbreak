import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
export const read = (file) => readFileSync(new URL('./' + file, import.meta.url), 'utf8');
export const header = read('src/head.html');
const modules = [
  'core',
  'audio',
  'modes',
  'combat',
  'input',
  'art',
  'stage',
  'lobby',
  'vfx',
  'hud',
  'loop',
];
export function bundle(assets = read('src/assets.js')) {
  const code = [
    '\n// assets\n' + assets,
    ...modules.map((m) => '\n// ' + m + '\n' + read('src/' + m + '.js')),
  ].join('\n');
  new Script('"use strict";' + code);
  return code;
}
