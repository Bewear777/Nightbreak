// Nightbreak: Reforged — cinematics are presentation-only. No simulation or combat state
// is mutated here. Each fighter owns a distinct silhouette, motion motif and arena climax.
const reforgeTitles = [
  '焚城 · 赤焰翼', '雷踏 · 天罡阵', '墨海 · 万剑归流', '旋牙 · 疾风狩', 
  '绯雨 · 樱花海', '超载 · 终极机核', '永夜 · 镰月蚀', '极寒 · 冰晶堡',
  '千闪 · 雷刃阵', '震岳 · 金刚轮', '星崩 · 引力井', '封锁 · 雷霆警戒', '九命 · 铃尾奇袭',
];
const reforgeGlyph = ['FLARE','THUNDER','INK BLADE','GALE FANG','BLOSSOM','OVERDRIVE','ECLIPSE','GLACIER','BLITZ','GOLD WHEEL','NOVA','LOCKDOWN','NINE LIVES'];
const reforgePulse = (t, a, b) => clamp((t-a)/Math.max(.001,b-a),0,1);
const reforgeEase = t => t*t*(3-2*t);
function reforgeArc(x,y,r,start,end,color,width=2) {
  g.beginPath(); g.arc(x,y,Math.max(0,r),start,end); g.strokeStyle=color; g.lineWidth=width; g.stroke();
}
function reforgeSpiral(x,y,r,turn,t,c,count=28) {
  const d=[];
  for(let i=0;i<=count;i++){const u=i/count,a=u*tau*turn+t, q=r*u; d.push(x+Math.cos(a)*q,y+Math.sin(a)*q);}
  line(d,c,2.4);
}
function reforgeSword(x,y,len,angle,p) {
  g.save();g.translate(x,y);g.rotate(angle);
  poly([-len*.12,-9,len*.72,-9,len,0,len*.72,9,-len*.12,9],grad(-len*.12,0,len,0,p.dark,p.tint,p.light),p.light,1.3);
  line([-len*.17,-18,-len*.17,18],p.accent,5);
  line([-len*.34,0,-len*.12,0],p.dark,9);
  g.restore();
}
function reforgePaw(x,y,r,p) {
  oval(x,y+5,r*.68,r*.55,p.tint,p.light,1.5);
  for(let i=0;i<4;i++){const a=PI+(i+.5)*PI/4;oval(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9,r*.24,r*.32,p.accent,p.light,1);}
}
function reforgeHex(x,y,r,color) { facet(x,y,r,6,PI/6,null,color,1.6); }
// A common scale, but deliberately different geometry and timing profiles.
// t is monotone in [0,1]; reduced-motion keeps the signature centered and static.
function reforgeMotif(id,t,p,detail=true) {
  const u=reforgeEase(t), k=.65+u*.35, a=t*tau, n=detail?9:4;
  switch(id) {
    case 0: // Folded phoenix wings and a furnace core.
      for(const d of [-1,1]) for(let j=0;j<n;j++){
        const x=d*(22+j*15),h=72+(n-j)*9;
        poly([x,35,x+d*(70+j*5),-h*k,x+d*(22+j*6),-h*.42,x+d*10,74],grad(0,-h,0,74,p.light,p.accent,p.dark+'22'),p.tint,1.4);
      }
      star(0,-12,26+24*u,p.light,8,.35,a*.2);break;
    case 1: // Alternating thunder steps and concentric storm hoops.
      for(let j=0;j<4;j++){let y=-76+j*46;oval(0,y,128-j*14,22+j*2,null,p.tint,2);bolt(-112+j*55,y-28,82-j*33,y+24,p,a+j,detail?1:.6);}
      facet(0,0,36,4,0,p.dark+'8f',p.light,3);break;
    case 2: // Ink brush shadows, a fan of drawn blades, a single ink moon.
      oval(-44,-16,75,75,p.dark+'b0',p.tint,2);
      for(let j=0;j<n;j++){let angle=-1.05+j*2.1/Math.max(1,n-1);reforgeSword(-15,8,105*k,angle,p);}
      for(let j=0;j<4;j++)slash(-60+j*24,75-j*36,105,-.18+j*.09,32,8,p,false);break;
    case 3: // Claw-shaped vortex; the four wind paws orbit the tooth.
      for(let j=0;j<4;j++){reforgeArc(0,0,28+j*25,a+j*.6,a+j*.6+PI*1.35,p.tint,3+j*1.2);}
      for(let j=0;j<4;j++)reforgePaw(Math.cos(a+j*PI/2)*92,Math.sin(a+j*PI/2)*92,13,p);
      poly([-18,34,-8,-65,30,-35,19,25,0,52],p.light,p.accent,2);break;
    case 4: // Layered flowers have a rotating outer bloom, inner leaves and scattered petals.
      for(let j=0;j<n;j++){let q=j*tau/n+a*.28;petal(0,0,110*k,q,p);petal(Math.cos(q)*112,Math.sin(q)*112,25,q+a,p);}
      for(let j=0;j<5;j++)petal(0,0,56,-a*.5+j*tau/5,p);
      oval(0,0,14,14,p.dark,p.light,2);break;
    case 5: // Angular reactor with targeting quadrants and articulated piston rails.
      for(let j=0;j<4;j++){const q=j*PI/2;g.save();g.rotate(q);poly([-22,-54,-52,-76,-48,-111,48,-111,52,-76,22,-54],p.dark,p.tint,2);line([-28,-87,-15,-68,15,-68,28,-87],p.light,3);g.restore();}
      reforgeHex(0,0,62,p.light);reforgeHex(0,0,42,p.accent);
      facet(0,0,27,6,a*.8,p.tint,p.light,3);break;
    case 6: // Moon phases and enormous crescent blade.
      oval(0,0,94,94,'#080419',p.tint,2);oval(-28,-20,72,72,p.dark+'99');
      crescent(0,0,104*k,-.25+a*.18,p);
      for(let j=0;j<5;j++){let q=j*tau/5-a*.1;oval(Math.cos(q)*119,Math.sin(q)*119,8+j,8+j,p.dark,p.light,1.7);}break;
    case 7: // Radial frozen shields, branching snowflake and facets.
      for(let j=0;j<6;j++){g.save();g.rotate(j*PI/3+a*.13);crystal(0,-35,19,75*k);line([0,-3,0,-98],p.light,2);line([-19,-66,0,-83,19,-66],p.tint,3);g.restore();}
      facet(0,0,39,6,PI/6,p.dark,p.light,2.5);break;
    case 8: // Crossing blades split the screen into six directional afterimages.
      for(let j=0;j<n;j++){let q=j*tau/n+a*.55;reforgeSword(Math.cos(q)*25,Math.sin(q)*25,96*k,q,p);}
      bolt(-102,-92,102,92,p,a,1.1);bolt(-102,92,102,-92,p,-a,.9);
      star(0,0,34,p.light,4,.15,PI/4);break;
    case 9: // Massive bell, concentric carved wheels and staff.
      for(let j=0;j<3;j++)reforgeArc(0,0,93-j*17,a*.12,tau+a*.12,p.tint,2+j);
      for(let j=0;j<n;j++){let q=j*tau/n+a*.15;g.save();g.rotate(q);facet(0,-92,9,4,PI/4,p.dark,p.light,2);g.restore();}
      poly([-45,33,-33,-53,-20,-67,20,-67,33,-53,45,33,57,38,57,49,-57,49,-57,38],grad(-50,0,50,0,p.dark,p.light,p.tint),p.light,2);
      line([-90,73,90,-70],p.dark,13);line([-90,73,90,-70],p.tint,5);break;
    case 10: // Galactic spiral and singularity, with contrasting broken orbit lines.
      for(let j=0;j<3;j++)reforgeSpiral(0,0,123,1.3,a*.5+j*tau/3,p.tint,detail?44:17);
      oval(0,0,34+12*u,34+12*u,'#080416',p.light,3);
      for(let j=0;j<6;j++){let q=j*tau/6-a;star(Math.cos(q)*83,Math.sin(q)*83,11+j%2*4,p.light,4,.2,q);}
      break;
    case 11: // Hazard chevrons, blue shield badge and baton lightning.
      for(let j=0;j<4;j++){const x=-105+j*55;poly([x,-111,x+29,-111,x-18,111,x-47,111],p.dark+'99',p.accent,1.8);}
      poly([-58,-65,58,-65,62,20,0,98,-62,20],p.dark+'d0',p.light,3);
      star(0,-8,35,p.tint,5,.43,-PI/2);
      line([-80,86,82,-84],p.accent,16);line([-80,86,82,-84],p.light,5);bolt(-86,-93,86,94,p,a,1);
      break;
    case 12: // Cat-tail loops, nine bells and paw-stamped landing.
      reforgeSpiral(0,0,105,1.6,-a*.5,p.tint,detail?42:16);
      for(let j=0;j<(detail?9:5);j++){let q=j*tau/(detail?9:5)+a*.2;let x=Math.cos(q)*100,y=Math.sin(q)*100;
        oval(x,y,12,12,p.tint,p.light,1.5);line([x-9,y+2,x+9,y+2],p.dark,2);oval(x,y+4,2.4,2.4,p.dark);}
      reforgePaw(0,0,37,p);break;
  }
}
function renderReforgeCutin() {
  if(!superCut || !fs[superOwner]) return;
  const f=fs[superOwner],id=f.id,p=FIGHTERS[id];
  const elapsed=clamp(1-superCut/29,0,1),reduced=soft(),detail=!lowFx()&&!reduced;
  const shell=reforgeEase(reforgePulse(elapsed,0,.17))*(1-reforgeEase(reforgePulse(elapsed,.8,1)));
  const d=f.i?-1:1, scale=Math.min(1,W/1050), t=reduced?.6:elapsed;
  g.save();
  // Dark translucent backdrop instead of a white strobe, comfortable with reduced FX.
  g.globalAlpha=reduced?.9:Math.max(.22,shell)*.92;
  box(0,H*.19,W,H*.60,grad(0,H*.19,0,H*.79,'#05081300',p.dark+'e8','#080c1cf5','#05081300'));
  g.translate(M,H*.48);g.scale(scale,scale);
  const x=reduced?0:(1-shell)*d*120;
  g.translate(x,0);
  const radius=128, motifX=-d*226;
  g.save();g.translate(motifX,0);g.scale(.93,.93);g.globalAlpha*=.82;
  reforgeMotif(id,t,p,detail);
  g.restore();
  // Portrait placed on opposing side of weapon sigil, bounded on small landscape.
  g.save();g.translate(d*350,12);g.globalAlpha*=.85;
  head(id,0,0,212,220,-d);g.restore();
  g.globalAlpha=Math.min(1,reduced?1:.45+shell*.65);
  slab(0,0,510,145,grad(-260,0,260,0,p.dark+'f5','#070b20',p.dark+'f5'),p.accent,24,2);
  txt(reforgeGlyph[id],0,-53,15,p.tint,'center',.18,2,900,450);
  txt(f.atk?.name||p.ult,0,-5,51,'#fff9ec','center',.10,5,900,472);
  txt((f.atk?.n==='finalArc'?'秘奥义':f.atk?.n==='nova'?'超必杀':'必杀技')+' · '+reforgeTitles[id],0,46,22,p.light,'center',0,2,800,470);
  // Progress rails are timing feedback, not decorative flashes.
  box(-244,74,488,3,p.dark);box(-244,74,488*(1-elapsed),3,p.tint);
  g.restore();
}
function reforgePhase(f) {
  const a=f?.atk;
  if(!a || !isSuper(a.n)) return null;
  const startup=Math.max(1,a.s||1), active=Math.max(1,a.active||1),rec=Math.max(1,a.rec||1);
  const elapsed=clamp(a.t||0,0,startup+active+rec);
  const progress=elapsed/(startup+active+rec),strike=clamp((elapsed-startup)/active,0,1);
  return {elapsed,startup,active,rec,progress,strike,alpha:Math.min(1,elapsed/Math.min(8,startup),(1-progress)*5)};
}
function renderReforgeUltimate(f) {
  if(superCut) return;
  const phase=reforgePhase(f);
  if(!phase||phase.alpha<=.005) return;
  const p=FIGHTERS[f.id],reduced=soft(),detail=!lowFx()&&!reduced;
  const enemy=fs[1-f.i],dir=f.dir||1;
  const center=f.x+dir*Math.min(180,Math.abs((enemy?.x??f.x)-f.x)*.48);
  const t=reduced?.55:phase.progress, scale=detail?(1.8+.65*reforgeEase(phase.strike)):1.55;
  g.save();
  // Backdrop occupies only local arena region and stays behind characters.
  g.globalAlpha=phase.alpha*(detail?.64:.3);
  box(center-620,-472,1240,475,grad(center,-472,center,3,'#06071900',p.dark+'95','#070a1ac0'));
  g.translate(center,-155);g.scale(dir*scale,scale);
  reforgeMotif(f.id,t,p,detail);
  g.restore();
}
function renderReforgeImpact(f) {
  if(superCut||lowFx()||soft())return;
  const p=FIGHTERS[f.id],phase=reforgePhase(f);
  if(!phase||phase.elapsed<phase.startup||phase.elapsed>=phase.startup+phase.active) return;
  const t=phase.strike, alpha=Math.sin(PI*t);
  if(alpha<.025)return;
  // Foreground only draws narrow signatures; normal attack trails still show real contact.
  g.save();g.globalAlpha=alpha*.48;g.translate(f.x+f.dir*100,-120-f.y);g.scale(f.dir,1);
  const c=p.light;
  switch(f.id){
    case 0: slash(38,-12,122,t*.65-.36,50,18,p); break;
    case 1: bolt(-48,-110,164,45,p,t*9,.8); break;
    case 2: for(let j=0;j<3;j++)slash(55+j*16,-60+j*35,130,-.25,-28,7,p);break;
    case 3: reforgeArc(0,0,93,0,tau*.85,c,4);reforgePaw(104,35,11,p);break;
    case 4: for(let j=0;j<7;j++)petal(j*26-38,35*Math.sin(j+t*8),18,j+t*3,p);break;
    case 5: for(let j=0;j<3;j++)reforgeHex(72+j*28,0,21+j*6,p.tint);line([-20,0,181,0],p.light,6);break;
    case 6: crescent(62,0,112,t*.9-.4,p);break;
    case 7: for(let j=0;j<4;j++)crystal(j*50-15,96,12,80+24*Math.sin(j+t*6));break;
    case 8: slash(62,-20,127,-.58+t*.3,12,9,p);slash(62,20,127,.56-t*.3,-12,9,p);break;
    case 9: oval(55,76,125*t+35,20,null,c,3);oval(55,76,80*t+10,10,null,p.tint,5);break;
    case 10: reforgeSpiral(60,-20,109,1.4,t*12,c);break;
    case 11: poly([72,-78,91,-78,66,100,47,100],p.tint);bolt(-5,-70,134,85,p,t*6,1);break;
    case 12: reforgePaw(30+t*80,14,25,p);for(let j=0;j<3;j++)oval(80+j*24,45-j*13,8,8,p.light);break;
  }
  g.restore();
}
