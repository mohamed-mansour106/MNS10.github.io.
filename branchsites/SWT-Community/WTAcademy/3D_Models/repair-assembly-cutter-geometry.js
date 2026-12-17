import * as T from './OTIS_Panel/libs/three.module.js';
const v=(x,y,z=0)=>new T.Vector3(x,y,z);
const m=(color,metalness=.45)=>new T.MeshStandardMaterial({color,metalness,roughness:.39});
const alloy=m(0xb8c5cd,.33), polished=m(0xe3e6e7,.63), dark=m(0x333841,.14), ridge=m(0x53606a,.16), gun=m(0x687280,.55), cut=m(0x828a96,.75), brass=m(0xad8e58,.5);
function mesh(g,geo,mat,x=0,y=0,z=0){const p=new T.Mesh(geo,mat);p.position.set(x,y,z);g.add(p);return p;}
function box(g,w,h,d,mat,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);}
function lathe(g,rows,mat,axis='x'){const p=mesh(g,new T.LatheGeometry(rows.map(([r,a])=>new T.Vector2(r,a)),48),mat);p.rotation.z=axis==='x'?-Math.PI/2:0;p.rotation.x=axis==='z'?Math.PI/2:0;return p;}
function tube(g,r,h,mat,x=0,y=0,z=0,axis='x'){const p=mesh(g,new T.CylinderGeometry(r,r,h,32,1),mat,x,y,z);p.rotation.set(axis==='z'?Math.PI/2:0,0,axis==='x'?-Math.PI/2:0);return p;}
function profile(g,pts,depth,mat,holes=[]){const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();for(const [x,y,r] of holes){const l=new T.Path();l.absarc(x,y,r,0,Math.PI*2,true);s.holes.push(l);}const geo=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:3,bevelSize:.082,bevelThickness:.041,curveSegments:22});geo.translate(0,0,-depth/2);return mesh(g,geo,mat);}
function ring(g,outer,inner,len,mat,axis='z'){return lathe(g,[[inner,-len/2],[outer,-len/2],[outer,len/2],[inner,len/2],[inner,-len/2]],mat,axis);}
const shape={
 frame(g){const outline=[[-2.84,.30],[-2.58,.52],[-2.24,.43],[-2.05,.10],[-1.96,-.45],[-1.72,-.78],[-1.30,-.89],[-.73,-.81],[-.26,-.55],[.12,-.12],[.31,.34],[.42,.58],[1.67,.59],[1.87,.39],[1.86,-.16],[1.56,-.36],[1.08,-.37],[.85,-.50],[.48,-.91],[-.03,-1.28],[-.55,-1.56],[-1.14,-1.72],[-1.75,-1.71],[-2.29,-1.52],[-2.59,-1.19],[-2.78,-.68]];profile(g,outline,.64,alloy,[[-2.40,.07,.105],[-2.37,-.55,.096],[-.52,-1.22,.107]]);ring(g,.47,.31,1.28,alloy,'x').position.set(1.08,.17,0);const plaque=box(g,.92,.29,.065,polished,.96,.17,.36);plaque.rotation.z=.01;box(g,.64,.052,.015,ridge,.96,.15,.405);for(const z of [-.34,.34])for(const y of [-.55,.07])ring(g,.19,.085,.10,alloy).position.set(-2.38,y,z);},
 'feed-screw'(g){tube(g,.105,1.37,cut);tube(g,.22,.16,gun,.60);tube(g,.11,.24,polished,.72);for(let i=0;i<12;i++)ring(g,.135,.096,.025,polished,'x').position.x=-.64+i*.10;},
 'slide-bar'(g){box(g,1.14,.35,.39,ridge,.22,0,0);profile(g,[[-.6,-.18],[-.64,.13],[-.38,.24],[-.06,.18],[.31,.15],[.31,-.15],[-.30,-.19]],.38,gun,[[-.34,0,.093]]);},
 'bearing-cap'(g){ring(g,.479,.235,.26,gun,'x');for(let i=0;i<10;i++){const a=i*Math.PI/5;const p=box(g,.24,.078,.156,ridge,0,.449*Math.cos(a),.449*Math.sin(a));p.rotation.x=a;}},
 knob(g){lathe(g,[[.30,-.49],[.42,-.48],[.51,-.36],[.60,-.10],[.66,.15],[.63,.39],[.53,.57],[.36,.63],[.155,.63],[.16,.15],[.30,.04],[.30,-.49]],dark);for(let i=0;i<8;i++){const a=i*Math.PI/4,n=mesh(g,new T.SphereGeometry(1,18,12),ridge,.092,Math.sin(a)*.542,Math.cos(a)*.542);n.scale.set(.47,.095,.18);n.rotation.x=-a;}},
 'spare-wheel'(g){lathe(g,[[.095,-.095],[.22,-.095],[.258,-.025],[.270,0],[.258,.025],[.22,.095],[.095,.095],[.095,-.095]],polished,'x');},
 'knob-screw'(g){tube(g,.089,.29,steelMat(),0);tube(g,.168,.082,gun,.17);box(g,.016,.021,.23,dark,.219,0,0);for(let i=0;i<4;i++)ring(g,.099,.081,.022,cut,'x').position.x=-.12+i*.065;},
 wheel(g){lathe(g,[[.10,-.182],[.26,-.182],[.39,-.052],[.46,0],[.39,.052],[.26,.182],[.10,.182],[.10,-.182]],cut,'z');ring(g,.239,.101,.038,polished).position.z=.197;},
 'wheel-pin'(g){tube(g,.093,.75,polished,0,0,0,'z');tube(g,.147,.13,gun,0,0,.40,'z');tube(g,.068,.13,brass,0,0,-.38,'z');mesh(g,new T.SphereGeometry(.038,12,9),polished,.075,0,-.30);},
 roller(g){lathe(g,[[.08,-.43],[.248,-.43],[.286,-.37],[.286,-.20],[.214,-.14],[.214,.14],[.286,.20],[.286,.37],[.248,.43],[.08,.43],[.08,-.43]],gun,'z');for(const z of [-.447,.447])ring(g,.252,.093,.04,polished).position.z=z;},
 'roll-pin'(g){tube(g,.076,.94,polished,0,0,0,'z');box(g,.022,.022,.67,gun,.061,0,0);},
 reamer(g){profile(g,[[-.64,-.16],[-.57,-.48],[.17,-.20],[.58,.30],[.41,.48],[.18,.44],[-.14,.29],[-.35,.06]],.126,gun,[[.37,.29,.073]]);const line=new T.CatmullRomCurve3([v(-.38,.05,.12),v(-.15,.35,.12),v(.23,.45,.12),v(.34,.34,.12)]);mesh(g,new T.TubeGeometry(line,22,.032,8,false),brass);tube(g,.103,.22,polished,.37,.29,0,'z');}
};
const steelMat=()=>polished;
const loc={frame:[0,0,0], 'feed-screw':[.93,.17,-.14], 'slide-bar':[-.44,.17,0], 'bearing-cap':[1.69,.17,0], knob:[2.22,.17,0], 'spare-wheel':[2.63,.17,0], 'knob-screw':[2.86,.17,0], wheel:[-.96,.17,.15], 'wheel-pin':[-.96,.17,.18], 'roller-1':[-2.38,.07,0], 'roller-2':[-2.37,-.55,0], 'roll-pin-1':[-2.38,.07,.08], 'roll-pin-2':[-2.37,-.55,.08], reamer:[-.90,-1.47,.1]};
const trays={feed:[[-2.53,-.44],[-1.78,1.60],[.36,1.72],[2.09,1.37],[2.66,-.45],[.36,-.78],[-.86,-.48]],cut:[[-2.58,1.33],[-.99,1.32],[.76,1.33],[2.43,1.30],[-2.21,-.59],[-.12,-.65],[2.06,-.62]]};
const focus={frame:[-1.38,-1.10,.44],knob:[.17,0,.72],'feed-screw':[.07,0,.4], 'slide-bar':[.07,0,.28], reamer:[0,0,.27]};
export function cutterGeometry(station,all){
 const active=new Set(station.parts.map(p=>p.id)),byId=new Map(),fixed=new T.Group(),shell=new T.Group();
 const outline=new T.LineBasicMaterial({color:0x8dcaff,transparent:true,opacity:.34,depthTest:false,depthWrite:false});
 for(const p of all){const g=new T.Group(), at=v(...loc[p.id]);shape[p.type](g);
  if(active.has(p.id)){
   const display=trays[station.id][station.parts.indexOf(p)];const rotation=p.type==='frame'?-.15:0;
   const spot=v(...(focus[p.type]||[0,0,.28]));const tray=v(display[0],display[1],.73);if(p.type==='frame')tray.sub(v(-.68,-.77,0));
   byId.set(p.id,{g,home:at,tray,focus:spot,rotation});
   g.updateMatrix();for(const child of g.children){child.updateMatrix();const edges=new T.LineSegments(new T.EdgesGeometry(child.geometry,31),outline);edges.applyMatrix4(child.matrix);edges.position.add(at);edges.renderOrder=2;shell.add(edges);}
  }else{g.position.copy(at);fixed.add(g);}
 }
 return {byId,fixed,shell};
}
