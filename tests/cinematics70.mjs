import { readFileSync } from 'node:fs';
import { Script, createContext } from 'node:vm';
import assert from 'node:assert/strict';
const src = p => readFileSync(new URL('../src/'+p+'.js', import.meta.url), 'utf8');
const core=src('core'), art=src('art'), vfx=src('vfx');
let events=[],depth=0,allFinite=true;
const numeric=(...args)=>{for(const x of args)if(typeof x==='number'&&!Number.isFinite(x))allFinite=false};
const log=(k,...args)=>{numeric(...args);events.push([k,...args.filter(x=>typeof x==='number')]);};
const ctx=new Proxy({},{
  get(t,k){
    if(k in t)return t[k];
    if(k==='save')return()=>{depth++;log('save')};
    if(k==='restore')return()=>{depth--;assert(depth>=0,'unbalanced restore');log('restore')};
    if(k==='createLinearGradient'||k==='createRadialGradient')return(...args)=>{log(k,...args);return{addColorStop:(...a)=>numeric(...a)}};
    if(k==='globalAlpha')return 1;
    return(...args)=>log(k,...args);
  },
  set(t,k,v){numeric(v);if(k==='globalAlpha')assert(v>=-.00001&&v<=1.00001,'alpha out of range: '+v);return true;}
});
const sandbox={g:ctx,PI:Math.PI,tau:Math.PI*2,W:1280,H:600,M:640,superCut:0,superOwner:0,fs:[],anim:0,
 clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),soft:()=>sandbox.reduced||false,lowFx:()=>sandbox.low||false,
 isSuper:n=>['ultra','nova','finalArc'].includes(n),head:(...args)=>log('head',...args),
};
const vm=createContext(sandbox);
const fighterDefs=core.slice(core.indexOf('const FIGHTERS'),core.indexOf('function waveCooldown'));
const helpers=art.slice(art.indexOf('function grad'),art.indexOf('function txt'));
const drawHelpers=vfx.slice(vfx.indexOf('function star'),vfx.indexOf('function fireTail'));
new Script(fighterDefs+'\n'+helpers+'\n'+drawHelpers+'\n'+src('cinematics')+'\nfunction txt(...v){ head(...v) }').runInContext(vm);
const run=(expr)=>new Script(expr).runInContext(vm);
const verify=(expr)=>{
 events=[]; depth=0; allFinite=true; run(expr);
 assert.equal(depth,0,'save/restore balanced');
 assert(allFinite,'every coordinate finite');
 return JSON.stringify(events);
};
const signatures=new Set();
for(let id=0;id<13;id++){
 sandbox.fs=[{id,i:0,x:100,y:0,dir:1,atk:{n:'finalArc',name:'奥义',s:10,active:40,rec:24,t:22}}, {id:(id+1)%13,i:1,x:250,y:0,dir:-1}];
 sandbox.superCut=15;sandbox.reduced=false;sandbox.low=false;
 const cut=verify('renderReforgeCutin()');assert(events.length>50,'rich cut-in');
 sandbox.superCut=0;
 const scene=verify('renderReforgeUltimate(fs[0])');assert(events.length>50,'rich world motif');
 const impact=verify('renderReforgeImpact(fs[0])');assert(events.length>6,'attack-specific foreground');
 signatures.add(scene+impact);
 for(let t=0;t<=74;t++){
   sandbox.fs[0].atk.t=t;verify('renderReforgeUltimate(fs[0]);renderReforgeImpact(fs[0])');
 }
 for(const reduced of [true,false]){
   sandbox.reduced=reduced;sandbox.low=true;sandbox.superCut=15;
   verify('renderReforgeCutin()');
   sandbox.superCut=0;sandbox.fs[0].atk.t=22;
   verify('renderReforgeUltimate(fs[0])');
   verify('renderReforgeImpact(fs[0])');assert.equal(events.length,0,'low/reduced FX suppress foreground');
 }
 sandbox.fs[0].atk.n='wave';verify('renderReforgeUltimate(fs[0]);renderReforgeImpact(fs[0])');assert.equal(events.length,0,'non-super unchanged');
}
assert.equal(signatures.size,13,'each fighter has different geometry');
console.log('PASS: 13 distinct cinematics, finite geometry, all phases, low/reduced FX and no non-super interference');
