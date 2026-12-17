import * as T from './OTIS_Panel/libs/three.module.js';
const V=(x,y,z=0)=>new T.Vector3(x,y,z);
const m=(color,metalness=.35)=>new T.MeshStandardMaterial({color,metalness,roughness:.42});
const steel=m(0xb7c3cf), blue=m(0x236a9e), dark=m(0x273749), inset=m(0x57768d), gold=m(0xcda56a), rubber=m(0x17202a,.05);
function mesh(g,geometry,material,x=0,y=0,z=0){const p=new T.Mesh(geometry,material);p.position.set(x,y,z);g.add(p);return p;}
const box=(g,w,h,d,mat,x,y,z)=>mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);
function cyl(g,r,h,mat,x=0,y=0,z=0,axis='z'){const c=mesh(g,new T.CylinderGeometry(r,r,h,24),mat,x,y,z);if(axis==='z')c.rotation.x=Math.PI/2;else if(axis==='x')c.rotation.z=Math.PI/2;return c;}
function profile(g,points,depth,mat,holes=[]){const s=new T.Shape();points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();for(const [x,y,r] of holes){const p=new T.Path();p.absarc(x,y,r,0,2*Math.PI,true);s.holes.push(p);}const geo=new T.ExtrudeGeometry(s,{depth,curveSegments:16,bevelEnabled:true,bevelSegments:2,bevelSize:.035,bevelThickness:.025});geo.translate(0,0,-depth/2);return mesh(g,geo,mat);}
function washer(g,r,inr,d,mat){const s=new T.Shape();s.absarc(0,0,r,0,Math.PI*2,false);const p=new T.Path();p.absarc(0,0,inr,0,Math.PI*2,true);s.holes.push(p);const geo=new T.ExtrudeGeometry(s,{depth:d,curveSegments:24,bevelEnabled:false});geo.translate(0,0,-d/2);return mesh(g,geo,mat);}
const meshByType={
 die(g){profile(g,[[-1.15,-.56],[-.76,.63],[-.20,.90],[.39,.83],[.85,.49],[1.10,-.14],[.99,-.61],[.52,-.75],[-.91,-.74]],.52,blue,[[0,0,.16]]);const rim=washer(g,.745,.60,.096,steel);rim.position.z=.32;const c=cyl(g,.139,.78,steel);c.position.z=.04;profile(g,[[.40,.24],[.94,.24],[1.36,.55],[1.32,.89],[1.04,1.02],[.68,.78]],.44,blue);},
 'short-handle'(g){cyl(g,.15,2.53,steel,0,1.24,0,'y');cyl(g,.225,.30,blue,0,.13,0,'y');cyl(g,.125,.33,inset,0,2.55,0,'y');},
 'long-handle'(g){cyl(g,.15,2.80,steel,0,1.38,0,'y');cyl(g,.23,.36,blue,0,.15,0,'y');cyl(g,.125,.32,inset,0,2.85,0,'y');},
 grip(g){cyl(g,.235,1.36,rubber,0,.66,0,'y');for(const y of [.12,.25,.38,.51,.64,.77,.90,1.03,1.16,1.29])cyl(g,.245,.045,dark,0,y,0,'y');cyl(g,.25,.09,inset,0,.07,0,'y');},
 nameplate(g){profile(g,[[-.68,-.32],[.68,-.32],[.64,.02],[.35,.27],[-.15,.40],[-.52,.23]],.07,steel,[[0,0,.12]]);for(let i=0;i<10;i++){const a=Math.PI*(.13+i*.079);const n=box(g,.020,.10,.025,dark,.53*Math.cos(a),.53*Math.sin(a)-.08,.05);n.rotation.z=a-Math.PI/2;}},
 link(g){profile(g,[[-.98,-.18],[-1.04,.12],[-.85,.33],[-.55,.24],[.55,.24],[.85,.35],[1.03,.15],[.99,-.21],[.75,-.29],[-.74,-.26]],.18,inset,[[-.76,0,.136],[.77,0,.142]]);},
 latch(g){profile(g,[[-.15,-.64],[.19,-.57],[.34,-.23],[.31,.28],[.10,.63],[-.18,.64],[-.27,.43],[-.09,.15],[-.04,-.13],[-.23,-.43]],.21,blue,[[.02,.42,.105]]);box(g,.28,.18,.28,steel,-.09,-.55);},
 'latch-screw'(g){cyl(g,.108,.34,steel,0,0,0,'x');cyl(g,.15,.105,inset,.19,0,0,'x');for(const x of [-.11,-.05,.02])cyl(g,.116,.022,steel,x,0,0,'x');},
 'link-spring-washer'(g){washer(g,.225,.118,.08,gold);},
 'latch-spring-washer'(g){washer(g,.178,.091,.08,gold);},
 'shoulder-screw'(g){cyl(g,.117,.50,steel);cyl(g,.181,.16,inset,0,0,.28);cyl(g,.076,.25,dark,0,0,-.28);},
 'roll-support'(g){profile(g,[[-.81,-.38],[-.82,.32],[-.56,.49],[.45,.48],[.78,.31],[.79,-.28],[.58,-.47],[-.59,-.47]],.46,blue,[[-.47,0,.113],[.49,0,.113]]);box(g,1.18,.16,.53,inset,0,.44);},
 clevis(g){box(g,.52,.22,.52,inset,0,.32);for(const x of [-.24,.24]){const b=washer(g,.25,.12,.145,steel);b.rotation.y=Math.PI/2;b.position.set(x,.05,0);box(g,.15,.31,.39,steel,x,.19);}},
 'roll-die'(g){const uno=washer(g,.305,.11,.13,steel);uno.position.z=-.12;const dos=washer(g,.305,.11,.13,steel);dos.position.z=.12;washer(g,.245,.11,.22,inset);},
 'lock-dowel'(g){cyl(g,.092,.36,gold);},
 'clevis-pin'(g){cyl(g,.105,.69,steel,0,0,0,'x');cyl(g,.142,.09,inset,-.37,0,0,'x');},
};
const home={
 die:[.69,-.85,0], 'short-handle':[-1.8,-.26,-.02,.36], 'long-handle':[1.68,-.39,-.03,-.55], 'grip-1':[-2.57,1.81,-.02,.36], 'grip-2':[2.85,1.51,-.03,-.55], nameplate:[.68,-.84,.42],
 link:[-.53,-.43,.36], latch:[1.36,-1.55,.3,-.23], 'latch-screw':[1.85,-1.08,.20], 'link-spring-washer-1':[-1.30,-.43,.48], 'link-spring-washer-2':[.24,-.43,.48], 'latch-spring-washer':[1.44,-1.13,.51], 'shoulder-screw-1':[-1.3,-.43,.65], 'shoulder-screw-2':[.24,-.43,.65],
 'roll-support':[-1.32,-.88,.07], clevis:[-1.80,-.44,.06], 'roll-die-1':[-1.81,-.88,.39], 'roll-die-2':[-.83,-.88,.39], 'lock-dowel-1':[-1.81,-.88,.67], 'lock-dowel-2':[-.83,-.88,.67], 'clevis-pin':[-1.8,-.43,.29],
};
const trays={
 frame:[[-2.3,-.77],[.06,-.03],[2.12,-.17],[-3.0,1.42],[3.02,1.52],[.05,2.10]],
 'link-latch':[[-2.65,1.20],[-.8,1.43],[.96,1.36],[2.65,1.24],[-2.60,-.61],[-.81,-.65],[.98,-.64],[2.65,-.61]],
 roller:[[-2.65,1.05],[-.80,1.13],[1.0,1.15],[2.72,1.12],[-2.12,-.73],[0,-.71],[2.06,-.76]],
};
const centers={'short-handle':[0,1.4,0],'long-handle':[0,1.5,0],grip:[0,.62,0]};
export function benderGeometry(station,all){
 const moves=new Set(station.parts.map(p=>p.id)), byId=new Map(), fixed=new T.Group(), shell=new T.Group();
 const outline=new T.LineBasicMaterial({color:0x7dbdff,transparent:true,opacity:.27,depthTest:false,depthWrite:false});
 for(const p of all){
  const g=new T.Group(), [x,y,z,rz=0]=home[p.id];meshByType[p.type](g); g.rotation.z=rz;
  const at=V(x,y,z);
  if(moves.has(p.id)){
   const display=trays[station.id][station.parts.indexOf(p)], focus=V(...(centers[p.type]||[0,0,.3])).applyAxisAngle(V(0,0,1),rz);
   let slide=V(display[0],display[1],.75);
   if(station.id==='frame'&&centers[p.type])slide.sub(focus);
   byId.set(p.id,{g,home:at,tray:slide,focus});
   g.updateMatrix();
   for(const child of g.children){child.updateMatrix();const edges=new T.LineSegments(new T.EdgesGeometry(child.geometry,31),outline);edges.applyMatrix4(child.matrix);edges.applyMatrix4(new T.Matrix4().compose(at,g.quaternion,g.scale));edges.renderOrder=2;shell.add(edges);}
  }else{g.position.copy(at);fixed.add(g);}
 }
 return {byId,fixed,shell};
}
