import * as T from './OTIS_Panel/libs/three.module.js';
const v=(x,y,z=0)=>new T.Vector3(x,y,z);
const material=(color,metalness,roughness=.40)=>new T.MeshStandardMaterial({color,metalness,roughness});
const red=material(0xbb211b,.24), redEdge=material(0x89211d,.27), steel=material(0xced6dc,.64), gray=material(0x87939e,.57), dark=material(0x39434b,.53), thread=material(0x64727d,.64);
function mesh(group,geometry,mat,x=0,y=0,z=0){const o=new T.Mesh(geometry,mat);o.position.set(x,y,z);group.add(o);return o;}
function box(g,w,h,d,mat,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);}
function cylinder(g,r,h,mat,x=0,y=0,z=0,axis='y',sides=28){const o=mesh(g,new T.CylinderGeometry(r,r,h,sides),mat,x,y,z);if(axis==='x')o.rotation.z=-Math.PI/2;if(axis==='z')o.rotation.x=Math.PI/2;return o;}
function sphere(g,r,mat,x,y,z){return mesh(g,new T.SphereGeometry(r,24,14),mat,x,y,z);}
function profile(g,pts,depth,mat,holes=[],amount=.063){const s=new T.Shape();s.moveTo(...pts[0]);for(const p of pts.slice(1))s.lineTo(...p);s.closePath();for(const [x,y,r] of holes){const h=new T.Path();h.absarc(x,y,r,0,Math.PI*2,true);s.holes.push(h);}const geom=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:3,bevelSize:amount,bevelThickness:amount*.84,curveSegments:20});geom.translate(0,0,-depth/2);return mesh(g,geom,mat);}
function ring(g,inner,outer,w,mat,x=0,y=0,z=0,axis='y'){
 const p=mesh(g,new T.LatheGeometry([[inner,-w/2],[outer,-w/2],[outer,w/2],[inner,w/2],[inner,-w/2]].map(a=>new T.Vector2(...a)),32),mat,x,y,z);
 if(axis==='z')p.rotation.x=Math.PI/2;if(axis==='x')p.rotation.z=-Math.PI/2;return p;
}
function shaft(g,r,h,x,y,z,axis='y',body=steel){
 cylinder(g,r,h,body,x,y,z,axis);
 const pts=Array.from({length:128},(_,i)=>{const t=i/127,a=t*22*Math.PI,l=h*(t-.5);return axis==='z'?v(x+r*Math.cos(a),y+r*Math.sin(a),z+l):axis==='x'?v(x+l,y+r*Math.cos(a),z+r*Math.sin(a)):v(x+r*Math.cos(a),y+l,z+r*Math.sin(a));});
 mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),156,r*.15,6,false),thread);
}
function fastener(g,axis='z',base=.093){
 cylinder(g,base,.39,steel,0,0,0,axis);
 if(axis==='z'){cylinder(g,base*1.62,.075,gray,0,0,.23,axis,12);ring(g,base*.88,base*1.84,.035,steel,0,0,.17,axis);box(g,.20,.026,.01,dark,0,0,.27);}
 else{cylinder(g,base*1.62,.075,gray,0,-.23,0,axis,12);ring(g,base*.88,base*1.84,.035,steel,0,-.17,0,axis);box(g,.19,.01,.026,dark,0,-.27,0);}
}
const forms={
 yoke(g){
  const outline=[[-1.12,-1.02],[-1.14,.66],[-1.10,.91],[-1.01,1.13],[-.82,1.32],[-.59,1.46],[-.26,1.53],[.31,1.53],[.59,1.47],[.83,1.34],[1.03,1.13],[1.12,.93],[1.15,.68],[1.13,-.96],[1.05,-1.08],[.77,-1.09],[.64,-.96],[.65,.60],[.59,.71],[.46,.79],[-.42,.79],[-.61,.70],[-.66,.58],[-.66,-.95],[-.77,-1.09],[-1.04,-1.09]];
  profile(g,outline,.48,red,[[-.91,-.87,.117],[.90,-.70,.10],[.90,-.08,.11]]);
  ring(g,.16,.27,.18,red,0,1.53,0);ring(g,.165,.223,.035,gray,0,1.637,0);
  for(const z of [-.28,.28]){ring(g,.109,.177,.07,red,-.91,-.87,z,'z');ring(g,.106,.16,.07,red,.9,-.08,z,'z');}
 },
 'feed-screw'(g){shaft(g,.126,1.64,0,-.16,0);cylinder(g,.209,.15,steel,0,.74,0);cylinder(g,.195,.25,gray,0,.94,0);sphere(g,.19,steel,0,1.07,0);cylinder(g,.080,2.42,steel,.05,.98,0,'x');sphere(g,.15,steel,-1.20,.98,0);sphere(g,.15,steel,1.30,.98,0);cylinder(g,.18,.094,gray,0,-.99,0);},
 hook(g){profile(g,[[-.18,.73],[-.10,.88],[.10,.88],[.29,.65],[.39,.19],[.59,-.17],[.71,-.46],[.69,-.69],[.57,-.82],[.34,-.88],[.16,-.79],[.14,-.56],[.28,-.48],[.13,-.34],[-.08,-.05],[-.20,.44]],.36,red,[[-.025,.59,.111]]);ring(g,.11,.16,.06,redEdge,-.025,.59,.205,'z');},
 'hinge-pin'(g){cylinder(g,.101,.82,steel,0,0,0,'z');cylinder(g,.138,.068,gray,0,0,.436,'z');},
 clamp(g){const shell=[[-.83,-.29],[-.84,.14],[-.68,.29],[-.44,.36],[.49,.36],[.75,.24],[.83,.10],[.83,-.29],[.64,-.35],[.39,-.21],[-.41,-.21],[-.63,-.34]];profile(g,shell,.48,gray,[[-.64,-.18,.092],[.65,-.18,.092]]);cylinder(g,.211,.155,gray,0,.36,0);ring(g,.12,.205,.050,steel,0,.446,0);},
 'clamp-screw'(g){fastener(g,'z',.089);},
 'upper-jaw'(g){box(g,.95,.21,.48,dark,0,.035,0);for(let i=0;i<8;i++){const t=box(g,.055,.092,.50,gray,-.40+i*.115,-.090,0);t.rotation.z=.31;}},
 base(g){const plan=[[-1.32,-.62],[-1.21,-.85],[-.87,-.91],[.73,-.91],[1.22,-.74],[1.33,-.47],[1.26,.48],[.97,.72],[.49,.77],[-.79,.77],[-1.19,.62],[-1.36,.35]];const b=profile(g,plan,.48,red,[[-1.02,.33,.106],[.97,.47,.11]],.080);b.rotation.x=-Math.PI/2;
  box(g,1.72,.10,1.04,redEdge,0,.232,0);for(const z of [-.35,.35]){profile(g,[[-.31,-.17],[.30,-.17],[.28,.09],[.16,.24],[-.19,.23],[-.28,.1]],.15,red,[[0,.08,.12]],.04).position.set(-.91,.34,z);}
  cylinder(g,.25,.138,red,.95,.31,-.48);ring(g,.084,.204,.035,redEdge,.95,.387,-.48);
 },
 'lower-jaw'(g){for(const side of [-1,1]){const a=side*.43;box(g,.58,.15,.55,dark,side*.28,Math.abs(side)*.04,0).rotation.z=a;for(let j=0;j<7;j++){const b=box(g,.52,.071,.038,gray,side*.27,.12,-.254+j*.081);b.rotation.z=a;}}box(g,.42,.14,.41,dark,0,-.055,0);},
 'jaw-screw'(g){fastener(g,'y',.084);},
 spool(g){ring(g,.068,.285,.10,gray,0,-.14,0);ring(g,.068,.154,.22,steel,0,0,0);ring(g,.068,.272,.09,steel,0,.148,0);},
 'hinge-bolt'(g){cylinder(g,.102,.94,steel,0,0,0,'z');cylinder(g,.179,.10,gray,0,0,.505,'z',6);ring(g,.101,.194,.047,steel,0,0,-.30,'z');cylinder(g,.163,.12,gray,0,0,-.409,'z',6);}
};
// Simplified positions and artificial spacing for the illustration, not service measurements.
const home={yoke:[0,.12,0],'feed-screw':[0,1.47,0],hook:[.93,-.55,.025],'hinge-pin':[.905,.04,.02],clamp:[0,.16,.23],'clamp-screw-1':[-.64,-.02,.23],'clamp-screw-2':[.65,-.02,.23],'upper-jaw':[0,-.19,.14],base:[0,-1.33,0],'lower-jaw':[0,-.88,.025],'jaw-screw-1':[-.33,-1.14,.05],'jaw-screw-2':[.33,-1.14,.05],spool:[.95,-.84,-.48],'hinge-bolt':[-.91,-.77,.02]};
const trays={yoke:[[-2.53,.17,.72],[-.37,.99,.77],[2.01,.75,.86],[2.82,-.87,1.13],[.54,-.48,.80],[-1.59,-.94,1.14],[-.49,-1.12,1.11],[1.72,-1.00,1.14]],base:[[-2.18,.52,.94],[-.46,.94,1],[1.48,.91,1],[2.42,.90,1],[.32,-.68,.98],[2.04,-.68,1]]};
const trayScales={yoke:.66,'feed-screw':.68,hook:.83,base:.86,'hinge-pin':1.25,'clamp-screw':1.4,'jaw-screw':1.4,spool:1.15};
const rotations={'hinge-pin':.2,'hinge-bolt':.22,hook:-.20,'feed-screw':-.24,'clamp-screw':.12,'jaw-screw':-.27};
const pitch={'hinge-pin':.72,'clamp-screw':.52,'hinge-bolt':.57};
const focus={yoke:[-.61,1.13,.26], 'feed-screw':[0,.94,.15],hook:[.39,-.35,.23],'hinge-pin':[0,0,.44], 'clamp-screw':[0,0,.25],clamp:[.20,.13,.24], base:[.65,-.14,.78], 'hinge-bolt':[0,0,.50], spool:[0,.17,.07]};
export function viseGeometry(station,all){
 const active=new Set(station.parts.map(p=>p.id)),byId=new Map(),fixed=new T.Group(),shell=new T.Group();
 const outline=new T.LineBasicMaterial({color:0x8dcaff,transparent:true,opacity:.34,depthTest:false,depthWrite:false});
 for(const p of all){const g=new T.Group(),at=v(...home[p.id]);forms[p.type](g);
  if(active.has(p.id)){
   const display=trays[station.id][station.parts.indexOf(p)];
   byId.set(p.id,{g,home:at,tray:v(...display),focus:v(...(focus[p.type]||[0,0,.22])),rotation:rotations[p.type]||0,pitch:pitch[p.type]||0,displayScale:trayScales[p.type]||1});
   for(const child of g.children){child.updateMatrix();const edges=new T.LineSegments(new T.EdgesGeometry(child.geometry,35),outline);edges.applyMatrix4(child.matrix);edges.position.add(at);edges.renderOrder=2;shell.add(edges);}
  }else{g.position.copy(at);fixed.add(g);}
 }
 return {byId,fixed,shell};
}
