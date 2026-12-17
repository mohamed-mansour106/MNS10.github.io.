import * as T from './OTIS_Panel/libs/three.module.js';
const v=(x,y,z=0)=>new T.Vector3(x,y,z);
const m=(color,metalness=.5,roughness=.39)=>new T.MeshStandardMaterial({color,metalness,roughness});
const red=m(0xc33622,.12,.64), deepRed=m(0x8f291e,.12,.64), steel=m(0xc2ccd7,.67), gray=m(0x8493a4,.57), groove=m(0x536779,.65), edge=m(0x465969,.68), dark=m(0x222e3c,.50), black=m(0x18222e,.40);
function mesh(g,geo,mat,x=0,y=0,z=0){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o;}
function tube(g,r,h,mat,x=0,y=0,z=0,axis='y',sides=28){const p=mesh(g,new T.CylinderGeometry(r,r,h,sides),mat,x,y,z);if(axis==='x')p.rotation.z=-Math.PI/2;if(axis==='z')p.rotation.x=Math.PI/2;return p;}
function ring(g,rows,mat,x=0,y=0,z=0,axis='x'){const p=mesh(g,new T.LatheGeometry(rows.map(a=>new T.Vector2(...a)),40),mat,x,y,z);if(axis==='x')p.rotation.z=-Math.PI/2;if(axis==='z')p.rotation.x=Math.PI/2;return p;}
function washer(g,inner,outer,w,mat,x=0,y=0,z=0,axis='x'){return ring(g,[[inner,-w/2],[outer,-w/2],[outer,w/2],[inner,w/2],[inner,-w/2]],mat,x,y,z,axis);}
function box(g,w,h,d,mat,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);}
function spring(g,r,len,turns,mat,wire,axis='z'){
 const line=Array.from({length:turns*16+1},(_,i)=>{const t=i/(turns*16),a=t*turns*Math.PI*2,b=(t-.5)*len;return axis==='x'?v(b,r*Math.cos(a),r*Math.sin(a)):v(r*Math.cos(a),r*Math.sin(a),b);});
 mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(line),turns*20,wire,8,false),mat);
}
function profile(g,points,depth,mat){const form=new T.Shape();form.moveTo(...points[0]);for(const p of points.slice(1))form.lineTo(...p);form.closePath();const geometry=new T.ExtrudeGeometry(form,{depth,bevelEnabled:true,bevelThickness:.055,bevelSize:.067,bevelSegments:3});geometry.translate(0,0,-depth/2);return mesh(g,geometry,mat);}
function spiral(g){
 const geometry=new T.BufferGeometry(),vertices=[],indices=[],rings=43,steps=96;
 for(let i=0;i<=rings;i++){
  const t=i/rings,r0=.037+.48*Math.pow(1-t,.84);
  for(let j=0;j<=steps;j++){
   const a=j/steps*Math.PI*2,z=a*6-t*5.0*Math.PI, ridge=(.5-.5*Math.cos(z))**1.9,r=r0*(.78+.22*ridge);
   vertices.push(2.27*t-.70, r*Math.cos(a),r*Math.sin(a));
  }
 }
 for(let i=0;i<rings;i++)for(let j=0;j<steps;j++){const a=i*(steps+1)+j,b=a+steps+1;const offset=indices.length;indices.push(a,a+1,b,b,a+1,b+1);const k=(.5-.5*Math.cos(j/steps*12*Math.PI-i/rings*5.0*Math.PI));geometry.addGroup(offset,6,k>.72?1:k<.27?2:0);}
 // Merge adjacent triangles into a few material buffers before rendering.
 const groups=[[],[],[]];for(const h of geometry.groups)groups[h.materialIndex].push(...indices.slice(h.start,h.start+h.count));geometry.clearGroups();const sorted=[];groups.forEach((q,i)=>{geometry.addGroup(sorted.length,q.length,i);for(const k of q)sorted.push(k);});
 geometry.setIndex(sorted);geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geometry.computeVertexNormals();mesh(g,geometry,[dark,edge,black]);tube(g,.326,.32,dark,-.79,0,0,'x');tube(g,.052,.04,edge,1.582,0,0,'x',20);
}
const forms={
 handle(g){ring(g,[[0,-1.20],[.11,-1.20],[.157,-1.13],[.15,1.01],[.111,1.07],[.102,1.20],[0,1.20]],steel,0,0,0,'y');tube(g,.118,.28,gray,0,1.11,0,'y');},
 body(g){ring(g,[[.417,-.43],[.54,-.43],[.614,-.34],[.654,-.22],[.663,.23],[.606,.36],[.52,.42],[.416,.42],[.417,-.43]],red,0,0,0,'x');const ear=profile(g,[[-.39,.08],[-.49,-.28],[-.34,-.79],[-.18,-.94],[.18,-.94],[.36,-.77],[.49,-.29],[.40,.10]],.66,red);ear.position.z=.03;washer(g,.095,.26,.14,deepRed,0,-.92,.03,'y');washer(g,.142,.26,.07,deepRed,.03,-.53,.39,'z');},
 grip(g){ring(g,[[0,-1.0],[.132,-1.0],[.155,-.96],[.151,.46],[.169,.54],[.235,.63],[.24,.78],[.199,.92],[.132,.96],[0,.96]],steel,0,0,0,'x');tube(g,.119,.24,gray,1.02,0,0,'x');},
 head(g){washer(g,.238,.397,.55,gray);washer(g,.234,.425,.094,steel,.24,0,0);for(let j=0;j<20;j++){const a=j*Math.PI/10;const t=box(g,.26,.069,.088,edge,-.07,.40*Math.cos(a),.40*Math.sin(a));t.rotation.x=a;}},
 'set-screw'(g){tube(g,.093,.33,edge,0,0,0,'z',14);washer(g,.029,.099,.031,gray,0,0,.163,'z');for(let i=0;i<4;i++)washer(g,.083,.098,.022,gray,0,0,-.118+i*.065,'z');},
 cone(g){spiral(g);},
 screw(g){tube(g,.105,.363,steel,0,0,.01,'z');tube(g,.154,.11,gray,0,0,.20,'z',16);box(g,.215,.03,.013,black,0,0,.26);for(let i=0;i<4;i++)washer(g,.096,.118,.022,gray,0,0,-.139+i*.069,'z');},
 washer(g){washer(g,.092,.196,.059,steel,0,0,0,'z');},
 pawl(g){profile(g,[[-.22,-.12],[-.26,.03],[-.18,.15],[.035,.15],[.17,.065],[.235,.055],[.193,-.105],[.08,-.154]],.18,edge);box(g,.12,.06,.22,steel,.116,-.02,.02);},
 spring(g){spring(g,.125,.49,6,steel,.036);},
 knob(g){ring(g,[[.055,-.16],[.214,-.16],[.259,-.08],[.255,.12],[.203,.16],[.055,.16],[.055,-.16]],steel,0,0,0,'z');for(let j=0;j<8;j++){const a=j*Math.PI/4;const t=box(g,.072,.055,.14,gray,.226*Math.cos(a),.226*Math.sin(a),.031);t.rotation.z=a;}box(g,.25,.066,.047,edge,0,0,.169).rotation.z=.32;},
 pin(g){tube(g,.076,.51,steel,0,0,0,'z',14);tube(g,.081,.064,gray,0,0,.228,'z',16);}
};
// Approximate puzzle display points, not technical dimensions or a repair sequence.
const home={handle:[0,-1.20,.03],body:[0,.71,0],grip:[-1.43,.71,0],head:[.12,.71,0],'set-screw':[.26,.82,.43],cone:[1.37,.71,0],screw:[.62,.71,.03],washer:[.75,.71,.08],pawl:[.04,.25,.18],spring:[.035,.24,.34],knob:[.028,.18,.52],pin:[.17,.05,.47]};
const trays={frame:[[-2.32,.16,.94],[-.70,.95,.92],[1.98,1.19,.92],[.66,-.71,1.03],[2.47,-.63,1.09]],cone:[[-1.98,1.20,1.15],[-.16,1.49,1.05],[.89,1.38,1.01],[2.11,1.10,1.14],[-1.63,-.85,1.29],[.20,-.99,1.15],[2.10,-.84,1.33]]};
const scale={handle:.84,grip:.81,head:1.15,cone:.78,'set-screw':1.48,screw:1.22,washer:1.25,pawl:1.27,spring:1.35,pin:1.40};
const rotation={handle:-.32,grip:-.17,cone:.22,head:-.39,pawl:.18};const pitch={'set-screw':.49,screw:.58,spring:.83,pin:.78};
const focus={handle:[0,-.52,.13],body:[-.18,.26,.60],grip:[-.42,0,.10],head:[.31,0,.34],cone:[.68,.01,.28],pawl:[-.01,0,.21],spring:[0,0,.24]};
export function reamerGeometry(station,all){
 const active=new Set(station.parts.map(p=>p.id)),byId=new Map(),fixed=new T.Group(),shell=new T.Group();
 const outline=new T.LineBasicMaterial({color:0x8dcaff,transparent:true,opacity:.30,depthTest:false,depthWrite:false});
 for(const p of all){const g=new T.Group(),at=v(...home[p.id]);forms[p.type](g);
  if(active.has(p.id)){
   const display=trays[station.id][station.parts.indexOf(p)];
   byId.set(p.id,{g,home:at,tray:v(...display),focus:v(...(focus[p.type]||[0,0,.18])),rotation:rotation[p.type]||0,pitch:pitch[p.type]||0,displayScale:scale[p.type]||1});
   for(const child of g.children){child.updateMatrix();const line=new T.LineSegments(new T.EdgesGeometry(child.geometry,42),outline);line.applyMatrix4(child.matrix);line.position.add(at);line.renderOrder=2;shell.add(line);}
  }else{g.position.copy(at);fixed.add(g);}
 }
 return {byId,fixed,shell};
}
