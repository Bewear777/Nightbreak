import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';
const modules = [
  'assets',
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
const read = (file) => readFileSync(new URL('./src/' + file, import.meta.url), 'utf8');
const sheets = ['long', 'zai', 'duo'].map(
  (name) =>
    'data:image/webp;base64,' +
    readFileSync(new URL('./src/sprites/' + name + '.webp', import.meta.url)).toString('base64'),
);
const js = modules
  .map(
    (m) =>
      '\n// ' +
      m +
      '\n' +
      read(m + '.js') +
      (m === 'sprites' ? '\nfiles.push(...' + JSON.stringify(sheets) + ');' : ''),
  )
  .join('\n');
new Script('"use strict";' + js);
const output = new URL('./极夜对决-十三斗士.html', import.meta.url);
writeFileSync(output, read('head.html') + js + '\n</script></body></html>\n');
console.log('已构建 ' + decodeURI(output.pathname));
