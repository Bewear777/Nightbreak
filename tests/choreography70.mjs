import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const api=runInNewContext(readFileSync(new URL('../src/choreography.js',import.meta.url),'utf8')+
  '\n({reforgeFields,reforgeRest,reforgeMotion,reforgePoseMotion,reforgeArcNames,reforgeSimpleTracks})');
const {reforgeFields,reforgeRest,reforgeMotion,reforgePoseMotion,reforgeArcNames,reforgeSimpleTracks}=api;
function delta(a,b){return Math.max(...reforgeFields.map(k=>Math.abs(a[k]-b[k])))}
function check(m){
 assert.ok(reforgeFields.every(k=>Number.isFinite(m[k])));
 assert.ok(m.crouch>=0&&m.crouch<=82);
 assert.ok(m.stretch>=.75&&m.stretch<=1.2);
}
const arcTrajectories=new Set();
for(let id=0;id<13;id++){
 const own=new Set();
 for(const n of reforgeArcNames){
  const at={n,t:0,s:9,active:36,rec:24};const f={id,atk:at};
  const get=t=>{at.t=t;const m=reforgeMotion(f,0);check(m);return m;};
  assert.equal(delta(get(0),reforgeRest),0);
  assert.equal(delta(get(69),reforgeRest),0);
  assert.ok(delta(get(9-1e-5),get(9+1e-5))<1e-4,'startup discontinuity');
  assert.ok(delta(get(45-1e-5),get(45+1e-5))<1e-4,'recovery discontinuity');
  const signature=JSON.stringify(Array.from({length:13},(_,i)=>get(9+i*3)));
  assert.ok(!arcTrajectories.has(signature),'shared trajectory');
  arcTrajectories.add(signature);own.add(signature);
 }
 const simple=new Set();
 for(const n of Object.keys(reforgeSimpleTracks)){
   const f={id,atk:{n,t:0,s:9,active:36,rec:24}};
   const seq=JSON.stringify(Array.from({length:13},(_,i)=>{f.atk.t=9+i*3;const v=reforgeMotion(f,0);check(v);return v;}));
   assert.ok(!own.has(seq),n+' shares complex motion');
   assert.ok(!simple.has(seq),n+' shares simple motion for fighter '+id);simple.add(seq);
 }
 for(let pose=0;pose<40;pose++)check(reforgePoseMotion(id,pose));
 for(let step=0;step<40;step++)check(reforgeMotion({id,walk:true,steps:step},16));
}
assert.equal(arcTrajectories.size,78);
console.log('PASS 78 unique authored arcana joint trajectories, all simple attacks distinct, phase boundaries continuous, static/walk finite');
