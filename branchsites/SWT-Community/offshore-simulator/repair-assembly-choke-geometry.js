import * as T from '../WTAcademy/3D_Models/OTIS_Panel/libs/three.module.js';
const v=(x,y,z)=>new T.Vector3(x,y,z);
const mat=(color,metalness=.38,roughness=.49)=>new T.MeshStandardMaterial({color,metalness,roughness});
const steel=mat(0x98a7b9), dark=mat(0x3a4b5d), pipeMetal=mat(0x698795), skid=mat(0x335375), brass=mat(0xd7a862),
  blue=mat(0x429af1), amber=mat(0xf7a357), mint=mat(0x4bb995), purple=mat(0xae89dc), ivory=mat(0xe0edf0,.12,.36), needle=mat(0xcc5139,.12);
function put(g,geometry,material,x=0,y=0,z=0){const m=new T.Mesh(geometry,material);m.position.set(x,y,z);g.add(m);return m;}
const box=(g,m,w,h,d,x,y,z)=>put(g,new T.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(g,m,r,h,x,y,z,r2=r,n=24)=>put(g,new T.CylinderGeometry(r,r2,h,n),m,x,y,z);
const torus=(g,m,r,t,x,y,z)=>put(g,new T.TorusGeometry(r,t,8,32),m,x,y,z);
function tube(g,a,b,r,m=pipeMetal){const A=v(...a),B=v(...b),d=B.clone().sub(A),mid=A.clone().add(B).multiplyScalar(.5);const o=cyl(g,m,r,d.length(),...mid.toArray());o.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());return o;}
function flange(g,x,y,z,r=.29,m=steel){
 const profile=[[.14,-.08],[r,-.08],[r,.08],[.14,.08],[.14,-.08]].map(p=>new T.Vector2(...p));
 const m1=put(g,new T.LatheGeometry(profile,32),m,x,y,z);m1.rotation.z=-Math.PI/2;
 for(let i=0;i<6;i++){const a=i*Math.PI/3;const q=cyl(g,dark,.029,.183,x,y+(r-.055)*Math.cos(a),z+(r-.055)*Math.sin(a),.029,6);q.rotation.z=-Math.PI/2;}
}
function wheel(g,m,x,y,z,r){const ring=torus(g,m,r,.035,x,y,z);ring.rotation.x=Math.PI/2;
 cyl(g,m,.077,.077,x,y,z);for(let k=0;k<3;k++){const a=k*Math.PI*2/3;tube(g,[x,y,z],[x+r*.94*Math.cos(a),y,z+r*.94*Math.sin(a)],.024,m);}}
function valve(g,m,x){
 tube(g,[x-.30,0,0],[x+.30,0,0],.175,steel);
 flange(g,x-.255,0,0,.227);flange(g,x+.255,0,0,.227);
 cyl(g,dark,.24,.31,x,.06,0,.22);cyl(g,steel,.208,.086,x,.258,0);cyl(g,dark,.063,.28,x,.41,0);
 wheel(g,m,x,.573,0,.245);
}
function chokeBody(g){
 tube(g,[-.54,0,0],[.54,0,0],.212,steel);flange(g,-.45,0,0);flange(g,.45,0,0);
 cyl(g,steel,.31,.48,0,.0,0,.26,12);cyl(g,dark,.258,.11,0,.267,0);
}
function textPlate(g,label,accent){
 const c=document.createElement('canvas');c.width=128;c.height=72;const x=c.getContext('2d');x.fillStyle='#122630';x.fillRect(0,0,128,72);
 x.fillStyle=accent;x.fillRect(0,0,128,5);x.fillStyle='white';x.font='bold 39px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(label,64,39);
 const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
 const material=new T.MeshStandardMaterial({map:texture,roughness:.7,color:0xffffff});
 const plate=put(g,new T.PlaneGeometry(.43,.235),material,0,.244,0);plate.rotation.x=-Math.PI/2;
}
const forms={
 adjustable(g){chokeBody(g);cyl(g,blue,.233,.30,0,.445,0,.278);cyl(g,steel,.063,.225,0,.683,0);wheel(g,blue,0,.81,0,.31);},
 'fixed-choke'(g){chokeBody(g);cyl(g,amber,.221,.23,0,.419,0,.241,6);cyl(g,steel,.111,.075,0,.569,0,.139,6);},
 gauge(g){cyl(g,brass,.083,.32,0,.13,0);const body=cyl(g,steel,.245,.14,0,.42,.01);body.rotation.x=Math.PI/2;
  const face=cyl(g,ivory,.207,.023,0,.42,.089);face.rotation.x=Math.PI/2;torus(g,dark,.212,.018,0,.42,.105);
  tube(g,[0,.42,.112],[.118,.50,.112],.012,needle);for(let k=0;k<7;k++){const a=(k*.18-.05)*Math.PI;const q=box(g,dark,.014,.044,.009,.17*Math.cos(a),.42+.17*Math.sin(a),.106);q.rotation.z=a+Math.PI/2;}},
 'adj-isolation'(g){valve(g,blue,-.99);valve(g,blue,.99);},
 'fixed-isolation'(g){valve(g,amber,-.99);valve(g,amber,.99);},
 inlet(g){tube(g,[-.33,0,0],[.33,0,0],.16,mint);flange(g,-.30,0,0,.31,mint);flange(g,.29,0,0,.24);textPlate(g,'IN','#4bb995');},
 outlet(g){tube(g,[-.33,0,0],[.33,0,0],.16,purple);flange(g,.30,0,0,.31,purple);flange(g,-.29,0,0,.24);textPlate(g,'OUT','#ae89dc');}
};
const homes={adjustable:[0,0,-.82], 'fixed-choke':[0,0,.82],gauge:[-1.96,.25,.18], 'adj-isolation':[0,0,-.82], 'fixed-isolation':[0,0,.82],inlet:[-2.28,0,0],outlet:[2.28,0,0]};
const positions={chokes:[[-2.18,1.20,1.64],[1.97,1.13,1.75],[.18,-.91,2.04]],connections:[[-1.70,1.36,1.54],[1.59,1.15,1.48],[-1.73,-.49,1.92],[2.03,-.48,1.88]]};
const loc={adjustable:[0,.51,0], 'fixed-choke':[0,.31,.02],gauge:[0,.43,.11], 'adj-isolation':[-.98,.46,0], 'fixed-isolation':[.98,.46,0],inlet:[-.29,.06,0],outlet:[.29,.06,0]};
const scales={adjustable:.90,'fixed-choke':.95,gauge:1.32,'adj-isolation':.69,'fixed-isolation':.69,inlet:1.08,outlet:1.08};
function frame(g){
 for(const z of [-1.22,1.22])box(g,skid,5.07,.15,.16,0,-.63,z);
 for(const x of [-2.44,0,2.44])box(g,skid,.16,.15,2.45,x,-.63,0);
 for(const x of [-1.75,1.75]){
  tube(g,[x,0,-.82],[x,0,.82],.157);
  for(const z of [-.82,.82]){cyl(g,pipeMetal,.19,.33,x,0,z);box(g,skid,.15,.49,.16,x,-.37,z);}
  tube(g,[x,0,0],[Math.sign(x)*1.98,0,0],.158);
  for(const z of [-.82,.82]){const d=-Math.sign(x);tube(g,[x,0,z],[x+d*.47,0,z],.159);tube(g,[x+d*.145,0,z],[x+d*.46,0,z],.162);}
 }
 for(const z of [-.82,.82])for(const sign of [-1,1])tube(g,[sign*.53,0,z],[sign*.71,0,z],.16);
 tube(g,[-1.96,.08,.18],[-1.96,.25,.18],.068,brass);
}
export function chokeGeometry(station,all){
 const active=new Set(station.parts.map(p=>p.id)),byId=new Map(),fixed=new T.Group(),shell=new T.Group();frame(fixed);
 const outline=new T.LineBasicMaterial({color:0x8dcaff,transparent:true,opacity:.3,depthTest:false,depthWrite:false});
 for(const p of all){
  const g=new T.Group();forms[p.id](g);const home=v(...homes[p.id]);
  for(const ch of g.children)ch.userData.homeY=ch.position.y;
  if(active.has(p.id)){
   const i=station.parts.indexOf(p);byId.set(p.id,{g,home,tray:v(...positions[station.id][i]),focus:v(...loc[p.id]),rotation:0,pitch:p.id==='gauge'?.17:0,displayScale:scales[p.id]});
   for(const ch of g.children){ch.updateMatrix();const line=new T.LineSegments(new T.EdgesGeometry(ch.geometry,38),outline);line.applyMatrix4(ch.matrix);line.position.add(home);line.renderOrder=2;shell.add(line);}
  }else{g.position.copy(home);fixed.add(g);}
 }
 return{byId,fixed,shell};
}
