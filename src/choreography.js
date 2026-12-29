// Nightbreak 7.0: visual-only authored choreography. No game state, hitbox,
// movement, frame count, damage, input or attack definitions are changed here.
// Angles are offsets from the model's neutral joint angles in clockwise radians.
// Facing +1 points right; lift is visual only, positive up; stretch 1 is neutral.
const reforgeFields = ['lean','crouch','torso','head','shoulder','armFront','armRear',
  'foreFront','foreRear','thighFront','thighRear','shinFront','shinRear','weapon',
  'lift','stretch','tail','ear'];
const reforgeRest = Object.freeze(Object.fromEntries(reforgeFields.map(k=>[k,k==='stretch'?1:0])));
const reforgePose = (...v)=>Object.fromEntries(reforgeFields.map((k,i)=>[k,v[i]??reforgeRest[k]]));
const reforgeBlend = (a,b,t)=>{
  t=Math.max(0,Math.min(1,t)); t=t*t*(3-2*t);
  return Object.fromEntries(reforgeFields.map(k=>[k,a[k]+(b[k]-a[k])*t]));
};
// Ordered fields: lean, crouch, torso, head, shoulder, two arms, two forearms,
// two thighs, two shins, weapon, lift, stretch, tail, ear.
// These are actual joint targets (not transformations of flattened sprites).
const reforgeStances = [
 // 赤隼: boxer's rear-arm chamber, forward jabs, shoulder and fist hooks.
 [
  reforgePose(-.16,.19,-.12,.08,-.08,-.48,.46,-.68,-1.28,-.15,.39,.45,-.18,.21,0,.98),
  reforgePose(.23,.04,.16,-.05,-.13,-1.22,.58,-.63,-1.34,-.32,.19,.32,-.13,.05),
  reforgePose(.08,.26,.25,-.16,.11,.44,-1.48,-1.22,-.25,-.42,.47,.77,-.32,-.44),
  reforgePose(-.24,.08,-.23,-.27,.12,-2.16,-.55,-.25,-1.06,-.72,.47,.48,-.27,-1.1,14,1.04),
  reforgePose(.42,.64,.19,.2,-.12,-.98,-.53,-.42,-.8,-1.08,.61,1.04,-.48,.35,0,.88),
  reforgePose(.12,.12,-.1,.03,.24,-1.55,-1.58,-.75,-.53,-.22,.3,.22,-.14,0),
  reforgePose(-.26,.08,-.13,.02,.1,-.38,-.88,-1.3,-1.17,-.47,.05,.19,-.25),
  reforgePose(.32,.43,.27,.12,.19,.51,-1.32,-.39,-.27,-.54,.48,.58,-.39,.6),
 ],
 // 霜翎: kicking specialist, folded knees and long sweeping leg extensions.
 [
  reforgePose(-.1,.15,-.12,-.06,.08,-.37,.46,-1.3,-1.15,-.44,.36,.95,-.2),
  reforgePose(-.31,.03,-.12,.14,.12,.25,-1.18,-.9,-.6,-1.52,.23,-.62,-.13,0,9,1.03),
  reforgePose(.11,.06,.22,-.12,-.1,-.83,.78,-1.05,-.22,.06,-1.69,.13,.84,0,16,1.05),
  reforgePose(-.44,0,-.17,.23,.22,.85,-.35,-.3,-1.25,-2.34,.08,-.21,.13,0,23,1.1),
  reforgePose(.29,.83,.07,-.12,0,-.7,.67,-.88,-1,-1.45,.52,.08,-.77,0,0,.86),
  reforgePose(-.16,.1,.16,.03,.15,-.45,.82,-1.14,-1.3,-.74,.34,1.23,-.07,0,10,1.02),
  reforgePose(.22,.25,-.2,-.1,-.05,-1.21,.42,-.36,-1.17,-.3,.51,.28,-.6),
  reforgePose(.38,.57,.11,.18,.05,.55,-1.31,-.27,-.98,-1.86,.42,.18,-.45,0,2,.92),
 ],
 // 墨衡: measured draw, forward thrust, rising saber and dramatic return to sheath.
 [
  reforgePose(-.14,.21,-.19,.1,.05,.32,-.5,-1.57,-1.13,-.24,.46,.31,-.28,-.8),
  reforgePose(.34,.1,.11,-.06,-.14,-1.55,.55,-.15,-1.47,-.5,.4,.59,-.34,.1,0,1.02),
  reforgePose(.06,.17,-.33,.12,.12,-.38,-1.18,-1.29,-.65,-.25,.25,.49,-.23,-.95),
  reforgePose(-.22,.01,.25,-.34,.17,-2.22,-.6,-.18,-1.05,-.47,.33,.15,-.17,-1.25,8,1.04),
  reforgePose(.53,.67,.2,-.19,-.17,-.64,.81,-.32,-1.1,-.91,.54,.87,-.41,.7,0,.91),
  reforgePose(-.1,.06,.12,-.13,.28,-1.32,-.98,-.5,-.87,-.21,.37,.45,-.2,-.73),
  reforgePose(-.38,.29,-.3,.15,-.13,.91,-.6,-1.51,-.82,-.26,.46,.38,-.32,-1.2),
  reforgePose(.25,.37,.12,.21,.23,-.72,-.16,-.31,-.97,-.44,.29,.45,-.16,.96),
 ],
 // 丸太: four-legged sword carrier; paw cycles, head-led blade arcs, curl and spring.
 [
  reforgePose(-.03,.42,-.12,.25,0,.48,-.37,.54,-.48,-.2,.51,.62,-.35,-.22,0,.92,.35,-.25),
  reforgePose(.11,.15,.06,-.29,0,-.75,-.24,.15,.6,.51,-.57,.14,.63,.1,8,1.09,-.25,.15),
  reforgePose(-.15,.28,-.08,-.63,0,-.47,.42,.87,.82,-.57,.31,1.1,.7,-.5,4,.98,.46,.22),
  reforgePose(-.34,.07,-.26,-.77,.05,-1.05,-.48,.52,.91,-.38,.53,.73,.68,-.85,20,1.05,.82,.38),
  reforgePose(.3,.72,.23,.37,-.06,-.42,-.65,.3,.67,.76,-.45,1.01,.68,.67,0,.85,-.38,-.4),
  reforgePose(.23,.02,.07,.45,0,-.81,-.98,.33,.64,.9,.76,.55,.49,1.1,24,1.12,-.65,.3),
  reforgePose(-.55,.68,-.22,.15,0,.78,.62,1.2,1.1,-.75,-.55,1.32,1.12,-.6,6,.83,1.32,-.5),
  reforgePose(.36,.23,.14,.61,0,-1.21,-.73,.19,.54,.61,.97,.54,.57,.83,0,1.06,-.38,.23),
 ],
 // 绯樱: trailing sleeves/flower fans, open palms, flowing turns and sweeping low dance.
 [
  reforgePose(-.22,.09,-.2,-.1,.08,.19,-.68,-1.01,-.84,-.23,.52,.45,-.3,-.39),
  reforgePose(.17,.09,.19,-.16,.26,-1.48,-.43,-.35,-1.2,-.45,.17,.48,-.3,-.6),
  reforgePose(-.12,.15,-.4,.16,-.11,.68,-1.55,-1.33,-.37,-.19,-.47,.52,.35,.92),
  reforgePose(-.28,0,.12,-.31,.18,-2.13,-1.8,-.4,-.79,-.67,.17,.99,-.21,-1.3,18,1.05),
  reforgePose(.27,.75,.22,.17,.23,-1.31,.78,-.31,-.47,-1.22,.82,.62,-.61,.3,0,.91),
  reforgePose(-.13,.06,.1,-.24,.33,-1.47,-1.54,-.69,-.74,-.23,.34,.23,-.31,.55),
  reforgePose(-.34,.39,-.4,.2,.1,.9,-.41,-.98,-1.31,-.38,.47,.45,-.4,1.22),
  reforgePose(.23,.41,.38,.16,-.18,-.92,-.27,-.31,-1.26,-.36,.51,.53,-.3,-.9),
 ],
 // 铠零: hydraulic shoulder brace, pistons, heavy cannon, grounded mechanical stance.
 [
  reforgePose(-.06,.27,-.1,.05,.26,.5,-.23,-1.18,-.95,-.29,.49,.5,-.46,.1,0,.96),
  reforgePose(.31,.18,.21,-.05,.28,-1.53,.1,-.14,-1.38,-.35,.49,.56,-.39,.2),
  reforgePose(.2,.3,-.13,-.08,.15,.76,-1.47,-1.3,-.2,-.23,.35,.55,-.42,.7),
  reforgePose(-.2,.04,-.13,-.2,.32,-2.27,-.54,-.15,-1.2,-.12,.39,.18,-.25,-.8,5),
  reforgePose(.38,.66,.29,.18,.34,-.83,.19,-.38,-1.4,-.7,.61,.87,-.58,.12,0,.89),
  reforgePose(-.14,.42,-.1,-.04,.39,-1.57,-1.37,-.11,-.48,-.29,.48,.6,-.45,0),
  reforgePose(-.35,.38,-.26,.18,.17,.78,.63,-1.42,-1.5,-.3,.53,.53,-.42,-.3),
  reforgePose(.43,.58,.21,.1,.37,-.85,-.47,-.09,-.15,-.66,.47,.75,-.46,1.3,0,.92),
 ],
 // 夜镰: hook, reel, wide scythe windmill and overhead moon-cleaver.
 [
  reforgePose(-.21,.15,-.16,.1,.03,.54,-.42,-1.51,-1.22,-.26,.43,.37,-.31,-1.6),
  reforgePose(.28,.11,.31,-.14,.22,-1.35,-.91,-.3,-.69,-.49,.29,.54,-.38,.9),
  reforgePose(-.23,.27,-.3,.09,.13,.88,-.56,-1.31,-1.14,-.38,.49,.57,-.3,-1.38),
  reforgePose(-.25,.03,.13,-.24,.22,-2.29,-1.09,-.18,-.78,-.51,.34,.39,-.21,-2.1,13),
  reforgePose(.53,.68,.24,.15,-.18,-.63,.65,-.63,-.9,-.98,.75,.9,-.55,1.72,0,.9),
  reforgePose(.09,.1,-.04,-.11,.2,-.96,-1.51,-.58,-.33,-.21,.37,.41,-.24,2.4),
  reforgePose(-.47,.22,-.29,.19,-.1,.69,.32,-1.23,-1.34,-.44,.31,.52,-.22,-2.5),
  reforgePose(.36,.49,.3,.16,.2,-.92,-1.1,-.33,-.6,-.52,.56,.59,-.47,1.65),
 ],
 // 霜卫: shield takes point, sword held rearward, feet planted and heavy reactions.
 [
  reforgePose(-.12,.32,-.17,.04,-.15,-.66,.59,-1.14,-1.25,-.34,.52,.59,-.43,-.4),
  reforgePose(.39,.21,.13,-.04,-.29,-1.45,.39,-.28,-1.2,-.47,.54,.71,-.4,.3),
  reforgePose(.17,.08,-.12,.06,.16,-.87,-1.64,-.91,-.23,-.46,.42,.58,-.41,-.76),
  reforgePose(-.12,.06,.23,-.22,-.13,-1.84,-2.03,-.41,-.19,-.51,.45,.65,-.36,-1.35,7),
  reforgePose(.43,.63,.24,.17,-.31,-1.15,-.52,-.48,-.97,-.66,.7,.81,-.45,.4,0,.89),
  reforgePose(.01,.25,-.07,-.01,-.16,-1.29,-.9,-.39,-1.06,-.31,.55,.5,-.32,.88),
  reforgePose(-.36,.38,-.33,.22,-.23,-.91,.85,-.97,-1.47,-.4,.61,.65,-.5,-.49),
  reforgePose(.29,.49,.23,.09,-.14,-1.19,-.5,-.42,-.18,-.51,.43,.48,-.32,1.2),
 ],
 // 雷影: two blades held independently, crossed wrists, aerial reverse strokes.
 [
  reforgePose(-.25,.23,-.23,-.04,.06,.46,-.51,-1.31,-1.21,-.27,.53,.59,-.44,-1.1),
  reforgePose(.39,.08,.18,-.15,.25,-1.49,.94,-.22,-.79,-.61,.47,.51,-.42,.8),
  reforgePose(.14,.14,-.38,.17,-.25,.52,-1.57,-1.16,-.27,-.42,.37,.6,-.32,-1.6),
  reforgePose(-.26,.01,.16,-.29,.21,-2.2,-1.91,-.19,-.5,-.74,.4,.83,-.2,-1.47,17),
  reforgePose(.55,.74,.3,.25,.24,-.93,-1.38,-.31,-.2,-.87,.69,.77,-.63,.66,0,.86),
  reforgePose(.1,.05,-.25,.09,-.11,-1.5,-1.09,-.19,-.38,-.35,.3,.35,-.22,1.8),
  reforgePose(-.48,.38,-.27,.22,.05,.95,.53,-1.4,-1.42,-.38,.54,.64,-.39,-2.2),
  reforgePose(.32,.46,.27,.28,-.22,-.49,-1.44,-.34,-.27,-.55,.46,.59,-.5,2.03),
 ],
 // 金禅: long two-handed staff; poke, vault, pivot and deliberate ground strike.
 [
  reforgePose(-.15,.2,-.12,.07,.07,-.44,.27,-.9,-1.2,-.34,.44,.49,-.3,-1.2),
  reforgePose(.21,.14,.12,-.07,-.2,-1.35,-.91,-.21,-.55,-.44,.4,.55,-.32,.05),
  reforgePose(-.17,.21,-.28,.14,.19,.62,-.72,-1.32,-.91,-.29,.51,.49,-.37,-1.7),
  reforgePose(-.27,.01,.2,-.24,.25,-2.16,-1.3,-.32,-.6,-.73,.28,1.05,-.13,-.58,22),
  reforgePose(.48,.67,.28,.19,.15,-.63,.41,-.36,-1.08,-.83,.61,.67,-.43,.68,0,.92),
  reforgePose(-.13,.12,-.17,.04,.13,-1.62,-1.09,-.36,-.75,-.32,.37,.42,-.19,1.5),
  reforgePose(-.39,.29,-.28,.18,.11,.7,-.31,-1.36,-1.1,-.46,.56,.63,-.3,-2),
  reforgePose(.35,.52,.27,.18,.08,-1.02,-.88,-.17,-.3,-.6,.59,.56,-.42,1.0,0,.95),
 ],
 // 星巫: weightless gestures; open arms and curling wrists while commanding the orb.
 [
  reforgePose(-.16,.02,-.18,.07,.11,-.32,.22,-1.3,-1.31,-.23,.17,.64,.35,-.15,10),
  reforgePose(.06,0,.11,-.12,.22,-1.42,-.95,-.39,-.67,-.49,.22,.75,.44,.5,20,1.02),
  reforgePose(-.23,0,-.34,.17,-.14,.62,-1.39,-1.2,-.38,-.52,.39,.44,.65,-.8,24),
  reforgePose(-.12,0,.07,-.31,.31,-2.29,-1.94,-.12,-.35,-.63,.46,.68,.62,-.45,35,1.06),
  reforgePose(.32,.38,.25,.19,.21,-.61,.77,-.6,-1.2,-.82,.38,.43,.71,.83,9,.92),
  reforgePose(-.11,0,-.1,-.24,.3,-1.71,-1.62,-.61,-.58,-.31,.41,.49,.54,1.7,30),
  reforgePose(-.38,.13,-.31,.2,.12,.83,-.58,-1.35,-1.2,-.36,.7,.66,.39,-1.1,17),
  reforgePose(.18,.15,.26,.36,.19,-.89,-1.31,-.3,-.17,-.42,.61,.57,.31,1.9,12),
 ],
 // 龙队: police baton, tight tactical guard, wrist lock and forward knee.
 [
  reforgePose(-.09,.22,-.13,.05,-.12,-.59,.43,-1.05,-1.24,-.38,.4,.48,-.33,-.88),
  reforgePose(.22,.12,.16,-.05,-.14,-1.51,.33,-.16,-1.29,-.49,.46,.47,-.31,.1),
  reforgePose(-.05,.27,-.25,.12,.17,.52,-1.33,-1.28,-.28,-.31,.51,.59,-.39,-.7),
  reforgePose(-.25,.04,.13,-.27,.25,-2.15,-.73,-.24,-.97,-.81,.31,.75,-.17,-1.13,10),
  reforgePose(.4,.69,.28,.19,-.13,-.76,.46,-.36,-.92,-.93,.62,.7,-.54,.71,0,.93),
  reforgePose(-.14,.28,-.08,.02,.3,-1.44,-1.09,-.44,-.77,-.34,.47,.47,-.28,1.2),
  reforgePose(-.35,.32,-.32,.22,-.15,-.35,.75,-1.42,-1.34,-.48,.63,.55,-.45,-1.43),
  reforgePose(.32,.44,.31,.18,.23,-.83,-.62,-.18,-.32,-.54,.42,.52,-.38,1.07),
 ],
 // 崽治: limber feline, wide swipe, tail-led sweep, crouch and playful spring.
 [
  reforgePose(-.1,.35,-.15,.25,.04,.47,-.48,.54,.48,-.42,.39,.95,.56,-.13,0,.91,.68,-.25),
  reforgePose(.12,.14,.1,-.17,.1,-1.3,-.65,.25,.32,.72,.35,.3,.57,.04,7,1.09,-.45,.3),
  reforgePose(-.17,.18,-.28,.09,-.18,.54,-1.28,.72,.19,-.73,.58,.82,.46,-.7,6,1.02,.92,.38),
  reforgePose(-.34,.03,.25,-.45,.2,-1.86,-1.5,.2,.45,-.51,.88,1.11,.61,-.5,26,1.06,1.74,.55),
  reforgePose(.34,.78,.26,.32,-.1,-.51,-.73,.3,.57,.89,-.62,.76,1.13,.45,0,.87,-1.44,-.36),
  reforgePose(.1,.03,-.09,.36,.13,-1.21,-1.2,.42,.55,.76,.81,.45,.76,.81,26,1.08,-.9,.2),
  reforgePose(-.47,.68,-.37,.4,.08,.85,.67,1.05,1.25,-.83,-.6,1.22,1.14,-.5,9,.84,2.05,-.57),
  reforgePose(.41,.44,.32,.55,.24,-1.02,-1.35,.15,.44,.96,.68,.3,.68,.96,2,1.04,-1.25,.48),
 ],
];

// Six distinct tracks per character. Each string gives a windup frame followed by
// authored ACTIVE keyframes, then a separate recovery toward the guard.
// Choreography follows gameplay's s/active/rec times; no extra freeze is added.
// Indices in the banks above are relative to the particular fighter's own anatomy.
const reforgeArcs = [
 ['01215','04337','4074','60217','05657','0231257'], // rapid body punches / ground cannon
 ['05163','02537','46542','60253','05351','1352367'], // flying knee, high heel, low scissors
 ['06127','02357','4164','62017','05253','1632057'], // sword draw, sheath, descending cuts
 ['04125','03273','46147','60251','05621','1362457'], // canine spring and head-led blade
 ['02175','05327','40754','62025','01525','2635071'], // sleeve dance and petals
 ['06121','02373','41074','60215','05675','2073157'], // brace and hydraulic cannon
 ['06215','02357','40746','62031','05265','2365174'], // long moon hook, return, overhead sickle
 ['06127','04323','41747','62012','05747','2137017'], // shield, short blade, frozen ground
 ['01251','02313','40174','62021','05623','2312057'], // double reverse blades
 ['06125','04357','40547','62015','05757','2573147'], // staff vault and ground drive
 ['02517','05335','40745','62051','05375','3162075'], // levitating star commands
 ['01275','02337','41647','62015','05275','2731057'], // tactical baton and restraint
 ['04121','02357','46745','60265','05657','1362451'], // feline swipes and whip tail
];
const reforgeArcNames=['pressArc','riseArc','stepArc','backArc','castArc','finalArc'];
// Simple directions/normal buttons get their own brief, readable timing tracks.
// Their active paths are intentionally distinct from the complex commands above.
const reforgeSimpleTracks={
 jab:'01',cross:'02',upper:'03',kick:'05',knee:'04',high:'06',
 airP:'21',airK:'35',airEnd:'37',wave:'065',powerQ:'65',powerP:'62',powerK:'43',
 rush:'011',dragon:'033',slide:'447',spin:'652',special:'055',
 link:'213',branch:'427',ultra:'012357',nova:'165327',tech:'1217'
};
function reforgeTarget(id,index){
  const m={...reforgeStances[id][index]};
  m.crouch*=45;
  // Human authored angles above specify full joint targets; convert to additive
  // offsets from the neutral articulated drawing. Quadrupeds already use offsets.
  if(id!==3&&id!==12){
    const upper=id===1?-.86:[2,6,8,9,11].includes(id)?-.75:-1.22;
    const frontFlex=[2,6,8,9,11].includes(id)?-.9:-1.24;
    const rear=[4,10].includes(id)?-1.42:-.53;
    const rearFlex=[4,10].includes(id)?-.8:-1.6;
    m.armFront-=upper; m.armRear-=rear;
    m.foreFront-=frontFlex; m.foreRear-=rearFlex;
    m.thighFront-=id===1?-.41:-.25; m.thighRear-=.24;
    m.shinFront-=.28; m.shinRear-=.26;
  }
  return m;
}
function reforgeTrack(id,seq,t){
  const n=seq.length;
  const j=Math.min(n-2,Math.floor(t*(n-1)));
  return reforgeBlend(reforgeTarget(id,+seq[j]),reforgeTarget(id,+seq[j+1]),t*(n-1)-j);
}
function reforgeMotion(f,pose){
  const id=f.id, at=f.atk;
  if(at){
    const ai=reforgeArcNames.indexOf(at.n);
    let seq=ai>=0?reforgeArcs[id][ai]:reforgeSimpleTracks[at.n]||'012';
    // normal directional kicks get real leg extension on weapon wielders too,
    // but no alteration to their reach or collision.
    const legNormal=['kick','knee','high','airK'].includes(at.n)&&id!==1&&id!==3&&id!==12;
    const key=(index)=> {
      const m=reforgeTarget(id,+seq[index]);
      if(legNormal&&index>0){
        const amt=at.n==='high'?-2.1:at.n==='knee'?-1.35:-1.65;
        m.thighFront=amt+(id===1?.41:.25);
        m.shinFront=at.n==='knee'?1.02:0;
        m.lean=-.25; m.lift=at.n==='airK'?8:0;
        m.armFront=.22;m.foreFront=.6;
      }
      return m;
    };
    const s=Math.max(1,at.s||1), active=Math.max(1,at.active||1), rec=Math.max(1,at.rec||1);
    const t=Math.max(0,at.t||0);
    // The ready pose is held through most windup, then the limb accelerates
    // toward its first extension BEFORE the first possible hit. Remaining
    // keyframes follow the active window and the strike settles into recovery.
    const impactLead=.62;
    if(t<s){
      const u=t/s;
      return u<.66?reforgeBlend(reforgeRest,key(0),u/.66):
        reforgeBlend(key(0),reforgeBlend(key(0),key(1),impactLead),(u-.66)/.34);
    }
    if(t<s+active){
      const frac=impactLead+(t-s)/active*(seq.length-1-impactLead);
      const ix=Math.min(seq.length-2,Math.floor(frac));
      return reforgeBlend(key(ix),key(ix+1),frac-ix);
    }
    return reforgeBlend(key(seq.length-1),reforgeRest,(t-s-active)/rec);
  }
  // Existing conditions already determine pose: motion only paints the body.
  if(pose===15) return {...reforgeRest,lean:-.65,crouch:72,armFront:2.1,armRear:1.55,
    foreFront:.8,foreRear:.85,thighFront:-.55,thighRear:.5,stretch:.85,tail:-.7};
  if(f.stun||pose===14) return {...reforgeRest,lean:-.48,head:-.19,armFront:1.55,
    armRear:1.2,foreFront:.55,foreRear:.65,thighFront:-.35,shinFront:.4,tail:-.4};
  if(f.block||pose===3||pose===30) return {...reforgeRest,lean:-.12,crouch:11,
    armFront:-1.12,foreFront:1.95,armRear:-1.23,foreRear:1.42,thighFront:-.3,shinFront:.45,weapon:-.5};
  if(f.low||pose===12||pose===24) return {...reforgeRest,lean:.18,crouch:39,
    thighFront:-.65,thighRear:-.85,shinFront:1.1,shinRear:1.25,tail:-.72,ear:-.25};
  if(f.y>0||pose===8||pose===11){return {...reforgeTarget(id,3),lift:0,stretch:1,
    crouch:2,head:-.12};}
  if(f.walk||f.dash||(pose>=16&&pose<=19)){
    const ph=((f.steps??((pose-16)*5))/5)*Math.PI/2, step=Math.sin(ph), back=-step;
    const gait=f.dash?1.32:1;
    return {...reforgeRest,lean:f.dash?.25:.05,
      crouch:(1-Math.abs(step))*3,thighFront:step*.63*gait,thighRear:back*.63*gait,
      shinFront:Math.max(0,-step)*.85,shinRear:Math.max(0,-back)*.85,
      armFront:back*.55*gait,armRear:step*.52*gait,foreFront:Math.max(0,step)*.25,
      foreRear:Math.max(0,back)*.25,tail:step*.3,ear:back*.08};
  }
  if(pose===23)return {...reforgeTarget(id,3),lift:0,thighFront:0,shinFront:0,thighRear:0,shinRear:0};
  const t=(typeof anim==='number'?anim:0)*.09+id*.43;
  return {...reforgeRest,torso:Math.sin(t)*.018,head:Math.sin(t+.5)*.032,
    shoulder:Math.sin(t)*.026,stretch:1+Math.sin(t)*.008,tail:Math.sin(t)*.18,ear:Math.sin(t*.49)*.045};
}
function reforgePoseMotion(id,pose){
  if(pose===0||pose===1||pose===2||pose===3||pose>=14&&pose<=19||pose===23||pose===30)
    return reforgeMotion({id,steps:Math.max(0,pose-16)*5},pose);
  const staticKey=[0,0,2,0,4,1,2,7,3,1,2,3,4,6,6,6,0,0,0,0,1,2,3,3,4,1,2,3,4,5,0,7,3,5,1,3,7,2,5,7];
  return reforgeTarget(id,staticKey[pose]??0);
}
