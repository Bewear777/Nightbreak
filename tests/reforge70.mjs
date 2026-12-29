import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{channel:'chrome'});
const dir=new URL('../dist/reforge-qa/',import.meta.url);await mkdir(dir,{recursive:true});
const errors=[];
try{
 const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>errors.push(e.message));
 await p.goto(new URL('../极夜对决-十三斗士.html',import.meta.url).href);
 await p.waitForFunction('ready');assert.match(await p.title(),/7\.0/);
 await p.evaluate('window.requestAnimationFrame=()=>{};pref.sound=false;');await p.waitForTimeout(100);
 const ev=code=>p.evaluate(code);
 await ev('choose(3);draw()');await p.screenshot({path:fileURLToPath(new URL('角色选择.png',dir))});
 // Real game renderer, 13 character-specific hit windows and super cut-ins.
 const captures=await p.evaluate(()=>{
  const out=[];pref.artStyle=0; pref.visual=0;
  for(let id=0;id<13;id++){
   pref.who=id;pref.cpu=0;start();setLesson(9);state='play';
   pads[0].commands=[...'236236'].map(d=>({d:+d,at:anim}));chargePress('P',0);chargeRelease('P');simulate();
   if(fs[0].atk?.n!=='finalArc')throw Error('Missing finalArc '+id);
   let damage=0; for(let i=0;i<165;i++){simulate();damage=Math.max(damage,HP-fs[1].hp); if(i%8===0)draw();}
   if(!damage)throw Error('No damage '+id);
   out.push({id,damage});
  }
  return out;
 }); assert.equal(captures.length,13);
 // Both rendering modes use the same controls and prefs persist.
 await ev('settings();draw()');
 const toggle=await ev('[cw/2+243*viewScale,ch/2+120*viewScale]');
 await p.mouse.click(...toggle);assert.equal(await ev('pref.artStyle'),1);
 await ev('draw()');await p.mouse.click(...toggle);assert.equal(await ev('pref.artStyle'),0);
 const shots=[['墨衡对铠零',2,5,'pressArc'],['霜翎对夜镰',1,6,'riseArc'],['龙队对崽治',11,12,'finalArc'],['星巫必杀切入',10,7,'finalArc']];
 for(const [name,id,cpu,move] of shots){await p.evaluate(([id,cpu,move,name])=>{
  overlay='';pref.who=id;pref.cpu=cpu;pref.artStyle=0;choose(3);start();setLesson(0);state='play';fs[0].x=-95;fs[1].x=110;fs[0].energy=100;
  attack(fs[0],move);if(!fs[0].atk)throw Error('no attack '+name);if(name.includes('切入')){for(let i=0;i<8;i++)simulate();}
  else{let j=0;while(fs[0].atk&&fs[0].atk.t<fs[0].atk.s+Math.floor(fs[0].atk.active/3) && j++<160)simulate();}
  draw();
 },[id,cpu,move,name]);await p.screenshot({path:fileURLToPath(new URL(name+'.png',dir))});}
 assert.deepEqual(errors,[]);console.log('PASS 13 live finishing moves with draw, damage, legacy toggle, 5 screenshots',captures);
}finally{await b.close()}
