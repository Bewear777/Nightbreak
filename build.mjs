import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';
const modules = [
  'assets',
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
const read = (file) => readFileSync(new URL('./src/' + file, import.meta.url), 'utf8');
const js = modules.map((m) => '\n// ' + m + '\n' + read(m + '.js')).join('\n');
new Script('"use strict";' + js);
const output = new URL('./极夜对决-兵器觉醒.html', import.meta.url);
writeFileSync(output, read('head.html') + js + '\n</script></body></html>\n');
console.log('已构建 ' + decodeURI(output.pathname));
