// Nightbreak 7.0 — original articulated fighter artwork.
// All dimensions are local game units. No external files or runtime downloads.
const reforgeDesigns = [
 {body:'#a52c2c',shade:'#481c30',trim:'#f9a05d',hair:'#321f26',skin:'#e3ae83',pants:'#273047',type:'boxer',width:1.04},
 {body:'#206c9e',shade:'#183451',trim:'#a2efff',hair:'#d5eef5',skin:'#f3c7ac',pants:'#213848',type:'kicker',width:.88},
 {body:'#25584f',shade:'#122b34',trim:'#d2d6a5',hair:'#202e37',skin:'#efc7a6',pants:'#192b30',type:'sword',width:.91},
 {body:'#da8a31',shade:'#9d4b25',trim:'#fff1ce',type:'dog',width:1},
 {body:'#b84d89',shade:'#642a73',trim:'#f9d1da',hair:'#4a2541',skin:'#f7d4be',pants:'#6e3759',type:'fan',width:.85},
 {body:'#527251',shade:'#243636',trim:'#b8ee7c',hair:'#4f675d',skin:'#849299',pants:'#384345',type:'robot',width:1.26},
 {body:'#4b3b69',shade:'#211c43',trim:'#cba7ee',hair:'#c4bccf',skin:'#d6c6d9',pants:'#24233d',type:'scythe',width:.97},
 {body:'#41668b',shade:'#213c64',trim:'#c5eafb',hair:'#cee0ec',skin:'#e4c4ac',pants:'#304660',type:'shield',width:1.25},
 {body:'#3f414f',shade:'#171c34',trim:'#efd18b',hair:'#4b3b31',skin:'#e6ae86',pants:'#252b40',type:'duals',width:.9},
 {body:'#a96a2f',shade:'#633c32',trim:'#ffe1a1',hair:'#342d32',skin:'#c78d64',pants:'#5b4435',type:'staff',width:1.03},
 {body:'#7442a1',shade:'#392656',trim:'#f6c5e6',hair:'#9f94d9',skin:'#f9d5d9',pants:'#413360',type:'orb',width:.84},
 {body:'#285780',shade:'#172c50',trim:'#a5d9f2',hair:'#293746',skin:'#d6a384',pants:'#203047',type:'police',width:1.06},
 {body:'#f3e5d4',shade:'#a7a5a9',trim:'#ffcc65',type:'cat',width:1}
];
const rfProportions=[
 [1.01,1.20,.83,1.04,1.14,1.12,1,1.05], // athletic broad shoulders
 [1.03,.86,.75,1.03,.77,.77,1.13,.97], // long kicking legs
 [1.10,.85,.81,.89,.82,.84,1.02,1.1], // tall flowing swordsman
 [1,1,1,1,1,1,1,1],
 [.96,.78,.62,.94,.78,.62,1.02,.92], // dancer
 [1.10,1.22,1.06,1.1,1.15,1.34,.9,1.05], // heavy robot
 [1.10,.92,.78,.96,.86,.91,1.04,1.13], // tall reaper
 [1.07,1.24,1.1,1.15,1.13,1.12,.94,1.0], // armored knight
 [.96,.93,.62,.76,.72,.72,1.07,1], // nimble ninja
 [1.02,1.13,.94,1.1,1.05,.95,.94,1.05], // broad monk
 [1.04,.80,.70,.97,.72,.67,1.03,.94], // robed sorcerer
 [1.00,1.08,.88,.95,1.02,.94,1,1], // suited officer
 [1,1,1,1,1,1,1,1]
];
function rfPath(vertices,fill,stroke='#13192d',width=2.2){
  g.beginPath();g.moveTo(vertices[0],vertices[1]);
  for(let i=2;i<vertices.length;i+=2)g.lineTo(vertices[i],vertices[i+1]);
  g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.lineJoin='round';g.stroke()}
}
function rfCurve(draw,fill,stroke='#13192d',width=2.1){
  g.beginPath();draw(g);g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.lineJoin='round';g.stroke()}
}
function rfEll(x,y,rx,ry,fill,stroke='#13192d',width=1.6){
  g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
function rfLine(points,color,width=2){
  g.beginPath();g.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);g.strokeStyle=color;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.stroke()
}
function rfGradient(x,y,x2,y2,...colors){const v=g.createLinearGradient(x,y,x2,y2);colors.forEach((c,i)=>v.addColorStop(i/(colors.length-1),c));return v}
function rfMetal(p){return rfGradient(-15,0,15,0,p.shade,p.trim,'#e6f4f4',p.body)}
function rfBadge(x,y,r,p){
  rfPath([x,y-r,x+r*.82,y-r*.42,x+r*.65,y+r*.48,x,y+r,x-r*.65,y+r*.48,x-r*.82,y-r*.42],p.trim,'#222333',1);
  rfLine([x-r*.3,y,x+r*.3,y],p.shade,1.3);rfLine([x,y-r*.36,x,y+r*.38],p.shade,1.3);
}
function rfDefaultMotion(id,pose){
  const m={lean:0,crouch:0,torso:0,head:0,armFront:-1.22,armRear:-.53,foreFront:-1.24,foreRear:-1.6,thighFront:-.25,thighRear:.24,shinFront:.28,shinRear:.26,weapon:0,lift:0,stretch:1};
  if(id===1){m.armFront=-.86;m.thighFront=-.41}
  if(id===2||id===6||id===8||id===9||id===11){m.armFront=-.75;m.foreFront=-.9}
  if(id===4||id===10){m.armRear=-1.42;m.foreRear=-.8}
  if(pose>=16&&pose<=19){const walk=[-.55,.22,.55,-.22][pose-16];Object.assign(m,{thighFront:walk,thighRear:-walk,shinFront:.28+Math.max(0,-walk),shinRear:.28+Math.max(0,walk),armFront:-.75-walk*.65,armRear:-.75+walk*.65})}
  else if([3,30].includes(pose))Object.assign(m,{armFront:-2.6,foreFront:1.6,armRear:-2.2,foreRear:1.3,crouch:9,lean:-.06})
  else if([12,24].includes(pose))Object.assign(m,{crouch:40,thighFront:-.85,shinFront:1.2,thighRear:-.82,shinRear:1.1,lean:.22})
  else if([5,6,9,10,20,21,25,26,27].includes(pose))Object.assign(m,{armFront:-1.6,foreFront:0,armRear:-1.6,foreRear:-.7,lean:.17,weapon:-.65,thighFront:-.44,thighRear:.4})
  else if([7,8,11,22,28,29].includes(pose))Object.assign(m,{thighFront:-1.8,shinFront:.28,thighRear:.34,shinRear:.38,armFront:-.65,armRear:1.1,foreFront:-.65,foreRear:-.8,lean:-.22})
  else if([14,15].includes(pose))Object.assign(m,{lean:-.65,crouch:pose===15?82:10,armFront:1.1,armRear:.65,foreFront:-.3,foreRear:-.35,thighFront:-.8,thighRear:.75})
  else if(pose===23)Object.assign(m,{armFront:-2.5,foreFront:-.3,armRear:.15,foreRear:-.2,lean:0})
  return m;
}
function rfWeapon(kind,p,angle,back=false){
  g.save();g.rotate(angle||0);
  const blade=rfGradient(-8,0,9,0,'#2c5069','#e2f5f5',p.trim,'#568196');
  if(kind==='sword'||kind==='duals'){
    const len=kind==='sword'?118:83;
    rfPath([-5,12,5,12,5,-12,-5,-12],p.shade);
    for(let i=0;i<4;i++)rfLine([-4,9-i*5,4,5-i*5],p.trim,1);
    rfPath([-18,-11,18,-11,12,-18,-12,-18],p.trim);
    rfPath([-7,-16,8,-16,5,-len+15,-1,-len,-6,-len+18],blade);rfLine([0,-20,-1,-len+10],'#ffffffbe',1.8);
  }else if(kind==='scythe'){
    rfLine([0,31,0,-117],p.shade,8);rfLine([1,28,1,-117],p.trim,2);
    rfCurve(q=>{q.moveTo(-2,-112);q.bezierCurveTo(45,-144,82,-128,93,-96);q.bezierCurveTo(52,-118,20,-102,11,-83);q.lineTo(-2,-112)},blade);rfLine([4,-112,37,-123,64,-119,85,-106],'#fbf2ff',1.7)
  }else if(kind==='staff'){
    rfLine([0,57,0,-116],p.shade,8);rfLine([-2,55,-2,-114],p.trim,2);for(let y of [-106,-76,45]){rfEll(0,y,8,3,p.trim);}
    rfEll(0,-121,17,17,p.trim);rfEll(0,-121,10,10,p.shade);rfLine([-10,-121,10,-121],p.trim,4);
  }else if(kind==='shield'){
    rfPath([-29,-35,-5,-48,32,-30,42,12,20,44,-4,52,-34,22],rfMetal(p),'#122939',3);
    rfPath([-20,-30,-3,-40,24,-25,30,10,13,35,-4,42,-25,18],p.body,p.trim,1.8);
    rfPath([-4,-32,7,-4,26,5,6,15,-5,37,-15,13,-24,5,-12,-6],p.trim,p.shade,1.5)
  }else if(kind==='robot'){
    rfPath([-12,-18,12,-18,12,28,-12,28],p.shade);rfPath([-32,-38,30,-38,37,-12,29,10,-32,10,-40,-10],rfMetal(p));
    for(let x=-25;x<30;x+=14)rfLine([x,-32,x,6],p.shade,3);rfLine([-30,-31,30,-31],p.trim,3)
  }else if(kind==='police'){
    rfLine([0,20,0,-69],p.shade,11);rfLine([-3,19,-3,-65],'#8badc5',2);rfLine([0,-18,24,-18],p.shade,9);rfEll(0,-69,5,4,p.trim)
  }else if(kind==='fan'){
    rfCurve(q=>{q.moveTo(0,4);q.bezierCurveTo(-15,-12,-43,-35,-37,-59);q.bezierCurveTo(-18,-75,18,-75,37,-59);q.bezierCurveTo(43,-35,15,-12,0,4)},rfGradient(0,-70,0,0,p.trim,p.body,p.shade));
    for(let a=-.8;a<=.81;a+=.2)rfLine([0,3,Math.sin(a)*58,-Math.cos(a)*68],p.trim,1.8);
    rfEll(0,2,4,4,p.trim)
  }else if(kind==='orb'){
    const c=FIGHTERS[10];rfEll(0,-19,23,23,rfGradient(-20,-40,20,0,c.light,c.accent,c.dark));
    g.save();g.rotate(.65);rfEll(-12,-16,33,13,null,c.trim||p.trim,2.6);g.restore();rfPath([0,-40,5,-23,18,-19,5,-14,0,2,-5,-14,-18,-19,-5,-23],p.trim,null)
  }
  g.restore()
}
function rfFace(id,p,head=0){
  g.save();g.rotate(head);
  const robot=p.type==='robot', masked=p.type==='duals', helmet=robot||p.type==='shield'||p.type==='police';
  rfCurve(q=>{q.moveTo(-17,-31);q.quadraticCurveTo(-23,-53,2,-63);q.quadraticCurveTo(21,-62,21,-40);q.lineTo(24,-28);q.lineTo(16,-25);q.quadraticCurveTo(14,-12,-1,-11);q.quadraticCurveTo(-16,-17,-17,-31)},rfGradient(-18,-48,22,-23,p.skin,p.skin,'#b67b72'));
  rfEll(-17,-34,5,7,p.skin);
  if(robot){
    rfPath([-24,-43,-15,-62,9,-66,25,-49,23,-34,11,-22,-9,-18,-22,-32],rfMetal(p));
    rfPath([-17,-43,18,-47,22,-34,-15,-32],p.shade);rfLine([-13,-39,15,-42],p.trim,4);rfLine([-10,-24,11,-27],p.body,3)
  }else{
    rfCurve(q=>{q.moveTo(-23,-24);q.quadraticCurveTo(-30,-61,-6,-68);q.quadraticCurveTo(19,-73,28,-48);q.lineTo(15,-51);q.lineTo(7,-41);q.lineTo(4,-54);q.lineTo(-9,-42);q.lineTo(-13,-30);q.lineTo(-17,-45);q.lineTo(-23,-24)},rfGradient(-23,-55,24,-38,p.hair,p.shade));
    rfLine([-18,-52,-6,-61,11,-60],p.trim+'66',1.6);
    // Each character has its own hairstyle, including spikes, braids and cowls.
    if(id===0)rfPath([-25,-48,-32,-64,-15,-62,-21,-77,-4,-70,3,-80,10,-67,25,-63,28,-48,10,-51,3,-58,-13,-43],rfGradient(-22,-75,16,-45,p.shade,p.hair,p.body),'#20192b',1.8);
    if(id===1)rfPath([-25,-47,-30,-66,-16,-62,-8,-76,3,-65,20,-72,30,-55,19,-49,7,-54,-6,-43],rfGradient(-26,-75,23,-45,'#9cc1d6','#e6fbff',p.hair),'#243449',1.5);
    if(id===2)rfPath([-18,-58,-28,-77,-6,-80,5,-69,-6,-60],p.hair,p.trim,1.3);
    if(id===6)rfCurve(q=>{q.moveTo(-26,-46);q.bezierCurveTo(-40,-63,-29,-85,-5,-84);q.quadraticCurveTo(22,-86,32,-55);q.lineTo(17,-57);q.quadraticCurveTo(-7,-80,-23,-43);q.lineTo(-26,-46)},p.shade,p.trim,1.5);
    if(id===10)rfPath([-24,-56,-29,-74,-14,-69,-8,-83,3,-71,18,-79,24,-58,9,-65,0,-59,-10,-66],p.trim,p.shade,1.5);
    if(id===8)rfPath([-24,-47,-26,-55,24,-56,26,-46,3,-45,-13,-43],p.shade,p.trim,1.8);
    if(id===9)rfCurve(q=>{q.moveTo(-25,-39);q.quadraticCurveTo(-31,-69,0,-74);q.quadraticCurveTo(27,-71,26,-43);q.lineTo(16,-44);q.lineTo(-11,-37);q.lineTo(-25,-39)},rfGradient(-22,-64,24,-48,p.skin,'#b17f66',p.skin));
    if([2,4,6,10].includes(id)){
      rfCurve(q=>{q.moveTo(-21,-47);q.bezierCurveTo(-38,-40,-32,-4,-42,7);q.quadraticCurveTo(-17,5,-9,-29);q.lineTo(-21,-47)},p.hair);
      rfLine([-27,-38,-24,-10,-34,0],p.trim+'8a',1.6);
    }
    rfPath([4,-39,16,-41,18,-36,4,-35],'#fcf2e4','#493241',1.2);
    rfEll(13,-38,2.6,3.8,FIGHTERS[id].dark,null);
    rfEll(14,-39,1,1,'#ffffff',null);
    rfLine([3,-43,16,-45],p.hair,2.7);rfLine([18,-33,20,-29,16,-28],'#9c6466',1.15);rfLine([10,-21,16,-23],'#7e4956',1.25);
    rfCurve(q=>{q.moveTo(-14,-29);q.quadraticCurveTo(-3,-34,3,-29);q.quadraticCurveTo(-4,-18,-10,-20)},p.skin+'88',null);
    if(id===0){rfLine([-3,-33,1,-29,1,-23],'#ae625d',1.6);rfLine([5,-18,12,-19],p.shade,1)}
    if(id===4||id===10){rfLine([2,-40,7,-42,17,-42,20,-39],p.shade,2);rfLine([11,-21,17,-23],id===4?'#b8537f':'#9e6199',2.2)}
    if(id===9){rfLine([-10,-27,-3,-23,10,-25],p.hair,2);rfLine([-7,-20,-1,-18,11,-21],p.hair,1.4)}
    if(id===2)rfLine([-9,-34,-6,-29],p.shade,1.05);
    if(id===11)rfLine([-1,-25,5,-23,12,-24],'#9c6466',1.15);
    if(masked)rfPath([-17,-31,1,-33,24,-29,16,-15,-4,-14,-18,-23],p.shade,p.trim,1.2)
    if(id===9){for(let x=-11;x<=6;x+=8)rfEll(x,-55,1.4,1.6,p.trim,null)}
  }
  if(id===7){
    // Steel sallet: nasal guard, raised central crest and neck lames.
    rfPath([-26,-37,-31,-54,-20,-72,-2,-77,17,-71,29,-56,26,-32,14,-28,14,-38,-15,-38,-14,-25,-25,-29],rfMetal(p),p.shade,2.4);
    rfPath([-14,-57,10,-61,24,-48,19,-42,-14,-40], '#183149',p.trim,1.5);
    rfLine([-6,-70,-2,-78,2,-86,7,-73,10,-60],p.trim,4);
    rfPath([17,-43,25,-40,24,-28,17,-21,8,-25,11,-38],rfMetal(p),p.shade,1.6);
    for(let i=0;i<3;i++)rfLine([-23,-31+i*5,-12,-29+i*5],p.trim,1.6);
    rfLine([-9,-47,16,-49],FIGHTERS[7].light,2.5);
  }
  if(id===11){
    rfPath([-30,-59,-20,-70,0,-75,23,-68,34,-56,24,-48,-24,-45],rfGradient(-29,-68,20,-50,p.shade,p.body,'#5286ab',p.shade),p.shade,2.2);rfLine([-24,-54,25,-56],p.trim,2);
    rfPath([-25,-48,25,-52,32,-45,10,-42,-26,-43],p.shade);
    rfBadge(2,-61,5,p)
  }
  if(id===4) {
    for(let j=0;j<5;j++){const a=j*Math.PI*2/5;rfEll(-16+Math.cos(a)*5,-54+Math.sin(a)*5,4,4,p.trim,null)}
    rfEll(-16,-54,2.5,2.5,p.body,null)
  }
  g.restore()
}
function rfLeg(p,thigh,shin,front,id){
  g.save();g.rotate(thigh);
  const pr=rfProportions[id], armored=id===5||id===7, wrapped=[1,8,9].includes(id), w=p.width*pr[4];
  rfCurve(q=>{q.moveTo(-13*w,-7);q.quadraticCurveTo(-18*w,14,-14*w,27);q.quadraticCurveTo(-13*w,43,-9*w,49);q.lineTo(9*w,49);q.quadraticCurveTo(13*w,37,14*w,24);q.quadraticCurveTo(16*w,9,10*w,-7)},rfGradient(-16,0,16,24,front?p.pants:p.shade,p.pants,p.shade));
  rfCurve(q=>{q.moveTo(-11*w,-3);q.quadraticCurveTo(-16*w,15,-9*w,30);q.quadraticCurveTo(-6*w,41,-5*w,46);q.lineTo(-1*w,47);q.quadraticCurveTo(-7*w,20,-3*w,4)},p.body+'68',null);
  if(!armored){rfLine([-10*w,15,-4*w,20,-10*w,27],p.shade,2.2);rfLine([8*w,25,3*w,32,8*w,35],p.body+'95',1.5);rfLine([-10*w,8,-12*w,18],p.trim+'66',1.2)}
  if(armored){rfPath([-15*w,13,6*w,10,16*w,24,10*w,43,-10*w,44],rfMetal(p));rfPath([-13*w,27,13*w,25,10*w,37,-12*w,40],p.shade,p.trim,1.5)}
  g.translate(0,44);g.rotate(shin);
  if(armored){rfPath([-14*w,-5,-5*w,-12,8*w,-9,16*w,-1,12*w,13,-8*w,16,-16*w,5],rfMetal(p));rfLine([-10*w,0,11*w,-2],p.trim,2.5)}
  else{rfCurve(q=>{q.moveTo(-9*w,-9);q.quadraticCurveTo(-14*w,-2,-11*w,11);q.quadraticCurveTo(-4*w,16,11*w,10);q.quadraticCurveTo(14*w,-1,8*w,-7)},rfGradient(-12,-7,11,11,p.pants,p.body,p.pants),p.shade,1.2);rfLine([-7*w,1,5*w,3,8*w,7],p.shade,1.4)}
  rfCurve(q=>{q.moveTo(-10*w,5);q.quadraticCurveTo(-15*w,13,-11*w,22);q.lineTo(-7*w,42);q.quadraticCurveTo(1*w,47,10*w,40);q.lineTo(12*w,22);q.quadraticCurveTo(15*w,10,10*w,4);q.quadraticCurveTo(1*w,9,-10*w,5)},rfGradient(-15,0,15,0,p.shade,p.body,p.pants));
  if(armored) {
    rfPath([-14*w,7,10*w,5,16*w,19,10*w,39,-6*w,40,-11*w,23],rfMetal(p),p.shade,2);
    rfLine([-7*w,11,-2*w,27,-4*w,37],p.trim,1.8);
  } else if(wrapped) {
    for(let k=0;k<4;k++)rfLine([-10*w,12+k*7,11*w,10+k*7],p.trim+'b0',3.3);
    rfLine([5*w,10,8*w,36],p.body,1.5);
  } else {
    rfLine([-6*w,13,-8*w,22,-5*w,31],p.shade,2);
    rfLine([8*w,24,4*w,30,7*w,36],p.trim+'70',1.2);
  }
  const boot=id===9?p.pants:id===11?'#0c182b':p.body;
  rfCurve(q=>{q.moveTo(-10*w,34);q.lineTo(-12*w,48);q.quadraticCurveTo(-9*w,54,22*w,52);q.quadraticCurveTo(29*w,50,24*w,43);q.lineTo(10*w,39);q.lineTo(8*w,33)},rfGradient(-14,38,12,53,boot,p.shade,'#12182c'));
  rfLine([-10*w,50,23*w,50],armored?p.trim:'#66758b',1.7);
  for(let k=0;k<3;k++)rfLine([6*w+k*3,40+k*.9,13*w+k*3,42+k*.9],p.trim+'80',1.15);
  g.restore()
}
function rfArm(id,p,a,elbow,front,weapon){
  const pr=rfProportions[id],armored=id===5||id===7,w=p.width*pr[5], bare=[0,9].includes(id);
  g.save();g.rotate(a);
  // Upper shoulder and biceps are organic joined volumes except armor plating.
  rfCurve(q=>{q.moveTo(-14*w,-6);q.bezierCurveTo(-23*w,5,-17*w,22,-10*w,33);q.lineTo(10*w,33);q.quadraticCurveTo(17*w,21,17*w,8);q.bezierCurveTo(17*w,-3,8*w,-12,-14*w,-6)},bare?rfGradient(-18,0,19,16,p.skin,p.skin,p.shade):rfGradient(-17,0,16,0,p.shade,p.body,p.body,p.trim));
  if(!armored){rfCurve(q=>{q.moveTo(-11*w,0);q.quadraticCurveTo(6*w,-3,8*w,17);q.quadraticCurveTo(3*w,25,-3*w,24);q.lineTo(-6*w,10)},bare?p.skin+'bb':p.trim+'58',null);rfLine([9*w,11,10*w,22,6*w,27],p.shade,1.7)}
  if(armored) {
    rfPath([-24*w,0,-15*w,-14,8*w,-17,24*w,-6,25*w,17,14*w,25,-15*w,20],rfMetal(p),p.shade,2.5);
    rfPath([-18*w,4,0,-4,20*w,3,15*w,13,-14*w,16],p.body,p.trim,1.4);
    rfLine([-13*w,-9,9*w,-11,19*w,-4],p.trim,2.1)
  }else if(id===4||id===10){
    rfCurve(q=>{q.moveTo(-13*w,-3);q.quadraticCurveTo(-28*w,13,-20*w,32);q.lineTo(8*w,36);q.quadraticCurveTo(21*w,14,13*w,-3)},rfGradient(-24,0,16,20,p.trim,p.body,p.shade),p.shade,1.6);rfLine([-13*w,24,9*w,28],p.trim,2)
  }else if(id===11){rfPath([-14*w,1,13*w,1,15*w,13,-11*w,15],p.body,p.shade,1.4);rfBadge(-3*w,8,5,p)}
  g.translate(0,31);g.rotate(elbow);
  rfCurve(q=>{q.moveTo(-9*w,-4);q.quadraticCurveTo(-14*w,3,-9*w,13);q.lineTo(10*w,13);q.quadraticCurveTo(15*w,6,9*w,-4)},bare?p.skin:p.shade,p.shade,1.2);
  rfCurve(q=>{q.moveTo(-10*w,0);q.quadraticCurveTo(-15*w,12,-10*w,28);q.lineTo(-7*w,34);q.lineTo(9*w,31);q.quadraticCurveTo(15*w,16,12*w,8);q.lineTo(9*w,1)},bare?rfGradient(-14,0,14,0,p.shade,p.skin,p.skin):rfGradient(-14,0,14,0,p.shade,p.body,p.trim,p.shade));
  if(armored)rfPath([-15*w,9,14*w,7,16*w,24,11*w,30,-12*w,30],rfMetal(p),p.shade,1.9);
  else if([0,1,8,9].includes(id)){for(let i=0;i<4;i++)rfLine([-11*w,12+5*i,10*w,11+5*i],p.trim+'c0',3.5)}
  else rfPath([-12*w,19,12*w,18,11*w,28,-11*w,28],p.shade,p.trim,1.5);
  // Distinct palm shape, thumb and knuckles. Weapons pivot through the grip.
  const glove=[0,5,7,8,11].includes(id), hcol=glove?p.body:p.skin;
  rfCurve(q=>{q.moveTo(-8*w,27);q.quadraticCurveTo(-15*w,31,-12*w,39);q.lineTo(-8*w,44);q.quadraticCurveTo(-4*w,49,1*w,44);q.quadraticCurveTo(8*w,47,12*w,42);q.lineTo(13*w,35);q.quadraticCurveTo(7*w,26,-8*w,27)},rfGradient(-10,30,12,43,p.shade,hcol,hcol,p.shade),p.shade,1.4);
  rfCurve(q=>{q.moveTo(-9*w,30);q.quadraticCurveTo(-16*w,23,-16*w,32);q.lineTo(-11*w,39);q.lineTo(-5*w,36);q.lineTo(-9*w,30)},hcol,p.shade,1.2);
  for(let j=0;j<3;j++)rfLine([(j*5-3)*w,36,(j*5-2)*w,43],p.shade,1);
  if(id===0)rfLine([-7*w,32,5*w,29,10*w,34],p.trim,2);
  g.translate(3,36);
  const kind=p.type;
  if((front&&['sword','scythe','shield','staff','fan','orb','police','robot','duals'].includes(kind))||(!front&&kind==='duals'))rfWeapon(kind,p,weapon, !front);
  g.restore()
}
function rfTorso(id,p,m){
  const w=p.width,pr=rfProportions[id],sw=w*pr[1],wa=w*pr[2],hip=w*pr[3];
  // Cloth/cape pieces are behind the body so limbs retain readable silhouettes.
  if([2,4,6,9,10].includes(id))rfCurve(q=>{q.moveTo(-20,-67);q.quadraticCurveTo(-42,-39,-44,23);q.lineTo(-55+18*Math.sin(m.lean||0),48);q.lineTo(-18,37);q.lineTo(-1,-51)},rfGradient(-38,-65,-18,48,p.body,p.shade,p.trim));
  g.save();g.rotate(m.torso||0);
  rfCurve(q=>{q.moveTo(-27*sw,-64);q.quadraticCurveTo(-37*sw,-46,-26*sw,-26);q.lineTo(-22*wa,-5);q.lineTo(-27*hip,12);q.quadraticCurveTo(0,20,27*hip,12);q.lineTo(21*wa,-13);q.quadraticCurveTo(33*sw,-39,26*sw,-64);q.quadraticCurveTo(0,-73,-27*sw,-64)},rfGradient(-35,0,32,-50,p.shade,p.body,p.body,p.trim+'bc',p.body),'#111a30',2.4);
  if(id===0||id===1||id===8||id===11){
    rfCurve(q=>{q.moveTo(-19*sw,-62);q.quadraticCurveTo(-8*w,-48,0,-45);q.quadraticCurveTo(12*w,-49,19*sw,-62);q.lineTo(23*sw,-54);q.quadraticCurveTo(8*w,-30,0,-31);q.quadraticCurveTo(-18*w,-35,-23*sw,-54)},p.shade,p.trim,1.2);
  } else if(![5,7].includes(id)){
    rfPath([-19*w,-62,0,-41,18*w,-61,22*w,-52,3*w,-21,-22*w,-51],p.shade,p.trim,1.2)
  }
  // Controlled angular shadow shapes create painterly plane transitions.
  rfPath([-22*sw,-50,-15*sw,-41,-13*wa,-15,-3*wa,-9,-18*wa,-10],p.shade+'96',null);
  rfPath([22*sw,-47,14*sw,-38,11*wa,-24,18*wa,-23,23*sw,-36],p.trim+'65',null);
  rfLine([-15*wa,-14,-8*wa,-9,-3*wa,-8],p.trim+'90',1.3);
  rfLine([15*wa,-16,10*wa,-9,5*wa,-7],p.shade+'af',1.7);
  rfPath([-12*w,-60,2*w,-45,10*w,-62,3*w,-69],p.trim,p.shade,1);
  rfLine([-18*w,-33,-10*w,-19,-14*w,-8],p.trim+'90',2.2);
  rfLine([19*w,-36,14*w,-21,16*w,-9],p.shade,3);
  rfPath([-25*wa,-5,25*wa,-5,26*hip,7,-26*hip,7],p.shade,p.trim,1.6);rfBadge(0,1,8,p)
  if([5,7].includes(id)){
    rfPath([-26*w,-56,-9*w,-61,1,-42,8*w,-62,27*w,-53,22*w,-26,1,-17,-23*w,-27],rfMetal(p),p.shade,2.5);
    rfPath([-13,-40,0,-48,13,-40,10,-26,0,-20,-10,-26],p.shade,p.trim,1.5);rfEll(0,-34,5,5,FIGHTERS[id].accent);
    for(let j=-1;j<2;j++)rfLine([j*10,-13,j*10,-8],p.trim,2)
  }
  if(id===0){
    rfCurve(q=>{q.moveTo(-24*sw,-45);q.quadraticCurveTo(-6,-33,0,-43);q.quadraticCurveTo(13,-34,26*sw,-47);q.lineTo(17,-22);q.quadraticCurveTo(3,-16,-15,-23);q.lineTo(-24*sw,-45)},rfGradient(-19,-50,21,-20,p.body,p.trim,p.body),p.shade,1.5);
    rfPath([-6,-30,8,-38,4,-26,13,-26,-4,-10,0,-24],p.trim,p.body,1);
  }
  if(id===1){rfPath([-19*sw,-57,0,-25,19*sw,-56,9,-48,-2,-17,-14,-38],p.trim,p.shade,1.3);rfLine([-17*sw,-50,-1,-33,17,-53],p.body,2.5);rfLine([-8,-17,7,-13,15,-19],p.trim+'8a',2)}
  if(id===8){for(let j=0;j<4;j++)rfPath([-18*wa,-38+j*7,18*wa,-43+j*7,15*wa,-37+j*7,-16*wa,-32+j*7],p.shade,p.trim+'80',1.2)}
  if(id===2) {
    // Layered scholar's coat and its flowing jade trim.
    rfPath([-24*w,-29,-30*w,11,-37*w,55,-11*w,47,2,7,-8,-30],p.body,p.shade,1.8);
    rfLine([-21*w,-26,-26*w,11,-31*w,49,-13*w,44],p.trim,2);
    rfPath([10*w,-51,20*w,-40,18*w,3,26*w,44,8*w,51,3*w,19],p.shade,p.trim,1.4);
  }
  if(id===4){
    rfCurve(q=>{q.moveTo(-20,-52);q.quadraticCurveTo(-42,-40,-55,-10);q.lineTo(-28,6);q.quadraticCurveTo(-13,-19,-12,-40)},rfGradient(-35,-50,-15,0,p.trim,p.body,p.shade),p.shade,1.8);
    for(let i=0;i<5;i++){let x=-26+i*9,y=24+(i%2)*7;rfEll(x,y,4,3,p.trim,null);rfEll(x+3,y+3,3,4,p.trim,null)}
  }
  if(id===6){
    rfPath([-24,-63,-50,-48,-34,-36,-24,-39,1,-57],p.shade,p.trim,2);rfPath([17,-63,40,-47,34,-35,14,-37,0,-55],p.shade,p.trim,2);
    rfCurve(q=>{q.moveTo(-25,-38);q.lineTo(-40,31);q.lineTo(-55,64);q.lineTo(-19,48);q.lineTo(-7,1)},p.shade,p.trim,1.4);
  }
  if(id===8){
    rfCurve(q=>{q.moveTo(-20,-63);q.lineTo(-40,-57);q.bezierCurveTo(-57,-69,-63,-77,-80,-68);q.lineTo(-70,-57);q.bezierCurveTo(-56,-63,-50,-47,-35,-42);q.lineTo(-21,-47)},p.trim,p.shade,1.7)
  }
  if(id===9){
    rfPath([-23,-51,-7,-37,21,-45,10,-21,-18,-9,-25,-22],rfGradient(-20,-50,20,-10,p.trim,p.body,p.shade),p.shade,1.5);
    for(let j=0;j<7;j++){const a=j*Math.PI/6;rfEll(Math.cos(a)*20,-47+Math.sin(a)*26,4.6,4.6,p.trim,p.shade,1)}
  }
  if(id===10){
    rfCurve(q=>{q.moveTo(-17*wa,3);q.bezierCurveTo(-34,27,-29,50,-41,73);q.quadraticCurveTo(-13,89,6,72);q.quadraticCurveTo(25,92,42,66);q.bezierCurveTo(20,40,28,14,14*wa,3)},rfGradient(-36,10,31,76,p.shade,p.body,p.trim,p.shade),p.shade,2);
    for(let j=0;j<4;j++)rfLine([-19+12*j,17,-27+16*j,42,-30+18*j,69],p.trim+'b0',1.8);
    rfPath([-24,-65,-41,-53,-28,-34,-13,-44],p.shade,p.trim,1.4);rfPath([19,-63,36,-47,29,-32,10,-44],p.shade,p.trim,1.4);
    rfPath([0,-40,14,-23,0,-13,-14,-23],p.shade,p.trim,1.5);rfEll(0,-25,4,4,p.trim,null);
    rfCurve(q=>{q.moveTo(15,9);q.lineTo(31,40);q.lineTo(39,70);q.lineTo(15,62);q.lineTo(-3,13)},p.body,p.trim,1.5)
  }
  if(id===11){rfPath([-21,-40,-6,-40,-6,-27,-21,-27],p.body,p.shade,1.1);rfPath([9,-39,23,-39,23,-27,9,-27],p.body,p.shade,1.1);rfBadge(15,-34,5,p);rfLine([-20,-44,-6,-44],p.trim,2.1)}
  if(id===0||id===1){rfPath([-20*w,-38,-8*w,-30,0,-25,8*w,-30,20*w,-38,13*w,-19,0,-9,-13*w,-19],p.trim,p.shade,1.2)}
  if([2,4,6,9,10].includes(id)) {
    rfPath([-23*w,4,-27*w,40,-9*w,30,1,7],p.body,p.shade,2);rfLine([-20*w,8,-22*w,33],p.trim,1.5);
    rfPath([7*w,6,10*w,33,29*w,37,23*w,3],rfGradient(0,0,26,30,p.trim,p.body,p.shade),p.shade,2);rfLine([12*w,11,15*w,31],p.trim,1.4)
  }
  g.translate(0,-68);
  rfPath([-8,-10,11,-10,13,3,-11,3],p.skin||p.trim,p.shade,1.6);
  rfFace(id,p,m.head||0);g.restore()
}
function rfAnimal(id,p,pose,m){
  const cat=id===12;
  const height=cat?112:116;
  g.save();g.translate(0,-height+22+(m.crouch||0)*.62-(m.lift||0)*.7);g.rotate((m.lean||0)*.72);
  const fur=rfGradient(-70,-12,55,50,p.shade,p.body,p.body,p.trim);
  function leg(x,ang,bend,far){g.save();g.scale(cat?.83:1,1);g.translate(x,27);g.rotate(ang);rfCurve(q=>{q.moveTo(-12,-5);q.quadraticCurveTo(-15,17,-8,35);q.lineTo(6,35);q.quadraticCurveTo(12,13,10,-5)},far?p.shade:fur);g.translate(0,33);g.rotate(bend*.72);rfCurve(q=>{q.moveTo(-8,-4);q.lineTo(-7,32);q.quadraticCurveTo(5,38,17,32);q.lineTo(17,25);q.lineTo(7,22);q.lineTo(8,-4)},far?p.shade:p.trim);rfLine([5,32,8,27,11,32],p.shade,1.4);g.restore()}
  leg(-49,(m.thighRear||0)*.72,(m.shinRear||0),true);leg(43,(m.armRear||0)*.35,(m.foreRear||0),true);
  // Tail is a brush-shaped curled silhouette, not a straight limb.
  g.save();g.translate(-69,0);g.rotate(Math.sin((typeof anim==='number'?anim:0)*.09)*.15+(m.weapon||0)*.5+(m.tail||0));
  if(cat){
    // Long, slender curved tabby tail with the owner's requested yellow rings.
    g.beginPath();g.moveTo(1,-2);g.bezierCurveTo(-48,4,-72,-23,-73,-50);g.bezierCurveTo(-74,-79,-54,-91,-35,-82);g.strokeStyle=p.shade;g.lineWidth=17;g.lineCap='round';g.stroke();
    g.beginPath();g.moveTo(1,-2);g.bezierCurveTo(-48,4,-72,-23,-73,-50);g.bezierCurveTo(-74,-79,-54,-91,-35,-82);g.strokeStyle=p.body;g.lineWidth=13;g.stroke();
    rfLine([-72,-35,-64,-38],p.trim,10);rfLine([-76,-55,-67,-55],p.trim,10);rfLine([-65,-74,-61,-67],p.trim,10);rfLine([-46,-84,-47,-76],p.trim,9);
  } else {
    rfCurve(q=>{q.moveTo(0,8);q.bezierCurveTo(-45,2,-63,-41,-43,-63);q.bezierCurveTo(-24,-86,4,-60,-11,-42);q.bezierCurveTo(-24,-30,-41,-42,-32,-53);q.bezierCurveTo(-51,-43,-25,-17,6,-14);q.lineTo(0,8)},fur);
    rfCurve(q=>{q.moveTo(-43,-63);q.bezierCurveTo(-31,-85,-5,-69,-10,-49);q.bezierCurveTo(-18,-45,-27,-46,-32,-53);q.quadraticCurveTo(-39,-49,-43,-63)},'#fff2dc',p.shade,1);
    rfLine([-43,-53,-47,-34,-29,-19],p.trim,2.2);
  }
  g.restore();
  rfCurve(q=>{if(cat){
    q.moveTo(-78,-3);q.bezierCurveTo(-70,-28,-35,-31,-2,-22);q.bezierCurveTo(30,-29,58,-34,70,-8);q.bezierCurveTo(63,13,56,31,32,28);q.quadraticCurveTo(-21,45,-67,27);q.bezierCurveTo(-86,21,-89,7,-78,-3)
  }else{
    q.moveTo(-78,-6);q.bezierCurveTo(-63,-40,-30,-39,3,-29);q.bezierCurveTo(27,-43,66,-35,72,-4);q.bezierCurveTo(78,28,57,44,31,37);q.quadraticCurveTo(-28,56,-69,34);q.bezierCurveTo(-86,24,-89,8,-78,-6)
  }},fur);
  rfCurve(q=>{q.moveTo(-69,23);q.quadraticCurveTo(-18,46,54,17);q.quadraticCurveTo(50,53,24,40);q.quadraticCurveTo(-38,51,-69,23)},cat?'#fff9ee':'#fff0cf',p.shade,1.2);
  rfLine([-67,-9,-46,-24,-14,-24,11,-17],p.trim,2.6);
  if(cat){for(let j=0;j<4;j++)rfPath([-43+j*20,-25,-36+j*20,-17,-35+j*20,-5,-45+j*20,-15],p.shade,null)}
  else{for(let j=0;j<5;j++)rfLine([-60+j*13,-18+Math.sin(j)*4,-55+j*13,-13+Math.sin(j)*4],p.trim+'95',1.45)}
  for(let j=0;j<5;j++)rfLine([-48+j*16,24,-44+j*16,29],p.shade+'65',1.4);
  leg(-37,(m.thighFront||0)*.72,(m.shinFront||0),false);leg(43,(m.armFront||0)*.35,(m.foreFront||0),false);
  g.translate(62,-20);rfAnimalHead(id,p,m);g.restore()
}
function rfAnimalHead(id,p,m){
  const cat=id===12;g.save();g.rotate(m.head||0);
  const fur=rfGradient(-35,-62,40,18,p.shade,p.body,p.trim);
  rfCurve(q=>{if(cat){
    q.moveTo(-24,-5);q.quadraticCurveTo(-38,-40,-2,-53);q.quadraticCurveTo(35,-57,40,-23);q.quadraticCurveTo(44,4,27,17);q.quadraticCurveTo(-2,30,-24,-5)
  }else{
    q.moveTo(-22,-7);q.quadraticCurveTo(-33,-42,-2,-53);q.quadraticCurveTo(29,-55,39,-24);q.lineTo(53,-8);q.quadraticCurveTo(47,16,14,19);q.quadraticCurveTo(-12,20,-22,-7)
  }},fur);
  for(let x of [-15,15])rfPath([x-13,-40,x-8+Math.sin(m.ear||0)*9,-74,x+16,-44],fur,p.shade,2.3);
  for(let x of [-15,15])rfPath([x-8,-44,x-6+Math.sin(m.ear||0)*6,-63,x+9,-44],cat?'#e4b7b2':'#aa6846',null);
  rfCurve(q=>{q.moveTo(-7,-22);q.quadraticCurveTo(9,-12,21,-20);q.quadraticCurveTo(46,-8,41,9);q.quadraticCurveTo(16,25,-5,10);q.lineTo(-7,-22)},'#fff4dc',p.shade,1.2);
  rfPath([1,-31,11,-34,16,-27,5,-23],cat?'#97c3b4':'#3e2f2c',p.shade,1.4);rfEll(10,-29,2.6,3.8,'#201e2e',null);rfEll(11,-30,.9,1.2,'#fff',null);
  if(cat){rfPath([30,-8,40,-8,35,-1],'#bf8790','#6c5a63',1.1);rfEll(22,0,9,7,'#fff5ed','#b5a4a8',1);rfEll(37,1,7,6,'#fff5ed','#b5a4a8',1);rfLine([35,-2,31,4,23,3],'#65464f',1.4);rfLine([35,-2,39,4,44,2],'#65464f',1.4)}
  else{rfEll(47,-8,7,5,'#27212e');rfLine([45,-3,35,4,21,2],'#65464f',2)}
  if(cat){for(let j=-1;j<2;j++)rfLine([22,1+j*3,45,3+j*6],'#82777c',1);rfEll(-7,16,7,7,p.trim);rfLine([-17,9,8,12],'#2d8993',5)}
  else{g.save();g.translate(40,5);g.rotate(1.48+(m.weapon||0)*.65);rfWeapon('sword', {shade:'#5c3533',body:'#bc8145',trim:'#ffe3a2'},0);g.restore()}
  g.restore()
}

function drawReforgedFighter(id,pose,x,y,dir=1,size=1,flash=false,motion=null){
  const p=reforgeDesigns[id];if(!p)return;
  const m=rfDefaultMotion(id,motion?0:pose);
  if(motion)for(const [k,v] of Object.entries(motion))if(Number.isFinite(v))m[k]=k==='stretch'?v:(m[k]||0)+v;
  if(id===3||id===12){
    // Four-leg neutral stance uses nearly straight elbows and hips, not biped fists.
    m.armFront+=.9;m.armRear+=.45;m.foreFront+=1.24;m.foreRear+=1.6;
  }
  g.save();g.translate(x,y);g.scale(dir*size,size);
  if(flash) {g.shadowColor='#fff9eb';g.shadowBlur=6}
  if(id===3||id===12){rfAnimal(id,p,pose,m);g.restore();return;}
  const pr=rfProportions[id];g.scale(1,pr[0]);g.translate(0,-94*pr[6]+(m.crouch||0)-(m.lift||0));g.rotate(m.lean||0);
  g.scale(1,m.stretch||1);
  g.save();g.translate(-14*p.width*pr[3],0);g.scale(1,pr[6]);rfLeg(p,m.thighRear,m.shinRear,false,id);g.restore();
  g.save();g.translate(-20*p.width*pr[1],-55);g.scale(1,pr[7]);rfArm(id,p,m.armRear,m.foreRear,false,m.weapon);g.restore();
  rfTorso(id,p,m);
  g.save();g.translate(14*p.width*pr[3],0);g.scale(1,pr[6]);rfLeg(p,m.thighFront,m.shinFront,true,id);g.restore();
  g.save();g.translate(21*p.width*pr[1],-55);g.scale(1,pr[7]);rfArm(id,p,m.armFront,m.foreFront,true,m.weapon);g.restore();
  g.restore()
}
function drawReforgedHead(id,x,y,w,h,dir=1){
  const p=reforgeDesigns[id];if(!p)return;
  g.save();g.translate(x,y);g.scale(dir,1);
  g.beginPath();g.rect(-w*.5,-h*.5,w,h);g.clip();
  const scale=Math.min(w/80,h/90);
  if(id===3||id===12){const z=Math.min(w/84,h/100);g.translate(-7*z,27*z);g.scale(z,z);rfAnimalHead(id,p,rfDefaultMotion(id,0))}
  else{g.scale(scale,scale);g.translate(-1,42);rfPath([-36,45,-28,8,-8,-3,12,-3,32,8,40,45],rfGradient(-30,4,30,35,p.shade,p.body,p.trim));rfFace(id,p)}
  g.restore()
}
