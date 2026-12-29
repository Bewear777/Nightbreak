import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const b = await chromium.launch({ executablePath: process.env.CHROME_BIN, channel: process.env.CHROME_BIN ? undefined : 'chrome' });
try {
 const p=await b.newPage({viewport:{width:1280,height:720}}), errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(new URL('../极夜对决.html',import.meta.url).href);
 await p.waitForFunction('ready');
 await p.evaluate('window.requestAnimationFrame=()=>{};pref.sound=false');
 await p.waitForTimeout(100);
 assert.equal(await p.title(),'极夜对决');
 const res=await p.evaluate(`(()=>{
 const issues=[], names=new Set(), hits=[], guides=[];
 const check=(condition,...detail)=>{if(!condition)issues.push(detail)};
 const ctx=CanvasRenderingContext2D.prototype, original=ctx.fillText;
 let captured=[];ctx.fillText=function(t,...args){captured.push(String(t));return original.call(this,t,...args)};
 function startAt(id, energy=100, side=1){
   choose(3);pref.who=id;pref.cpu=(id+1)%13;start();state='play';age=74;
   fs[0].energy=energy;fs[0].x=-72*side;fs[1].x=72*side;fs[0].dir=side;fs[1].dir=-side;
   return fs;
 }
 const fire=(key,seq)=>{pads[0].commands=[...seq].map(d=>({d:+d,at:anim}));chargePress(key,0);chargeRelease(key);simulate()};
 for(let id=0;id<13;id++){
   for(let side of [1,-1]){
     let [f,p]=startAt(id,34,side);
     check(tryMove(f,'downArt',0)&&!f.atk&&f.energy===34,id,side,'insufficient');
     [f,p]=startAt(id,100,side);
     fire('Q','2');
     const a=f.atk;
     check(a?.n==='downArt'&&f.energy===65&&superCut===0&&stats[0].supers===0,id,side,'independent',a?.n,f.energy);
     if(!a) continue;
     const other=specs[id].slice(0,8).concat(artTable[id]);
     check(!other.some(q=>q[0]===a.name||q[2]===specs[id][8][2]&&q.slice(3,7).join()===specs[id][8].slice(3,7).join()),id,'duplicate');
     names.add(a.name);let min=p.hp;
     for(let i=0;i<150;i++){simulate();if(i===12||i===23||i===36)draw();min=Math.min(min,p.hp)}
     check(min<HP,id,side,'miss');
     if(side===1)hits.push([id,a.name,HP-min]);
     [f,p]=startAt(id,100,side);fire('U','');check(f.atk?.n==='ultra'&&stats[0].supers===1&&f.energy===0,id,side,'super');
   }
   // The actual Canvas UI must never draw undefined, null, or an empty move string,
   // across keyboard/touch display and all four guide tabs.
   for(let tab=0;tab<4;tab++)for(let touch of [false,true]){
     startAt(id);pref.controls=touch?2:1;manual=tab;overlay='help';guidePlayer=0;captured=[];guide();
     check(!captured.some(v=>/undefined|null|NaN/.test(v)),id,tab,touch,'guide',captured.filter(v=>/undefined|null|NaN/.test(v)));
     if(tab===0)check(captured.includes(downArts[id][0])&&captured.some(v=>v.includes('35 能量')),id,touch,'down guide');
     if(tab===1)check(chargedMoves[id].length===6&&chargedMoves[id].every(v=>typeof v==='string'&&v.length>0)&&chargedMoves[id].every(v=>captured.includes(v)),id,touch,'charge guide');
     guides.push([id,tab,touch]);
   }
 }
 ctx.fillText=original;
 return {issues,names:names.size,hits,guides:guides.length}
 })()`);
 console.log(JSON.stringify(res,null,2));
 assert.deepEqual(res.issues,[]);
 assert.equal(res.names,13);
 assert.equal(res.guides,104);
 assert.deepEqual(errors,[]);
}finally{await b.close()}
