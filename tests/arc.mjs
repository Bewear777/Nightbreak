import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const b = await chromium.launch({
  executablePath: process.env.CHROME_BIN,
  channel: process.env.CHROME_BIN ? undefined : 'chrome',
});
try {
  const p = await b.newPage();
  await p.goto(new URL('../极夜对决-十三斗士.html', import.meta.url).href);
  await p.waitForFunction('ready');
  await p.evaluate('window.requestAnimationFrame=()=>{};pref.sound=false');
  await p.waitForTimeout(100);
  const res = await p.evaluate(`(()=>{
const failures=[],names=new Set();
choose(3);
for(let id=0;id<13;id++)for(let j=0;j<6;j++){
 pref.who=id;pref.cpu=0;start();setLesson(j===4?8:j===5?9:0);state='play';
 let [f,p]=fs,x=p.x;
 let seq=['236','623','236','214','236','236236'][j],key='PPKKQP'[j];
 pads[0].commands=[...seq].map(d=>({d:+d,at:anim}));
 chargePress(key,0);chargeRelease(key);
 simulate();
 const a=f.atk;
 if(!a||a.n!==arts[j]||specs[id].some(s=>s[0]===a.name)||names.has(a.name))failures.push([id,j,'input',a?.n]);
 names.add(a?.name);
 let hit=false;
 for(let i=0;i<165;i++){
   simulate();if(i%15===0)draw();
   if(p.x!==x)throw Error('dummy drift');
   if(p.hp<HP)hit=true;
 }
 if(!hit||j>=4&&!lessonDone)failures.push([id,j,'hit',hit,lessonDone]);
}
setLesson(0);
for(let i=0;i<4;i++){changeRange();state='play';const x=fs[1].x;for(let t=0;t<240;t++){fs[0].x=-450+t;simulate();if(fs[1].x!==x)throw Error('follow')}}
return [names.size,failures]
})()`);
  console.log(res);
  assert.deepEqual(res, [78, []]);
} finally {
  await b.close();
}
